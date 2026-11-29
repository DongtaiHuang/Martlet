-- Meetup durations and past meetups (migration 043). Disposable database; rolls back.
begin;
insert into auth.users (id) values ('9e100000-0000-4000-8000-000000000001'), ('9e100000-0000-4000-8000-000000000002');
create temp table ids (name text primary key, id uuid);
grant all on ids to authenticated;

-- The host creates three meetups (as the owner, so start times can be in the past).
insert into public.meetups (host_id, title, category, location_name, latitude, longitude, starts_at, duration_minutes)
select '9e100000-0000-4000-8000-000000000001', t.title, 'study', c.name, c.latitude, c.longitude, now() + t.offs, t.mins
from public.campus_locations c, (values
  ('Ongoing study', interval '-30 minutes', 120),
  ('Finished study', interval '-3 hours', 60),
  ('Later study', interval '2 hours', 90)
) as t(title, offs, mins)
where c.name = 'McLennan Library';
insert into ids select title, id from public.meetups where title in ('Ongoing study', 'Finished study', 'Later study');

do $$ begin
  if (select ends_at - starts_at from public.meetups where title = 'Later study') <> interval '90 minutes' then
    raise exception 'ends_at not kept by the trigger';
  end if;
  begin
    update public.meetups set duration_minutes = 5 where title = 'Later study';
    raise exception 'A 5-minute meetup was accepted';
  exception when check_violation then null; end;
end $$;

-- Another student can join the ongoing meetup, but not the finished one.
set local role authenticated;
select set_config('request.jwt.claim.sub', '9e100000-0000-4000-8000-000000000002', true);
insert into public.meetup_pecks (meetup_id, user_id) values ((select id from ids where name = 'Ongoing study'), auth.uid());
insert into public.meetup_flaps (meetup_id, user_id) values ((select id from ids where name = 'Ongoing study'), auth.uid());
do $$ begin
  begin
    insert into public.meetup_pecks (meetup_id, user_id) values ((select id from ids where name = 'Finished study'), auth.uid());
    raise exception 'Joined a finished meetup';
  exception when insufficient_privilege then null; end;
end $$;

-- Guests see ongoing and upcoming meetups, and the finished one in the past list.
set local role anon;
do $$ begin
  if not exists (select 1 from public.guest_meetups() g where g->>'title' = 'Ongoing study' and (g->>'duration_minutes')::int = 120) then
    raise exception 'Guest feed misses the ongoing meetup';
  end if;
  if exists (select 1 from public.guest_meetups() g where g->>'title' = 'Finished study') then
    raise exception 'Guest feed shows a finished meetup';
  end if;
  if not exists (select 1 from public.guest_past_meetups() g where g->>'title' = 'Finished study') then
    raise exception 'Past list misses the finished meetup';
  end if;
end $$;

-- The host changes the later meetup's length; its end follows.
set local role authenticated;
select set_config('request.jwt.claim.sub', '9e100000-0000-4000-8000-000000000001', true);
do $$ declare v_id uuid := (select id from ids where name = 'Later study'); begin
  perform public.update_my_meetup(v_id, (
    select jsonb_build_object('title', 'Later study', 'categories', jsonb_build_array('study'), 'starts_at', starts_at,
      'location_name', location_name, 'latitude', latitude, 'longitude', longitude, 'duration_minutes', 180)
    from public.meetups where id = v_id));
  if (select ends_at - starts_at from public.meetups where id = v_id) <> interval '180 minutes' then
    raise exception 'Duration edit did not move the end';
  end if;
end $$;
rollback;
