-- RÉSO Guess (migration 052). Run only on a disposable database with all migrations applied.
begin;
create function pg_temp.assert(ok boolean, what text) returns void language plpgsql as $$
begin
  if ok is not true then raise exception 'Assertion failed: %', what; end if;
end;
$$;
create function pg_temp.expect_error(command text, expected text) returns void language plpgsql as $$
begin
  execute command;
  raise exception 'Expected SQLSTATE % from: %', expected, command;
exception when others then
  if sqlstate <> expected then raise; end if;
end;
$$;
create temp table play (body jsonb) on commit drop;
create temp table ans (round integer, lng double precision, lat double precision) on commit drop;
create temp table res (body jsonb) on commit drop;
grant all on play, ans, res to authenticated;

insert into auth.users (id) values ('00000000-0000-4000-8000-000000000521'), ('00000000-0000-4000-8000-000000000522');
set local role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000521', true);

-- The answers are hidden: no table can be read or written directly.
select pg_temp.expect_error($q$select * from public.reso_photos$q$, '42501');
select pg_temp.expect_error($q$select * from public.reso_plays$q$, '42501');
select pg_temp.expect_error($q$insert into public.reso_guesses (user_id, day, round, points) values (auth.uid(), current_date, 1, 1000)$q$, '42501');
select pg_temp.expect_error($q$select public.reso_daily_photos(current_date)$q$, '42501');

-- No guess before the day's play has started.
select pg_temp.expect_error($q$select public.submit_reso_guess(1, -73.567, 45.5)$q$, '22023');

-- Five photos, with credits and no positions.
insert into play select public.start_reso_play();
select pg_temp.assert(jsonb_array_length((select body from play)->'rounds') = 5, 'five rounds');
select pg_temp.assert(((select body from play)->'rounds')::text not like '%"lng"%' and ((select body from play)->'rounds')::text not like '%"lat"%', 'no positions in rounds');
select pg_temp.assert(((select body from play)->'rounds'->0->>'author') <> '' and ((select body from play)->'rounds'->0->>'licence') <> '', 'credit present');
select pg_temp.assert(jsonb_array_length((select body from play)->'guesses') = 0, 'no guesses yet');
-- Starting again resumes the same play.
select pg_temp.assert((select public.start_reso_play()->'rounds') = (select body->'rounds' from play), 'same five photos');

-- Read the answers as the table owner, to aim the guesses.
reset role;
insert into ans
  select r.round, p.lng, p.lat
  from public.reso_plays pl, unnest(pl.photo_ids) with ordinality as r(photo_id, round), public.reso_photos p
  where pl.user_id = '00000000-0000-4000-8000-000000000521' and p.id = r.photo_id;
set local role authenticated;

-- A guess on the spot scores 1000; 100 m off scores 513.
insert into res select public.submit_reso_guess(1, (select lng from ans where round = 1), (select lat from ans where round = 1));
select pg_temp.assert((select (body->>'points')::int = 1000 and (body->>'distance_m')::int = 0 from res), 'exact guess: ' || (select body::text from res));
select pg_temp.assert((select body->'answer'->>'title' <> '' and body->'answer' ? 'source_url' from res), 'answer revealed after the guess');
truncate res;
insert into res select public.submit_reso_guess(2, (select lng from ans where round = 2), (select lat + 100 / 111200.0 from ans where round = 2));
select pg_temp.assert((select (body->>'points')::int = 513 and (body->>'distance_m')::int = 100 and (body->>'total')::int = 1513 from res), '100 m guess: ' || (select body::text from res));

-- One guess per round; bad rounds and off-map guesses are refused, and the total is unchanged.
select pg_temp.expect_error($q$select public.submit_reso_guess(1, -73.567, 45.5)$q$, '22023');
select pg_temp.expect_error($q$select public.submit_reso_guess(6, -73.567, 45.5)$q$, '22023');
select pg_temp.expect_error($q$select public.submit_reso_guess(0, -73.567, 45.5)$q$, '22023');
select pg_temp.expect_error($q$select public.submit_reso_guess(3, -73.70, 45.5)$q$, '22023');
select pg_temp.expect_error($q$select public.submit_reso_guess(3, 'NaN', 45.5)$q$, '22023');
select pg_temp.expect_error($q$select public.submit_reso_guess(3, null, 45.5)$q$, '22023');

-- Reloading mid-game returns the guessed rounds with their reveals.
truncate play;
insert into play select public.start_reso_play();
select pg_temp.assert((select (body->>'total')::int = 1513 and jsonb_array_length(body->'guesses') = 2 from play), 'resume: ' || (select body::text from play));
select pg_temp.assert((select body->'guesses'->0->'answer' ? 'lng' and body->'guesses'->0 ? 'guess' from play), 'resume includes reveals');

-- Not on the leaderboard until all five rounds are done.
select pg_temp.assert((public.get_reso_leaderboard(10)->>'players')::int = 0, 'unfinished play not ranked');
truncate res;
insert into res select public.submit_reso_guess(3, -73.567, 45.5);
insert into res select public.submit_reso_guess(4, -73.567, 45.5);
insert into res select public.submit_reso_guess(5, -73.567, 45.5);
do $$
declare lb jsonb := public.get_reso_leaderboard(10);
declare last jsonb := (select body from res where (body->>'done_rounds')::int = 5);
begin
  perform pg_temp.assert(last is not null, 'fifth guess finishes the play');
  perform pg_temp.assert((lb->>'players')::int = 1 and (lb->'me'->>'score')::int = (last->>'total')::int, 'ranked: ' || lb::text);
  perform pg_temp.assert((lb->'top'->0->>'me')::boolean and lb::text not like '%00000000-%', 'my row, no ids');
end $$;

-- With fewer than five active photos a new play can't start.
reset role;
update public.reso_photos set active = false;
set local role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000522', true);
select pg_temp.expect_error($q$select public.start_reso_play()$q$, 'P0001');

reset role;
set local role anon;
select pg_temp.expect_error($q$select public.start_reso_play()$q$, '42501');
select pg_temp.expect_error($q$select public.get_reso_leaderboard(10)$q$, '42501');

rollback;
