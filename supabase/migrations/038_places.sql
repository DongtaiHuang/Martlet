-- Places (ADR 0054): food spots, cafés, parks, museums and activity spots around McGill, on top of
-- landmarks and meetups. The team seeds the list; students suggest more and a moderator approves
-- them; anyone signed in can ⭐ favourite a place (private to them). Places are approved public
-- spots, so meetups can use them as mapped locations later (ADR 0022). Coordinates are from
-- OpenStreetMap (© OpenStreetMap contributors, ODbL). Safe to re-run.
begin;

create table if not exists public.places (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  name text not null check (char_length(btrim(name)) between 2 and 80),
  kind text not null check (kind in ('food', 'cafe', 'park', 'museum', 'activity')),
  description text not null default '' check (char_length(description) <= 300),
  address text not null default '' check (char_length(address) <= 160),
  -- Greater Montréal only.
  latitude double precision not null check (latitude between 45.40 and 45.72),
  longitude double precision not null check (longitude between -73.98 and -73.47),
  hidden boolean not null default false,
  suggested_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists places_kind_idx on public.places (kind) where not hidden;
alter table public.places enable row level security;
revoke all on public.places from public, anon, authenticated;
grant select on public.places to anon, authenticated;
drop policy if exists "Read visible places" on public.places;
create policy "Read visible places" on public.places for select to anon, authenticated using (not hidden);

-- Favourites: private to each student.
create table if not exists public.place_favorites (
  user_id uuid not null references public.profiles(id) on delete cascade,
  place_id text not null references public.places(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, place_id)
);
alter table public.place_favorites enable row level security;
revoke all on public.place_favorites from public, anon, authenticated;
grant select, insert, delete on public.place_favorites to authenticated;
drop policy if exists "Read own favourites" on public.place_favorites;
create policy "Read own favourites" on public.place_favorites for select to authenticated using (user_id = (select auth.uid()));
drop policy if exists "Add own favourites" on public.place_favorites;
create policy "Add own favourites" on public.place_favorites for insert to authenticated
  with check (user_id = (select auth.uid()) and exists (select 1 from public.places p where p.id = place_id and not p.hidden));
drop policy if exists "Remove own favourites" on public.place_favorites;
create policy "Remove own favourites" on public.place_favorites for delete to authenticated using (user_id = (select auth.uid()));

-- Suggestions: a student proposes a place; a moderator approves (it becomes a place) or declines.
create table if not exists public.place_suggestions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 2 and 80),
  kind text not null check (kind in ('food', 'cafe', 'park', 'museum', 'activity')),
  description text not null default '' check (char_length(description) <= 300),
  address text not null default '' check (char_length(address) <= 160),
  latitude double precision not null check (latitude between 45.40 and 45.72),
  longitude double precision not null check (longitude between -73.98 and -73.47),
  status text not null default 'pending' check (status in ('pending', 'approved', 'declined')),
  place_id text references public.places(id) on delete set null,
  review_note text not null default '' check (char_length(review_note) <= 200),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists place_suggestions_pending_idx on public.place_suggestions (created_at) where status = 'pending';
alter table public.place_suggestions enable row level security;
revoke all on public.place_suggestions from public, anon, authenticated;
grant select on public.place_suggestions to authenticated;
drop policy if exists "Read own or review suggestions" on public.place_suggestions;
create policy "Read own or review suggestions" on public.place_suggestions for select to authenticated
  using (user_id = (select auth.uid()) or public.is_moderator());

/** A student suggests a public place. 5 pending at most; refused when it's already on the map nearby. */
create or replace function public.suggest_place(
  p_name text, p_kind text, p_description text, p_address text, p_latitude double precision, p_longitude double precision
) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user(); v_id uuid;
begin
  if (select count(*) from public.place_suggestions where user_id = v_user and status = 'pending') >= 5 then
    raise exception 'too many pending suggestions' using errcode = 'P0001', hint = 'pending-limit';
  end if;
  -- About 40 m: the same spot under a similar name is a duplicate.
  if exists (
    select 1 from public.places p
    where abs(p.latitude - p_latitude) < 0.00036 and abs(p.longitude - p_longitude) < 0.0005
      and lower(left(btrim(p.name), 6)) = lower(left(btrim(p_name), 6))
  ) then
    raise exception 'already on the map' using errcode = 'P0001', hint = 'exists';
  end if;
  insert into public.place_suggestions (user_id, name, kind, description, address, latitude, longitude)
  values (v_user, btrim(p_name), p_kind, btrim(coalesce(p_description, '')), btrim(coalesce(p_address, '')), p_latitude, p_longitude)
  returning id into v_id;
  return v_id;
end $$;

-- Notifications: a place_suggestion kind (one current notice per student).
alter table public.notifications drop constraint if exists notifications_kind_check;
alter table public.notifications add constraint notifications_kind_check
  check (kind in ('meetup_new', 'meetup_reminder', 'trend_like', 'meetup_updated', 'listing_message', 'creator_request', 'place_suggestion'));

/** Moderators approve (the suggestion becomes a place) or decline it, and the student is told. */
create or replace function public.review_place_suggestion(p_id uuid, p_approve boolean, p_note text) returns text
language plpgsql security definer set search_path = '' as $$
declare v_s public.place_suggestions%rowtype; v_slug text; v_place text;
begin
  if not public.is_moderator() then raise exception 'moderators only' using errcode = '42501'; end if;
  select * into v_s from public.place_suggestions where id = p_id for update;
  if not found or v_s.status <> 'pending' then raise exception 'not pending' using errcode = 'P0002'; end if;
  if p_approve then
    v_slug := trim(both '-' from regexp_replace(lower(translate(v_s.name,
      'àâäáãåçéèêëíìîïñóòôöõúùûüýÿÀÂÄÁÃÅÇÉÈÊËÍÌÎÏÑÓÒÔÖÕÚÙÛÜÝ', 'aaaaaaceeeeiiiinooooouuuuyyaaaaaaceeeeiiiinooooouuuuy')), '[^a-z0-9]+', '-', 'g'));
    v_place := left(coalesce(nullif(v_slug, ''), 'place'), 50) || '-' || left(replace(v_s.id::text, '-', ''), 6);
    insert into public.places (id, name, kind, description, address, latitude, longitude, suggested_by)
    values (v_place, v_s.name, v_s.kind, v_s.description, v_s.address, v_s.latitude, v_s.longitude, v_s.user_id);
  end if;
  update public.place_suggestions
  set status = case when p_approve then 'approved' else 'declined' end, place_id = v_place,
      review_note = left(btrim(coalesce(p_note, '')), 200), reviewed_at = now()
  where id = p_id;
  delete from public.notifications where user_id = v_s.user_id and kind = 'place_suggestion';
  insert into public.notifications (user_id, kind, title, body, href)
  values (
    v_s.user_id, 'place_suggestion',
    left(case when p_approve then '“' || v_s.name || '” is on the map. Thanks!' else 'Your suggestion “' || v_s.name || '” wasn’t added' end, 200),
    left(btrim(coalesce(p_note, '')), 300),
    case when p_approve then '/places/' || v_place else '/places' end
  );
  return case when p_approve then v_place else 'declined' end;
end $$;

/** Moderators hide a place (or bring it back). */
create or replace function public.set_place_hidden(p_place text, p_hidden boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_moderator() then raise exception 'moderators only' using errcode = '42501'; end if;
  update public.places set hidden = p_hidden where id = p_place;
end $$;

revoke execute on function public.suggest_place(text, text, text, text, double precision, double precision),
  public.review_place_suggestion(uuid, boolean, text), public.set_place_hidden(text, boolean) from public, anon;
grant execute on function public.suggest_place(text, text, text, text, double precision, double precision),
  public.review_place_suggestion(uuid, boolean, text), public.set_place_hidden(text, boolean) to authenticated;

-- The seed list ----------------------------------------------------------------------------------
insert into public.places (id, name, kind, description, address, latitude, longitude) values
  -- Food
  ('schwartzs', 'Schwartz''s Deli', 'food', 'Montréal smoked meat since 1928. Expect a line, and expect it to be worth it.', '3895 Boulevard Saint-Laurent', 45.516328, -73.577650),
  ('lola-rosa-milton', 'Lola Rosa (Milton)', 'food', 'Vegetarian comfort food a block from campus. Good for a group lunch.', '545 Rue Milton', 45.507246, -73.575809),
  ('patati-patata', 'Patati Patata', 'food', 'A tiny Plateau counter for poutine, burgers and grilled cheese.', '4177 Boulevard Saint-Laurent', 45.518055, -73.581461),
  ('kazu', 'Kazu', 'food', 'Small Japanese spot downtown; the pork bowl is famous.', '1844 Rue Sainte-Catherine Ouest', 45.493049, -73.579880),
  ('boustan-crescent', 'Boustan (Crescent)', 'food', 'Late-night Lebanese shawarma and garlic potatoes.', '2020A Rue Crescent', 45.498055, -73.577840),
  ('dunns-metcalfe', 'Dunn''s Famous (Metcalfe)', 'food', 'Smoked meat downtown, open late.', '1249 Rue Metcalfe', 45.500546, -73.571638),
  ('chez-claudette', 'Chez Claudette', 'food', 'A Plateau diner for big breakfasts and poutine.', '351 Avenue Laurier Est', 45.526408, -73.590054),
  ('lesters-deli', 'Lester''s Deli', 'food', 'Outremont smoked meat and fries since 1951.', '1053A Avenue Bernard', 45.522185, -73.607134),
  -- Cafés
  ('cafe-myriade-mackay', 'Café Myriade (Mackay)', 'cafe', 'Serious espresso near Concordia; a calm place to study.', '1432 Rue Mackay', 45.496073, -73.577853),
  ('pikolo', 'Pikolo Espresso Bar', 'cafe', 'Bright little café by the Quartier des spectacles.', '1635 Rue Clark', 45.510789, -73.566823),
  ('cafe-olimpico', 'Café Olimpico (Mile End)', 'cafe', 'The Mile End classic: cappuccino on the terrace.', '124 Rue Saint-Viateur Ouest', 45.524084, -73.600261),
  ('cafe-santropol', 'Café Santropol', 'cafe', 'Milton-Parc institution with a hidden garden and giant sandwiches.', '3990 Rue Saint-Urbain', 45.515575, -73.580530),
  ('humble-lion', 'Humble Lion', 'cafe', 'Coffee across Sherbrooke from the Roddick Gates.', 'Rue Sherbrooke Ouest', 45.503401, -73.574743),
  ('crew-collective', 'Crew Collective & Café', 'cafe', 'A café inside a grand old bank hall in Old Montréal.', '360 Rue Saint-Jacques', 45.502262, -73.559095),
  ('cafe-neve-rachel', 'Café Névé (Rachel)', 'cafe', 'Plateau café with long tables, popular with students.', '151 Rue Rachel Est', 45.519496, -73.580479),
  ('tommy-cafe', 'Tommy Café (Notre-Dame)', 'cafe', 'Plants, big windows and pastries in Old Montréal.', '200 Rue Notre-Dame Ouest', 45.503769, -73.557348),
  -- Parks
  ('parc-jeanne-mance', 'Parc Jeanne-Mance', 'park', 'Fields, tennis and beach volleyball at the foot of Mount Royal.', 'Avenue de l''Esplanade', 45.515027, -73.583440),
  ('square-saint-louis', 'Square Saint-Louis', 'park', 'A leafy square with a fountain and Victorian houses.', 'Rue Saint-Denis', 45.516976, -73.569970),
  ('parc-la-fontaine', 'Parc La Fontaine', 'park', 'A big Plateau park with a pond; skating in winter.', '3819 Avenue Calixa-Lavallée', 45.526244, -73.569003),
  ('parc-jarry', 'Parc Jarry', 'park', 'Wide lawns, a pond and sports fields up north.', '205 Rue Gary-Carter', 45.535611, -73.628422),
  ('square-dorchester', 'Square Dorchester', 'park', 'Downtown''s green square, good for a lunch break.', 'Boulevard René-Lévesque Ouest', 45.499571, -73.570882),
  ('square-phillips', 'Square Phillips', 'park', 'A small downtown square off Sainte-Catherine.', 'Place Phillips', 45.503783, -73.568641),
  -- Museums
  ('mccord-stewart', 'McCord Stewart Museum', 'museum', 'Montréal''s social history, fashion and photography, right across from campus.', '690 Rue Sherbrooke Ouest', 45.504311, -73.573431),
  ('mac-montreal', 'Musée d''art contemporain (MAC)', 'museum', 'Contemporary art in the Quartier des spectacles.', '185 Rue Sainte-Catherine Ouest', 45.507825, -73.567052),
  ('pointe-a-calliere', 'Pointe-à-Callière', 'museum', 'Archaeology and history where Montréal was founded.', '350 Place Royale', 45.502611, -73.554245),
  ('cca', 'Canadian Centre for Architecture', 'museum', 'Architecture exhibitions and a sculpture garden.', '1920 Rue Baile', 45.490974, -73.579004),
  ('montreal-science-centre', 'Montréal Science Centre', 'museum', 'Hands-on science and an IMAX screen in the Old Port.', '2 Rue de la Commune Ouest', 45.504652, -73.551301),
  ('chateau-ramezay', 'Château Ramezay', 'museum', 'An 18th-century governor''s house and garden.', '280 Rue Notre-Dame Est', 45.508755, -73.553150),
  -- Activities
  ('tam-tams', 'Tam-Tams (Mount Royal)', 'activity', 'Sunday drum circle and picnics at the Cartier monument, spring to fall.', '4056 Avenue du Parc', 45.514218, -73.585226),
  ('cinema-du-parc', 'Cinéma du Parc', 'activity', 'Indie and repertory films next to Milton-Parc.', '3575 Avenue du Parc', 45.510465, -73.575004),
  ('cinema-moderne', 'Cinéma Moderne', 'activity', 'A small Mile End cinema with a café bar.', '5150 Boulevard Saint-Laurent', 45.523405, -73.593903),
  ('randolph-pub-ludique', 'Randolph Pub Ludique', 'activity', 'Hundreds of board games to play with friends.', '2041 Rue Saint-Denis', 45.516372, -73.565976),
  ('allez-up-mile-end', 'Allez Up (Mile End)', 'activity', 'Climbing and bouldering gym.', '5600 Avenue De Gaspé', 45.527869, -73.598191),
  ('allez-up-silos', 'Allez Up (Pointe-Saint-Charles)', 'activity', 'Climbing in old sugar silos by the Lachine Canal.', '1555 Rue Saint-Patrick', 45.486812, -73.561143),
  ('place-des-festivals', 'Place des Festivals', 'activity', 'Free outdoor shows and festivals all summer.', 'Rue Jeanne-Mance', 45.507456, -73.567379),
  ('esplanade-tranquille-rink', 'Esplanade Tranquille rink', 'activity', 'Free outdoor skating downtown in winter, with skate rentals.', '1442 Rue Clark', 45.509518, -73.564750)
on conflict (id) do update set
  name = excluded.name, kind = excluded.kind, description = excluded.description, address = excluded.address,
  latitude = excluded.latitude, longitude = excluded.longitude;

commit;
