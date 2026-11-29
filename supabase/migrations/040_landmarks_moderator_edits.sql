-- More landmarks, and moderators can update location info (ADR 0057). Seven new landmarks
-- (coordinates from OpenStreetMap). Moderators edit a landmark's or place's name, text, position
-- and visibility from the app; every edit records who and when. Run after 032 and 039.
-- Safe to re-run (new landmarks are only added once, so moderator edits are kept).
begin;

insert into public.landmarks (id, name, latitude, longitude, radius_m, challenge_prompt, description) values
  ('la-ronde', 'La Ronde', 45.524140, -73.535192, 250,
   'Take a photo at La Ronde with a ride (or the river) behind you.',
   'Montréal''s amusement park on Île Sainte-Hélène, opened for Expo 67.'),
  ('casino-de-montreal', 'Casino de Montréal', 45.505510, -73.525828, 120,
   'Take a photo outside the Casino with its glowing pavilion behind you.',
   'Housed in the former French and Québec pavilions from Expo 67 on Île Notre-Dame.'),
  ('the-ring', 'The Ring (Place Ville Marie)', 45.501513, -73.569327, 80,
   'Line up a photo through The Ring with McGill College Avenue and Mount Royal behind it.',
   'A giant ring on the Place Ville Marie esplanade (2022) that frames the view up McGill College Avenue to campus and the mountain.'),
  ('old-port-clock-tower', 'Old Port Clock Tower', 45.512243, -73.545825, 80,
   'Take a photo at the foot of the Clock Tower at the end of the quay.',
   'Tour de l''Horloge (1922), the Old Port''s lighthouse-like tower at the end of Quai de l''Horloge, a memorial to sailors lost in the First World War.'),
  ('grande-roue-montreal', 'La Grande Roue de Montréal', 45.508476, -73.548665, 80,
   'Take a photo with the Grande Roue behind you, or the view from the top.',
   'The Old Port''s Ferris wheel, the tallest in Canada, looking over the river and the old city.'),
  ('udem-roger-gaudry', 'Université de Montréal (Roger-Gaudry)', 45.502909, -73.615488, 150,
   'Take a photo with the Roger-Gaudry tower behind you.',
   'UdeM''s main pavilion on the north side of Mount Royal, with its Art Deco tower by Ernest Cormier.'),
  ('polytechnique-montreal', 'Polytechnique Montréal', 45.504744, -73.613377, 120,
   'Take a photo outside Polytechnique, our engineering neighbours across the mountain.',
   'Québec''s engineering school on the Université de Montréal campus, founded in 1873.')
on conflict (id) do nothing;

-- Who changed a location last, and when.
alter table public.landmarks add column if not exists updated_at timestamptz;
alter table public.landmarks add column if not exists updated_by uuid references public.profiles(id) on delete set null;
alter table public.places add column if not exists updated_at timestamptz;
alter table public.places add column if not exists updated_by uuid references public.profiles(id) on delete set null;

/** Moderators update a landmark: kept in greater Montréal; table checks still apply (name length, radius). */
create or replace function public.moderate_landmark(
  p_id text, p_name text, p_description text, p_challenge text,
  p_latitude double precision, p_longitude double precision, p_radius integer, p_hidden boolean
) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_moderator() then raise exception 'moderators only' using errcode = '42501'; end if;
  -- Greater Montréal, like places (the table itself allows anywhere on Earth).
  if p_latitude is null or p_longitude is null or p_latitude not between 45.40 and 45.72 or p_longitude not between -73.98 and -73.47 then
    raise exception 'outside Montréal' using errcode = '23514';
  end if;
  update public.landmarks set
    name = btrim(p_name), description = btrim(coalesce(p_description, '')), challenge_prompt = btrim(p_challenge),
    latitude = p_latitude, longitude = p_longitude, radius_m = p_radius, hidden = coalesce(p_hidden, false),
    updated_at = now(), updated_by = auth.uid()
  where id = p_id;
  if not found then raise exception 'no such landmark' using errcode = 'P0002'; end if;
end $$;

/**
 * Moderators update a place. Meetups at the place follow its new name and position (the
 * meetups_place_fkey key cascades, ADR 0055).
 */
create or replace function public.moderate_place(
  p_id text, p_name text, p_kind text, p_description text, p_address text,
  p_latitude double precision, p_longitude double precision, p_hidden boolean
) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_moderator() then raise exception 'moderators only' using errcode = '42501'; end if;
  update public.places set
    name = btrim(p_name), kind = p_kind, description = btrim(coalesce(p_description, '')), address = btrim(coalesce(p_address, '')),
    latitude = p_latitude, longitude = p_longitude, hidden = coalesce(p_hidden, false),
    updated_at = now(), updated_by = auth.uid()
  where id = p_id;
  if not found then raise exception 'no such place' using errcode = 'P0002'; end if;
end $$;

/** Hidden landmarks and places, for moderators to restore (RLS hides them from everyone else). */
create or replace function public.hidden_locations() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_moderator() then raise exception 'moderators only' using errcode = '42501'; end if;
  return coalesce((
    select jsonb_agg(row order by row->>'name') from (
      select jsonb_build_object('type', 'landmark', 'id', id, 'name', name) as row from public.landmarks where hidden
      union all
      select jsonb_build_object('type', 'place', 'id', id, 'name', name) from public.places where hidden
    ) t), '[]'::jsonb);
end $$;

/** Bring a hidden landmark or place back. */
create or replace function public.restore_location(p_type text, p_id text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_moderator() then raise exception 'moderators only' using errcode = '42501'; end if;
  if p_type = 'landmark' then
    update public.landmarks set hidden = false, updated_at = now(), updated_by = auth.uid() where id = p_id;
  elsif p_type = 'place' then
    update public.places set hidden = false, updated_at = now(), updated_by = auth.uid() where id = p_id;
  else
    raise exception 'unknown type' using errcode = '22023';
  end if;
end $$;

revoke execute on function public.moderate_landmark(text, text, text, text, double precision, double precision, integer, boolean),
  public.moderate_place(text, text, text, text, text, double precision, double precision, boolean),
  public.hidden_locations(), public.restore_location(text, text) from public, anon;
grant execute on function public.moderate_landmark(text, text, text, text, double precision, double precision, integer, boolean),
  public.moderate_place(text, text, text, text, text, double precision, double precision, boolean),
  public.hidden_locations(), public.restore_location(text, text) to authenticated;

commit;
