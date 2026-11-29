-- Meetup durations and past meetups (ADR 0060). A meetup lasts 30 minutes to 12 hours (1 hour
-- by default); students can join or flap it until it ends, not just until it starts. `ends_at`
-- is kept by a trigger. Signed-out visitors also see ongoing meetups, and a past list (ended in
-- the last 30 days, the retention window of ADR 0038). Run after 039. Safe to re-run.
begin;

alter table public.meetups add column if not exists duration_minutes smallint not null default 60;
alter table public.meetups drop constraint if exists meetups_duration_check;
alter table public.meetups add constraint meetups_duration_check check (duration_minutes between 15 and 720);
alter table public.meetups add column if not exists ends_at timestamptz;

create or replace function public.meetups_set_ends_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.ends_at := new.starts_at + make_interval(mins => new.duration_minutes);
  return new;
end $$;
drop trigger if exists meetups_set_ends_at on public.meetups;
create trigger meetups_set_ends_at before insert or update of starts_at, duration_minutes on public.meetups
  for each row execute function public.meetups_set_ends_at();
update public.meetups set ends_at = starts_at + make_interval(mins => duration_minutes) where ends_at is null;
alter table public.meetups alter column ends_at set not null;
create index if not exists meetups_open_ends_idx on public.meetups (ends_at) where status = 'open';

grant insert (duration_minutes) on public.meetups to authenticated;

-- Join or flap until the meetup ends (001 allowed it only before the start).
drop policy if exists "Join active meetups" on public.meetup_pecks;
create policy "Join active meetups" on public.meetup_pecks for insert to authenticated
  with check (user_id = (select auth.uid()) and exists (
    select 1 from public.meetups m where m.id = meetup_id and m.status = 'open'
      and m.ends_at > now() and m.host_id <> (select auth.uid())
  ));
drop policy if exists "Flap active meetups" on public.meetup_flaps;
create policy "Flap active meetups" on public.meetup_flaps for insert to authenticated
  with check (user_id = (select auth.uid()) and exists (
    select 1 from public.meetups m where m.id = meetup_id and m.status = 'open' and m.ends_at > now()
  ));

-- One meetup as the guest view shows it (015's fields, plus duration, end and place).
create or replace function public.guest_meetup_json(m public.meetups, p public.profiles) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'id', m.id, 'host_id', m.host_id, 'title', m.title, 'description', m.description,
    'category', m.category, 'categories', m.categories,
    'location_name', case when m.location_type = 'custom' then 'Off-map spot (sign in for details)' else m.location_name end,
    'latitude', m.latitude, 'longitude', m.longitude, 'starts_at', m.starts_at, 'status', m.status,
    'duration_minutes', m.duration_minutes, 'ends_at', m.ends_at, 'place_id', m.place_id,
    'created_at', m.created_at, 'course_code', m.course_code,
    'host', jsonb_build_object('display_name', coalesce(p.display_name, 'Martlet Student')),
    'pecks', jsonb_build_array(jsonb_build_object('count', (select count(*) from public.meetup_pecks k where k.meetup_id = m.id))),
    'flaps', jsonb_build_array(jsonb_build_object('count', (select count(*) from public.meetup_flaps f where f.meetup_id = m.id)))
  );
$$;

-- 015's guest view: ongoing meetups too, with the duration, end and place.
create or replace function public.guest_meetups(p_id uuid default null)
returns setof jsonb
language sql stable security definer set search_path = '' as $$
  select public.guest_meetup_json(m, p) from public.meetups m
  left join public.profiles p on p.id = m.host_id
  where case when p_id is not null then m.id = p_id else m.status = 'open' and m.ends_at > now() end
  order by m.starts_at
  limit 100;
$$;

/** Meetups that ended in the last 30 days, most recent first (signed-out visitors). */
create or replace function public.guest_past_meetups()
returns setof jsonb
language sql stable security definer set search_path = '' as $$
  select public.guest_meetup_json(m, p) from public.meetups m
  left join public.profiles p on p.id = m.host_id
  where m.status = 'open' and m.ends_at <= now() and m.ends_at > now() - interval '30 days'
  order by m.ends_at desc
  limit 100;
$$;

-- 024's cleanup counts from the end now: open meetups go 30 days after they end.
create or replace function public.cleanup_ended_meetups(p_now timestamptz default now())
returns integer
language plpgsql security definer set search_path = '' as $$
declare v_deleted integer;
begin
  delete from public.meetups m
  where (m.status = 'open' and m.ends_at < p_now - interval '30 days')
     or (m.status = 'cancelled' and m.starts_at < p_now - interval '7 days');
  get diagnostics v_deleted = row_count;
  return v_deleted;
end;
$$;
revoke all on function public.cleanup_ended_meetups(timestamptz) from public, anon, authenticated;

-- 039's update_my_meetup, plus the duration.
create or replace function public.update_my_meetup(p_meetup_id uuid, p_meetup jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  viewer uuid := auth.uid();
  old public.meetups%rowtype;
  new_starts timestamptz;
  new_categories text[];
  changed_when_or_where boolean;
begin
  if viewer is null then raise exception 'Sign in to edit meetups.' using errcode = '42501'; end if;

  select * into old from public.meetups where id = p_meetup_id for update;
  if not found or old.host_id <> viewer then
    raise exception 'Meetup not found, or you are not its host.' using errcode = 'P0002';
  end if;
  if old.status <> 'open' then
    raise exception 'Cancelled meetups can''t be edited.' using errcode = '55000';
  end if;
  if old.starts_at <= clock_timestamp() then
    raise exception 'This meetup has already started.' using errcode = '55000';
  end if;

  new_starts := (p_meetup ->> 'starts_at')::timestamptz;
  if new_starts is null or not isfinite(new_starts) or new_starts <= clock_timestamp() then
    raise exception 'Start time must be in the future.' using errcode = '23514';
  end if;

  if p_meetup ? 'categories' then
    if jsonb_typeof(p_meetup -> 'categories') is distinct from 'array' then
      raise exception 'Choose one to three valid categories.' using errcode = '23514';
    end if;
    new_categories := array(
      select value from jsonb_array_elements_text(p_meetup -> 'categories')
      with ordinality as item(value, position) order by position
    );
  elsif p_meetup ->> 'category' = old.category then
    new_categories := old.categories;
  else
    new_categories := array[p_meetup ->> 'category'];
  end if;
  if new_categories[1] is null then
    raise exception 'Choose at least one valid category.' using errcode = '23514';
  end if;

  update public.meetups set
    title = p_meetup ->> 'title',
    description = coalesce(p_meetup ->> 'description', ''),
    category = new_categories[1],
    categories = new_categories,
    course_code = nullif(p_meetup ->> 'course_code', ''),
    starts_at = new_starts,
    location_type = coalesce(p_meetup ->> 'location_type', 'catalog'),
    location_name = p_meetup ->> 'location_name',
    latitude = (p_meetup ->> 'latitude')::double precision,
    longitude = (p_meetup ->> 'longitude')::double precision,
    public_venue_id = nullif(p_meetup ->> 'public_venue_id', ''),
    place_id = nullif(p_meetup ->> 'place_id', ''),
    duration_minutes = coalesce((p_meetup ->> 'duration_minutes')::smallint, old.duration_minutes)
  where id = p_meetup_id;

  changed_when_or_where := old.starts_at is distinct from new_starts
    or old.location_name is distinct from (p_meetup ->> 'location_name')
    or old.duration_minutes is distinct from coalesce((p_meetup ->> 'duration_minutes')::smallint, old.duration_minutes);

  if changed_when_or_where then
    delete from public.notifications
      where meetup_id = p_meetup_id and kind in ('meetup_updated', 'meetup_reminder');
    insert into public.notifications (user_id, kind, meetup_id, title, body, href)
    select pk.user_id, 'meetup_updated', m.id,
      'Updated: ' || m.title,
      'Now at ' || m.location_name || ' · starts ' || to_char(m.starts_at at time zone 'America/Toronto', 'Mon DD HH24:MI'),
      '/meetups/' || m.id::text
    from public.meetup_pecks pk
    join public.meetups m on m.id = pk.meetup_id
    where pk.meetup_id = p_meetup_id and pk.user_id <> viewer
    on conflict do nothing;
  end if;

  return p_meetup_id;
end;
$$;

revoke execute on function public.guest_meetup_json(public.meetups, public.profiles) from public, anon, authenticated;
revoke execute on function public.guest_past_meetups() from public;
grant execute on function public.guest_meetups(uuid), public.guest_past_meetups() to anon, authenticated;

commit;
