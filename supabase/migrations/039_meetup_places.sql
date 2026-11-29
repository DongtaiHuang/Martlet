-- Meetups at places (ADR 0055): a mapped meetup can now be at an approved place (migration 038)
-- as well as a campus location or a public venue. It still has to match an approved catalog row
-- exactly (ADR 0022), now by a third foreign key. Run after 038. Safe to re-run.
begin;

-- The foreign key target: a place's id, name and coordinates together.
alter table public.places drop constraint if exists places_location_key;
alter table public.places add constraint places_location_key unique (id, name, latitude, longitude);

alter table public.meetups add column if not exists place_id text;

-- Campus meetups are the catalog rows with neither a venue nor a place. Generated columns can't
-- be altered, so the campus key and its columns are rebuilt (nothing else uses them).
alter table public.meetups drop constraint if exists meetups_campus_location_fkey;
alter table public.meetups drop column if exists campus_location_name;
alter table public.meetups drop column if exists campus_latitude;
alter table public.meetups drop column if exists campus_longitude;
alter table public.meetups
  add column campus_location_name text generated always as (
    case when public_venue_id is null and place_id is null then location_name end
  ) stored,
  add column campus_latitude double precision generated always as (
    case when public_venue_id is null and place_id is null then latitude end
  ) stored,
  add column campus_longitude double precision generated always as (
    case when public_venue_id is null and place_id is null then longitude end
  ) stored,
  add constraint meetups_campus_location_fkey
    foreign key (campus_location_name, campus_latitude, campus_longitude)
    references public.campus_locations (name, latitude, longitude);

-- A place meetup matches the place exactly; renaming a place carries its meetups along.
alter table public.meetups drop constraint if exists meetups_place_fkey;
alter table public.meetups add constraint meetups_place_fkey
  foreign key (place_id, location_name, latitude, longitude)
  references public.places (id, name, latitude, longitude) on update cascade;

-- One catalog at a time, and custom (text-only) spots have none.
alter table public.meetups drop constraint if exists meetups_one_catalog_check;
alter table public.meetups add constraint meetups_one_catalog_check
  check (num_nonnulls(public_venue_id, place_id) <= 1 and (location_type <> 'custom' or place_id is null));

grant insert (place_id) on public.meetups to authenticated;

-- 014's update_my_meetup, plus the place.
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
    place_id = nullif(p_meetup ->> 'place_id', '')
  where id = p_meetup_id;

  changed_when_or_where := old.starts_at is distinct from new_starts
    or old.location_name is distinct from (p_meetup ->> 'location_name');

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

commit;
