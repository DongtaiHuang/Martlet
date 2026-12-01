-- Group meetups (ADR 0064, issue #42): a member hosts a meetup for one of their groups and picks who
-- sees it: "Everyone" (the normal feed, with the group's badge) or "Members only". This tightens the
-- read rules from 001 (every signed-in student read every meetup, peck and flap) and the guest view
-- from 015/043. Run after 046. Safe to re-run.
begin;

alter table public.meetups add column if not exists group_id uuid references public.groups(id) on delete cascade;
alter table public.meetups add column if not exists visibility text not null default 'everyone'
  check (visibility in ('everyone', 'members'));
alter table public.meetups drop constraint if exists meetups_members_need_group;
alter table public.meetups add constraint meetups_members_need_group check (visibility = 'everyone' or group_id is not null);
create index if not exists meetups_group_idx on public.meetups (group_id, starts_at) where group_id is not null;

grant insert (group_id, visibility) on public.meetups to authenticated;

-- Only a member hosts a meetup for their group, and never for a hidden one. Editing (update_my_meetup)
-- doesn't touch either column, so a meetup keeps its group and visibility.
create or replace function public.meetups_check_group() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.group_id is not null and (
       not public.is_group_member(new.group_id)
       or exists (select 1 from public.groups g where g.id = new.group_id and g.hidden)
     ) then
    raise exception 'not a member of that group' using errcode = '42501', hint = 'group-member';
  end if;
  return new;
end $$;
drop trigger if exists meetups_check_group on public.meetups;
create trigger meetups_check_group before insert on public.meetups
  for each row execute function public.meetups_check_group();
revoke execute on function public.meetups_check_group() from public, anon, authenticated;

-- Reads: members-only meetups are for the host and the group's members. Polls and photos read
-- through "exists (select ... from meetups)", so they follow. Pecks and flaps now follow too.
drop policy if exists "Read meetups" on public.meetups;
create policy "Read meetups" on public.meetups for select to authenticated
  using (visibility = 'everyone' or host_id = (select auth.uid()) or public.is_group_member(group_id));
drop policy if exists "Read pecks" on public.meetup_pecks;
create policy "Read pecks" on public.meetup_pecks for select to authenticated
  using (exists (select 1 from public.meetups m where m.id = meetup_id));
drop policy if exists "Read flaps" on public.meetup_flaps;
create policy "Read flaps" on public.meetup_flaps for select to authenticated
  using (exists (select 1 from public.meetups m where m.id = meetup_id));

-- Someone who leaves or is removed drops out of the group's members-only meetups.
create or replace function public.group_members_drop_reactions() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.meetup_pecks k using public.meetups m
  where k.meetup_id = m.id and k.user_id = old.user_id and m.group_id = old.group_id and m.visibility = 'members';
  delete from public.meetup_flaps f using public.meetups m
  where f.meetup_id = m.id and f.user_id = old.user_id and m.group_id = old.group_id and m.visibility = 'members';
  return null;
end $$;
drop trigger if exists group_members_drop_reactions on public.group_members;
create trigger group_members_drop_reactions after delete on public.group_members
  for each row execute function public.group_members_drop_reactions();
revoke execute on function public.group_members_drop_reactions() from public, anon, authenticated;

-- Guests (signed out): "Everyone" meetups only. The group shows only when it's an open, listed one.
create or replace function public.guest_meetup_json(m public.meetups, p public.profiles) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'id', m.id, 'host_id', m.host_id, 'title', m.title, 'description', m.description,
    'category', m.category, 'categories', m.categories,
    'location_name', case when m.location_type = 'custom' then 'Off-map spot (sign in for details)' else m.location_name end,
    'latitude', m.latitude, 'longitude', m.longitude, 'starts_at', m.starts_at, 'status', m.status,
    'duration_minutes', m.duration_minutes, 'ends_at', m.ends_at, 'place_id', m.place_id,
    'created_at', m.created_at, 'course_code', m.course_code, 'visibility', m.visibility,
    'group', (select jsonb_build_object('id', g.id, 'name', g.name) from public.groups g
              where g.id = m.group_id and g.access = 'open' and not g.hidden),
    'host', jsonb_build_object('display_name', coalesce(p.display_name, 'Martlet Student')),
    'pecks', jsonb_build_array(jsonb_build_object('count', (select count(*) from public.meetup_pecks k where k.meetup_id = m.id))),
    'flaps', jsonb_build_array(jsonb_build_object('count', (select count(*) from public.meetup_flaps f where f.meetup_id = m.id)))
  );
$$;

create or replace function public.guest_meetups(p_id uuid default null)
returns setof jsonb
language sql stable security definer set search_path = '' as $$
  select public.guest_meetup_json(m, p) from public.meetups m
  left join public.profiles p on p.id = m.host_id
  where m.visibility = 'everyone'
    and case when p_id is not null then m.id = p_id else m.status = 'open' and m.ends_at > now() end
  order by m.starts_at
  limit 100;
$$;

create or replace function public.guest_past_meetups()
returns setof jsonb
language sql stable security definer set search_path = '' as $$
  select public.guest_meetup_json(m, p) from public.meetups m
  left join public.profiles p on p.id = m.host_id
  where m.visibility = 'everyone'
    and m.status = 'open' and m.ends_at <= now() and m.ends_at > now() - interval '30 days'
  order by m.ends_at desc
  limit 100;
$$;
revoke execute on function public.guest_meetup_json(public.meetups, public.profiles) from public, anon, authenticated;
revoke execute on function public.guest_past_meetups() from public;
grant execute on function public.guest_meetups(uuid), public.guest_past_meetups() to anon, authenticated;

-- New-meetup notices (011): a group's members hear about its meetups. A members-only meetup
-- notifies members and nobody else, whatever their courses or past meetups.
create or replace function public.notify_meetup_created(p_meetup_id uuid) returns integer
language plpgsql security definer set search_path = '' as $$
declare
  viewer uuid := auth.uid();
begin
  if viewer is null then raise exception 'Sign in to create meetups.' using errcode = '42501'; end if;
  if not exists (select 1 from public.meetups m where m.id = p_meetup_id and m.host_id = viewer) then
    raise exception 'Only the host can send creation notices.' using errcode = '42501';
  end if;

  with meetup as (select * from public.meetups where id = p_meetup_id),
  recipients as (
    select uc.user_id
    from public.user_courses uc
    where uc.course_code = (select course_code from meetup where course_code is not null)
    union
    select p.user_id
    from public.meetup_pecks p
    join public.meetups other on other.id = p.meetup_id
    where other.category = (select category from meetup)
    union
    select f.user_id
    from public.meetup_flaps f
    join public.meetups other on other.id = f.meetup_id
    where other.category = (select category from meetup)
    union
    select gm.user_id
    from public.group_members gm
    where gm.group_id = (select group_id from meetup)
  )
  insert into public.notifications (user_id, kind, meetup_id, title, body, href)
  select r.user_id, 'meetup_new', meetup.id,
    'New ' || meetup.category || ' meetup: ' || meetup.title,
    meetup.location_name || ' · starts ' || to_char(meetup.starts_at at time zone 'UTC', 'Mon DD HH24:MI') || ' UTC',
    '/meetups/' || meetup.id::text
  from recipients r cross join meetup
  where r.user_id is distinct from meetup.host_id
    and (meetup.visibility = 'everyone' or exists (
      select 1 from public.group_members gm where gm.group_id = meetup.group_id and gm.user_id = r.user_id))
  on conflict do nothing;
  return 0;
end;
$$;

commit;
