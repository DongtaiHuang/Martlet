-- Drift race replays (migration 049). Run on a disposable migrated database. Fixtures roll back.
begin;

insert into auth.users (id) select ('9f100000-0000-4000-8000-00000000000' || n)::uuid from generate_series(1, 3) n;
create temp table ctx (name text primary key, val text);
create temp table paths (name text primary key, path smallint[]);
grant all on ctx, paths to authenticated;
insert into paths values
  ('good', (select array_agg(v order by i, k) from generate_series(0, 899) i,
            lateral (values (1, (i * 2)::smallint), (2, 0::smallint), (3, 0::smallint), (4, (i * 900 / 899)::smallint)) as t(k, v))),
  ('teleport', (select array_agg(v order by i, k) from generate_series(0, 899) i,
            lateral (values (1, (case when i = 400 then 30000 else i * 2 end)::smallint), (2, 0::smallint), (3, 0::smallint), (4, (i * 500 / 899)::smallint)) as t(k, v)));

-- Users 1 and 2 race.
set local role authenticated;
select set_config('request.jwt.claim.sub', '9f100000-0000-4000-8000-000000000001', true);
insert into ctx values ('code', public.create_drift_room('campus')->>'code');
select set_config('request.jwt.claim.sub', '9f100000-0000-4000-8000-000000000002', true);
select public.join_drift_room((select val from ctx where name = 'code'));
select set_config('request.jwt.claim.sub', '9f100000-0000-4000-8000-000000000001', true);
select public.start_drift_room();
reset role;
update public.drift_rooms set starts_at = now() - interval '90 seconds';
set local role authenticated;

-- User 1 finishes; the race isn't over, so nobody can fetch the replay yet.
do $$ begin
  if public.finish_drift_race(9000, (select path from paths where name = 'good')) <> 'saved' then raise exception 'Good run not saved'; end if;
  if public.get_drift_replay() is not null then raise exception 'Replay available mid-race'; end if;
end $$;

-- User 2's run is rejected (finished, no path): the race is over and the replay has one car.
select set_config('request.jwt.claim.sub', '9f100000-0000-4000-8000-000000000002', true);
do $$ declare r jsonb; begin
  if public.finish_drift_race(5000, (select path from paths where name = 'teleport')) <> 'rejected' then raise exception 'Teleport accepted'; end if;
  r := public.get_drift_replay();
  if r is null or r->>'code' <> (select val from ctx where name = 'code') or r->>'track' <> 'campus' then raise exception 'Replay header wrong: %', left(r::text, 200); end if;
  if jsonb_array_length(r->'players') <> 1 then raise exception 'Expected one car: %', left(r::text, 200); end if;
  if (r->'players'->0->>'seat')::int <> 1 or jsonb_array_length(r->'players'->0->'path') <> 3600 then raise exception 'Path wrong'; end if;
end $$;

-- Someone outside the room gets nothing.
select set_config('request.jwt.claim.sub', '9f100000-0000-4000-8000-000000000003', true);
do $$ begin
  if public.get_drift_replay() is not null then raise exception 'Outsider got a replay'; end if;
end $$;

-- A rematch clears last race's paths.
select set_config('request.jwt.claim.sub', '9f100000-0000-4000-8000-000000000001', true);
select public.rematch_drift_room('streets');
reset role;
do $$ begin
  if exists (select 1 from public.drift_room_players where path is not null) then raise exception 'Rematch kept old paths'; end if;
end $$;

rollback;
