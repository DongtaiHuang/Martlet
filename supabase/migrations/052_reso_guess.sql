-- RÉSO Guess (ADR 0073): a daily set of five underground photos; players guess where each was taken.
-- The answers stay in the database. start_reso_play() hands out the day's photos without positions,
-- and submit_reso_guess() stores one guess per round, scores it and only then returns the answer.
-- Players can't read or write any table directly; all access goes through the functions below.
begin;

create table public.reso_photos (
  id uuid primary key default gen_random_uuid(),
  image text not null check (image ~ '^/images/reso/[a-z0-9]{12}\.webp$'),
  lng double precision not null check (lng between -73.582 and -73.562),
  lat double precision not null check (lat between 45.495 and 45.511),
  title text not null check (length(title) between 1 and 120),
  building_id text,
  note text,
  author text not null,
  licence text not null,
  source_url text,
  active boolean not null default true
);

-- One play per student per Montréal day. photo_ids fixes the day's five photos when the play starts.
create table public.reso_plays (
  user_id uuid not null references public.profiles(id) on delete cascade,
  day date not null,
  photo_ids uuid[] not null check (cardinality(photo_ids) = 5),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  total integer not null default 0 check (total between 0 and 5000),
  done_rounds integer not null default 0 check (done_rounds between 0 and 5),
  primary key (user_id, day)
);
create index reso_plays_board_idx on public.reso_plays (day, total desc, finished_at) where finished_at is not null;

create table public.reso_guesses (
  user_id uuid not null,
  day date not null,
  round integer not null check (round between 1 and 5),
  photo_id uuid not null references public.reso_photos(id),
  guess_lng double precision not null,
  guess_lat double precision not null,
  distance_m integer not null check (distance_m >= 0),
  points integer not null check (points between 0 and 1000),
  primary key (user_id, day, round),
  foreign key (user_id, day) references public.reso_plays(user_id, day) on delete cascade
);

alter table public.reso_photos enable row level security;
alter table public.reso_plays enable row level security;
alter table public.reso_guesses enable row level security;
revoke all on public.reso_photos, public.reso_plays, public.reso_guesses from public, anon, authenticated;

create function public.reso_today() returns date
language sql stable set search_path = '' as $$ select (now() at time zone 'America/Montreal')::date $$;

-- The day's five photos: the same for everyone, reshuffled each day.
create function public.reso_daily_photos(p_day date) returns setof uuid
language sql stable security definer set search_path = '' as $$
  select id from public.reso_photos where active order by md5(p_day::text || id::text) limit 5
$$;

create function public.reso_answer(p public.reso_photos) returns jsonb
language sql immutable set search_path = '' as $$
  select jsonb_build_object('lng', p.lng, 'lat', p.lat, 'title', p.title, 'building_id', p.building_id, 'note', p.note, 'source_url', p.source_url)
$$;

create function public.start_reso_play() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  today date := public.reso_today();
  ids uuid[];
  play public.reso_plays;
begin
  if uid is null then raise exception 'sign in required' using errcode = '42501'; end if;
  select * into play from public.reso_plays where user_id = uid and day = today;
  if not found then
    ids := array(select public.reso_daily_photos(today));
    if cardinality(ids) < 5 then raise exception 'not enough photos'; end if;
    insert into public.reso_plays (user_id, day, photo_ids) values (uid, today, ids)
      on conflict do nothing;
    select * into play from public.reso_plays where user_id = uid and day = today;
  end if;
  return jsonb_build_object(
    'day', play.day,
    'total', play.total,
    'rounds', (select jsonb_agg(jsonb_build_object('round', r.round, 'image', p.image, 'author', p.author, 'licence', p.licence) order by r.round)
               from unnest(play.photo_ids) with ordinality as r(photo_id, round) join public.reso_photos p on p.id = r.photo_id),
    'guesses', coalesce((select jsonb_agg(jsonb_build_object(
                  'round', g.round, 'guess', jsonb_build_object('lng', g.guess_lng, 'lat', g.guess_lat),
                  'distance_m', g.distance_m, 'points', g.points, 'answer', public.reso_answer(p)) order by g.round)
               from public.reso_guesses g join public.reso_photos p on p.id = g.photo_id
               where g.user_id = uid and g.day = today), '[]'::jsonb)
  );
end;
$$;

-- Scores one guess: 1000 points on the spot, 513 at 100 m, 264 at 200 m.
create function public.submit_reso_guess(p_round integer, p_lng double precision, p_lat double precision) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  today date := public.reso_today();
  play public.reso_plays;
  photo public.reso_photos;
  dist integer;
  pts integer;
begin
  if uid is null then raise exception 'sign in required' using errcode = '42501'; end if;
  select * into play from public.reso_plays where user_id = uid and day = today for update;
  if not found then raise exception 'no play today' using errcode = '22023'; end if;
  if p_round is null or p_round not between 1 and 5 then raise exception 'bad round' using errcode = '22023'; end if;
  if p_lng is null or p_lat is null or not (p_lng between -73.60 and -73.54 and p_lat between 45.48 and 45.53) then
    raise exception 'guess outside the map' using errcode = '22023';
  end if;
  if exists (select 1 from public.reso_guesses where user_id = uid and day = today and round = p_round) then
    raise exception 'round already guessed' using errcode = '22023';
  end if;
  select * into photo from public.reso_photos where id = play.photo_ids[p_round];
  dist := round(sqrt(((p_lng - photo.lng) * 78700) ^ 2 + ((p_lat - photo.lat) * 111200) ^ 2));
  pts := round(1000 * exp(-dist / 150.0));
  insert into public.reso_guesses (user_id, day, round, photo_id, guess_lng, guess_lat, distance_m, points)
    values (uid, today, p_round, photo.id, p_lng, p_lat, dist, pts);
  update public.reso_plays
    set total = total + pts, done_rounds = done_rounds + 1,
        finished_at = case when done_rounds + 1 = 5 then now() end
    where user_id = uid and day = today
    returning * into play;
  return jsonb_build_object('round', p_round, 'guess', jsonb_build_object('lng', p_lng, 'lat', p_lat),
    'distance_m', dist, 'points', pts, 'total', play.total, 'done_rounds', play.done_rounds, 'answer', public.reso_answer(photo));
end;
$$;

-- Today's finished plays plus the caller's own rank. Display names only.
create function public.get_reso_leaderboard(p_limit integer default 10) returns jsonb
language sql stable security definer set search_path = '' as $$
  with ranked as (
    select s.user_id, s.total, s.finished_at, coalesce(p.display_name, 'Martlet Student') as name,
           rank() over (order by s.total desc) as rank
    from public.reso_plays s left join public.profiles p on p.id = s.user_id
    where s.day = public.reso_today() and s.finished_at is not null
  )
  select jsonb_build_object(
    'top', coalesce((select jsonb_agg(jsonb_build_object('rank', rank, 'name', name, 'score', total, 'me', user_id = auth.uid()) order by rank, finished_at)
                     from (select * from ranked order by rank, finished_at limit least(greatest(p_limit, 1), 50)) t), '[]'::jsonb),
    'me', (select jsonb_build_object('rank', rank, 'score', total) from ranked where user_id = auth.uid()),
    'players', (select count(*) from ranked)
  );
$$;

revoke execute on function public.reso_today(), public.reso_daily_photos(date), public.reso_answer(public.reso_photos),
  public.start_reso_play(), public.submit_reso_guess(integer, double precision, double precision), public.get_reso_leaderboard(integer)
  from public, anon, authenticated;
grant execute on function public.start_reso_play(), public.submit_reso_guess(integer, double precision, double precision), public.get_reso_leaderboard(integer)
  to authenticated;

-- Starting pool: 13 freely licensed Wikimedia Commons photos (scripts/import-reso-photos.mjs).
insert into public.reso_photos (image, lng, lat, title, building_id, note, author, licence, source_url) values
  ('/images/reso/l2xxnxk5zv7p.webp', -73.56739, 45.50046, 'Gare Centrale concourse', 'gare-centrale', 'The main train hall, linked indoors to Place Ville Marie and the Reine Elizabeth.', 'LHOON from Mechelen, Belgium', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Concourse_2008_Montreal_Central_Station.jpg'),
  ('/images/reso/rbypvw2t761o.webp', -73.56739, 45.50046, 'Gare Centrale bas-reliefs', 'gare-centrale', 'Art Deco reliefs from 1943 above the train hall.', 'Tony Hisgett from Birmingham, UK', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Relief_Montreal_Station_(7953214506).jpg'),
  ('/images/reso/43v4pjxzs8l9.webp', -73.56832, 45.50803, 'Place-des-Arts station', null, 'Green line; tunnels lead to the concert halls and Complexe Desjardins.', 'remundo', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Place_des_Arts,_Montreal_metro_(30393814322).jpg'),
  ('/images/reso/aos52lughg4t.webp', -73.57128, 45.50301, 'Centre Eaton atrium', 'eaton-centre', 'Reached indoors from McGill station.', 'Jeangagnon', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Centre_Eaton_de_Montreal_10.jpg'),
  ('/images/reso/1vsgrghc707z.webp', -73.56311, 45.50209, 'Square-Victoria-OACI station', null, 'Orange line, under the Quartier international.', 'Jeangagnon', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Station_Square-Victoria-OACI_-_03.jpg'),
  ('/images/reso/l2e4lt1bydss.webp', -73.5628, 45.50173, 'Square-Victoria tunnel', null, 'Corridor between Square-Victoria station and the towers to the south.', 'Coastal Elite from Halifax, Canada', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Underground_City_(29556981184).jpg'),
  ('/images/reso/225n4w6vcvsh.webp', -73.57246, 45.50224, 'McGill REM station', null, 'The REM''s deep station, connected to the green line''s McGill station.', 'Kit1210', 'CC0', 'https://commons.wikimedia.org/wiki/File:Turnstiles_at_McGill_REM_Station.jpg'),
  ('/images/reso/285nl6ek0tb1.webp', -73.56696, 45.49819, 'Bonaventure station hall', null, 'Orange line; indoor links to Place Bonaventure, Gare Centrale and the Bell Centre.', 'Gene.arboit', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ville_souterraine_(Bonaventure_m%C3%A9tro,_Montr%C3%A9al).jpg'),
  ('/images/reso/oy5z2mhqpzta.webp', -73.57509, 45.50061, 'Peel station', null, 'Green line, steps from Les Cours Mont-Royal.', 'Matthew Clemente', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Montreal_metro_peel_interior.jpg'),
  ('/images/reso/7csuxg4z7ipx.webp', -73.57016, 45.50379, 'Promenades Cathédrale', 'promenades-cathedrale', 'Shops under Christ Church Cathedral.', 'Jean Gagnon', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Promenades_Cathedrale_5.jpg'),
  ('/images/reso/0nvlmx3c1z56.webp', -73.56443, 45.50746, 'Complexe Desjardins atrium', 'complexe-desjardins', 'Linked to Place-des-Arts and Place-d''Armes.', 'Agatheflourent', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Complexe_Desjardins_int%C3%A9rieur.jpg'),
  ('/images/reso/gbjae3wg18fc.webp', -73.56696, 45.49819, 'Bonaventure station escalators', null, null, 'Baron Maddock', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:CNIM_Escalators_at_the_Bonaventure_station.jpg'),
  ('/images/reso/4bv95zkt9igy.webp', -73.5719, 45.50187, 'Place Montréal Trust food court', 'place-montreal-trust', 'Below McGill College Avenue, between McGill and Peel stations.', 'Canmenwalker', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Montr%C3%A9al_Trust_Food_Court_2026.JPG');

commit;
