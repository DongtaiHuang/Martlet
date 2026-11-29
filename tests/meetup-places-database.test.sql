-- Meetups at places (migration 039). Run on a disposable migrated database. Fixtures roll back.
begin;
insert into auth.users (id) values ('9b000000-0000-4000-8000-000000000001');
set local role authenticated;
select set_config('request.jwt.claim.sub', '9b000000-0000-4000-8000-000000000001', true);

-- At a place: matches the place exactly.
insert into public.meetups (host_id, title, category, location_name, latitude, longitude, place_id, starts_at)
select auth.uid(), 'Coffee at Santropol', 'coffee', name, latitude, longitude, id, now() + interval '2 hours'
from public.places where id = 'cafe-santropol';
-- On campus, as before.
insert into public.meetups (host_id, title, category, location_name, latitude, longitude, starts_at)
select auth.uid(), 'Study at McLennan', 'study', name, latitude, longitude, now() + interval '3 hours'
from public.campus_locations where name = 'McLennan Library';

do $$ declare v_id uuid; begin
  if (select count(*) from public.meetups where title in ('Coffee at Santropol', 'Study at McLennan')) <> 2 then
    raise exception 'Place or campus meetup not stored';
  end if;

  -- Since 044 a meetup at a place takes the place's own name and position: a wrong copy is corrected.
  insert into public.meetups (host_id, title, category, location_name, latitude, longitude, place_id, starts_at)
  values (auth.uid(), 'Moved pin', 'coffee', 'Somewhere else', 45.0, -73.0, 'cafe-santropol', now() + interval '2 hours');
  if not exists (select 1 from public.meetups m join public.places p on p.id = m.place_id
      where m.title = 'Moved pin' and m.location_name = p.name and m.latitude = p.latitude and m.longitude = p.longitude) then
    raise exception 'Place meetup not corrected to the place';
  end if;
  -- A made-up place is still refused by the key.
  begin
    insert into public.meetups (host_id, title, category, location_name, latitude, longitude, place_id, starts_at)
    values (auth.uid(), 'Fake place', 'coffee', 'My house', 45.51, -73.57, 'my-house', now() + interval '2 hours');
    raise exception 'Unknown place accepted';
  exception when foreign_key_violation then null; end;

  -- Not a place and a venue at once; custom spots have no place.
  begin
    insert into public.meetups (host_id, title, category, location_name, latitude, longitude, place_id, public_venue_id, starts_at)
    select auth.uid(), 'Both', 'coffee', name, latitude, longitude, id, 'atwater-market', now() + interval '2 hours'
    from public.places where id = 'cafe-santropol';
    raise exception 'Place and venue together accepted';
  exception when check_violation or foreign_key_violation then null; end;
  begin
    insert into public.meetups (host_id, title, category, location_type, location_name, latitude, longitude, place_id, starts_at)
    values (auth.uid(), 'Custom with place', 'coffee', 'custom', 'Near the fountain', null, null, 'cafe-santropol', now() + interval '2 hours');
    raise exception 'Custom spot with a place accepted';
  exception when check_violation then null; end;

  -- The host moves the campus meetup to a place.
  select id into v_id from public.meetups where title = 'Study at McLennan';
  perform public.update_my_meetup(v_id, (
    select jsonb_build_object('title', 'Study at McCord', 'categories', jsonb_build_array('study'), 'starts_at', now() + interval '3 hours',
      'location_name', name, 'latitude', latitude, 'longitude', longitude, 'place_id', id)
    from public.places where id = 'mccord-stewart'));
  if not exists (select 1 from public.meetups where id = v_id and place_id = 'mccord-stewart' and location_name = 'McCord Stewart Museum') then
    raise exception 'Moving a meetup to a place failed';
  end if;
end $$;
rollback;
