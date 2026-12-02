-- Group meetups (migration 047). Run on a disposable migrated database. Fixtures roll back.
begin;

-- H hosts, M is a member, N is a student outside the group.
insert into auth.users (id) values
  ('9c000000-0000-4000-8000-00000000000a'), ('9c000000-0000-4000-8000-00000000000b'), ('9c000000-0000-4000-8000-00000000000c');
create temp table ctx (name text primary key, val text);
grant all on ctx to anon, authenticated;

set local role authenticated;
select set_config('request.jwt.claim.sub', '9c000000-0000-4000-8000-00000000000a', true);
insert into ctx values ('group', public.create_group('Study crew', 'study', '', '', 'open')::text);
insert into ctx values ('secret', public.create_group('Secret crew', 'study', '', '', 'invite')::text);

-- The host (a member) makes one meetup for everyone and one for members only.
insert into public.meetups (host_id, title, category, location_name, latitude, longitude, starts_at, group_id, visibility)
select auth.uid(), 'Open to all', 'study', name, latitude, longitude, now() + interval '2 hours', (select val from ctx where name = 'group')::uuid, 'everyone'
from public.campus_locations where name = 'McLennan Library';
insert into public.meetups (host_id, title, category, location_name, latitude, longitude, starts_at, group_id, visibility)
select auth.uid(), 'Members only', 'study', name, latitude, longitude, now() + interval '3 hours', (select val from ctx where name = 'group')::uuid, 'members'
from public.campus_locations where name = 'McLennan Library';
insert into public.meetups (host_id, title, category, location_name, latitude, longitude, starts_at, group_id, visibility)
select auth.uid(), 'Secret everyone', 'study', name, latitude, longitude, now() + interval '4 hours', (select val from ctx where name = 'secret')::uuid, 'everyone'
from public.campus_locations where name = 'McLennan Library';
do $$ begin
  -- Members-only needs a group.
  begin
    insert into public.meetups (host_id, title, category, location_name, latitude, longitude, starts_at, visibility)
    select auth.uid(), 'No group', 'study', name, latitude, longitude, now() + interval '2 hours', 'members'
    from public.campus_locations where name = 'McLennan Library';
    raise exception 'Members-only without a group accepted';
  exception when check_violation then null; end;
end $$;

-- M joins the group and sees both; pecks the members-only one.
select set_config('request.jwt.claim.sub', '9c000000-0000-4000-8000-00000000000b', true);
select public.join_group((select val from ctx where name = 'group')::uuid);
do $$ begin
  if (select count(*) from public.meetups where title in ('Open to all', 'Members only')) <> 2 then raise exception 'Member misses a group meetup'; end if;
  insert into public.meetup_pecks (meetup_id, user_id) select id, auth.uid() from public.meetups where title = 'Members only';
  insert into ctx select 'members-only', id::text from public.meetups where title = 'Members only';
end $$;

-- N is outside: sees the open one (and the invite-only group's everyone meetup), not the members-only one,
-- its pecks, and can't peck or host for the group.
select set_config('request.jwt.claim.sub', '9c000000-0000-4000-8000-00000000000c', true);
do $$ begin
  if exists (select 1 from public.meetups where title = 'Members only') then raise exception 'Outsider sees a members-only meetup'; end if;
  if not exists (select 1 from public.meetups where title = 'Open to all') then raise exception 'Outsider misses an everyone meetup'; end if;
  if exists (select 1 from public.meetup_pecks) then raise exception 'Outsider sees pecks of a members-only meetup'; end if;
  if (select count(*) from public.meetup_pecks where false) <> 0 then raise exception 'sanity'; end if;
  begin
    insert into public.meetup_pecks (meetup_id, user_id)
    values ((select val from ctx where name = 'members-only')::uuid, auth.uid());
    raise exception 'Peck on an invisible meetup accepted';
  exception when others then if sqlstate <> '42501' and sqlstate <> '23503' then raise; end if; end;
  begin
    insert into public.meetups (host_id, title, category, location_name, latitude, longitude, starts_at, group_id, visibility)
    select auth.uid(), 'Sneaky', 'study', name, latitude, longitude, now() + interval '2 hours', (select val from ctx where name = 'group')::uuid, 'everyone'
    from public.campus_locations where name = 'McLennan Library';
    raise exception 'Non-member hosted for a group';
  exception when insufficient_privilege then null; end;
end $$;

-- Guests see only the everyone meetups, and a group badge only for an open group.
reset role;
set local role anon;
do $$ begin
  if exists (select 1 from public.guest_meetups() j where j ->> 'title' = 'Members only') then raise exception 'Guest sees a members-only meetup'; end if;
  if exists (select 1 from public.guest_meetups((select val from ctx where name = 'members-only')::uuid)) then raise exception 'Guest reads a members-only meetup by id'; end if;
  if (select j #>> '{group,name}' from public.guest_meetups() j where j ->> 'title' = 'Open to all') <> 'Study crew' then raise exception 'Open group badge missing'; end if;
  if (select j -> 'group' from public.guest_meetups() j where j ->> 'title' = 'Secret everyone') <> 'null'::jsonb then raise exception 'Invite-only group name leaked to guests'; end if;
end $$;
reset role;

-- Leaving the group drops M's peck on the members-only meetup.
set local role authenticated;
select set_config('request.jwt.claim.sub', '9c000000-0000-4000-8000-00000000000b', true);
select public.leave_group((select val from ctx where name = 'group')::uuid);
reset role;
do $$ begin
  if exists (select 1 from public.meetup_pecks k join public.meetups m on m.id = k.meetup_id where m.title = 'Members only') then
    raise exception 'Peck survived leaving the group';
  end if;
end $$;

-- Notices: a members-only meetup reaches members only, even with a matching course or category history.
insert into public.meetup_pecks (meetup_id, user_id)
select m.id, '9c000000-0000-4000-8000-00000000000c' from public.meetups m where m.title = 'Open to all';
set local role authenticated;
select set_config('request.jwt.claim.sub', '9c000000-0000-4000-8000-00000000000a', true);
select public.notify_meetup_created((select id from public.meetups where title = 'Members only'));
select public.notify_meetup_created((select id from public.meetups where title = 'Open to all'));
reset role;
do $$ begin
  if exists (select 1 from public.notifications n join public.meetups m on m.id = n.meetup_id
             where m.title = 'Members only' and n.user_id = '9c000000-0000-4000-8000-00000000000c') then
    raise exception 'Non-member notified of a members-only meetup';
  end if;
  if not exists (select 1 from public.notifications n join public.meetups m on m.id = n.meetup_id
                 where m.title = 'Open to all' and n.user_id = '9c000000-0000-4000-8000-00000000000c') then
    raise exception 'Interested student not notified of an everyone meetup';
  end if;
end $$;

rollback;
