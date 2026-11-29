-- Fix meetups at places (ADR 0062). A place meetup must match its place exactly (ADR 0055), but
-- places approved from suggestions kept full-precision coordinates (e.g. 45.5042167061589…).
-- The API returns them rounded to 15 significant digits, so the app sent back a value that no
-- longer matched and the meetup was refused. Now:
--   1. place coordinates are rounded to 6 decimals (about 10 cm), now and on every save, and
--      meetups at those places follow (meetups_place_fkey cascades);
--   2. a meetup at a place takes its name and coordinates from the place in the database, so a
--      copy from the browser can't mismatch.
-- Run after 039 and 042. Safe to re-run.
begin;

create or replace function public.places_round_coordinates() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.latitude := round(new.latitude::numeric, 6)::double precision;
  new.longitude := round(new.longitude::numeric, 6)::double precision;
  return new;
end $$;
drop trigger if exists places_round_coordinates on public.places;
create trigger places_round_coordinates before insert or update of latitude, longitude on public.places
  for each row execute function public.places_round_coordinates();

-- Suggestions too, so an approved one starts rounded.
drop trigger if exists place_suggestions_round_coordinates on public.place_suggestions;
create trigger place_suggestions_round_coordinates before insert or update of latitude, longitude on public.place_suggestions
  for each row execute function public.places_round_coordinates();

/** A meetup at a place copies the place's name and position (the key then always matches). */
create or replace function public.meetups_copy_place() returns trigger
language plpgsql security definer set search_path = '' as $$
declare v_place public.places%rowtype;
begin
  if new.place_id is not null then
    select * into v_place from public.places where id = new.place_id;
    if found then
      new.location_name := v_place.name;
      new.latitude := v_place.latitude;
      new.longitude := v_place.longitude;
    end if;
  end if;
  return new;
end $$;
drop trigger if exists meetups_copy_place on public.meetups;
create trigger meetups_copy_place before insert or update of place_id, location_name, latitude, longitude on public.meetups
  for each row execute function public.meetups_copy_place();

-- Round the existing places (and so their meetups, through the cascading key).
update public.places
set latitude = round(latitude::numeric, 6)::double precision, longitude = round(longitude::numeric, 6)::double precision
where latitude <> round(latitude::numeric, 6)::double precision or longitude <> round(longitude::numeric, 6)::double precision;
update public.place_suggestions
set latitude = round(latitude::numeric, 6)::double precision, longitude = round(longitude::numeric, 6)::double precision
where latitude <> round(latitude::numeric, 6)::double precision or longitude <> round(longitude::numeric, 6)::double precision;

commit;
