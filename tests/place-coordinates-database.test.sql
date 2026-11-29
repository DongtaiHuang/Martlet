-- Place coordinates are rounded, and place meetups copy the place (migration 044). Rolls back.
begin;
insert into auth.users (id) values ('9f100000-0000-4000-8000-000000000001');
-- Full-precision coordinates, as approved suggestions had.
insert into public.places (id, name, kind, latitude, longitude) values ('test-precise-spot', 'Precise spot', 'park', 45.5042167061589123, -73.5763279875035456);
do $$ begin
  if (select latitude from public.places where id = 'test-precise-spot') <> 45.504217 then raise exception 'Latitude not rounded'; end if;
  if (select longitude from public.places where id = 'test-precise-spot') <> -73.576328 then raise exception 'Longitude not rounded'; end if;
  if exists (select 1 from public.places where latitude <> round(latitude::numeric, 6)::double precision) then
    raise exception 'An existing place still has unrounded coordinates';
  end if;
end $$;

-- The app sends what it read back from the API (rounded to 15 digits); the meetup still saves.
set local role authenticated;
select set_config('request.jwt.claim.sub', '9f100000-0000-4000-8000-000000000001', true);
insert into public.meetups (host_id, title, category, location_name, latitude, longitude, place_id, starts_at)
values (auth.uid(), 'Picnic', 'food', 'Precise spot', 45.5042167061589, -73.5763279875035, 'test-precise-spot', now() + interval '2 hours');
do $$ begin
  if not exists (select 1 from public.meetups where title = 'Picnic' and latitude = 45.504217 and longitude = -73.576328) then
    raise exception 'Place meetup did not take the place''s position';
  end if;
end $$;
rollback;
