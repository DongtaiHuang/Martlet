-- Martlet Drift race replays (ADR 0067): the checked path of each finished driver is kept with
-- the result, and the room's members can fetch every path once the race is over. Paths live and
-- die with the room (rooms are deleted after 3 hours, ADR 0053). Run after 037. Safe to re-run.
begin;

alter table public.drift_room_players add column if not exists path smallint[];

-- A new race (start or rematch) resets finished_at; the old paths go with it.
create or replace function public.drift_room_players_clear_path() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.finished_at is null then new.path := null; end if;
  return new;
end $$;
drop trigger if exists drift_room_players_clear_path on public.drift_room_players;
create trigger drift_room_players_clear_path before update on public.drift_room_players
  for each row execute function public.drift_room_players_clear_path();

-- Same checks as 037; the accepted path is now kept for the replay.
create or replace function public.finish_drift_race(p_score integer, p_path smallint[]) returns text
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user(); v_room public.drift_rooms%rowtype; v_player public.drift_room_players%rowtype;
begin
  select * into v_player from public.drift_room_players where user_id = v_user;
  select * into v_room from public.drift_rooms where code = v_player.code;
  if v_player.code is null or v_room.status <> 'racing' or v_player.finished_at is not null then return 'rejected'; end if;
  if now() < v_room.starts_at + interval '85 seconds' then return 'rejected'; end if;
  if now() > v_room.starts_at + interval '5 minutes' then return 'late'; end if;
  if p_score is null or p_score < 0 or p_score > 207000 or p_path is null
     or cardinality(p_path) not between 40 and 4000 or cardinality(p_path) % 4 <> 0
     or not public.drift_path_plausible(p_path)
     or abs(p_path[cardinality(p_path)] * 10 - p_score) > 10 then
    update public.drift_room_players set finished_at = now() where user_id = v_user; -- finished, no score
    return 'rejected';
  end if;
  update public.drift_room_players set score = p_score, path = p_path, finished_at = now() where user_id = v_user;
  return 'saved';
end $$;

/**
 * Every finished driver's checked path, for members of a room whose race is over; null otherwise
 * (no peeking at opponents mid-race, nothing for outsiders). Drivers without a counted run are left out.
 */
create or replace function public.get_drift_replay() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user(); v_code text; v_state jsonb;
begin
  select code into v_code from public.drift_room_players where user_id = v_user;
  if v_code is null then return null; end if;
  v_state := public.drift_room_state(v_code, v_user);
  if v_state is null or v_state->>'status' <> 'done' then return null; end if;
  return jsonb_build_object(
    'code', v_code, 'track', v_state->>'track',
    'players', coalesce((
      select jsonb_agg(jsonb_build_object(
        'seat', p.seat, 'name', coalesce(pr.display_name, 'Martlet Student'), 'score', p.score, 'path', to_jsonb(p.path)
      ) order by p.seat)
      from public.drift_room_players p left join public.profiles pr on pr.id = p.user_id
      where p.code = v_code and p.path is not null), '[]'::jsonb));
end $$;

revoke execute on function public.finish_drift_race(integer, smallint[]), public.get_drift_replay() from public, anon;
grant execute on function public.finish_drift_race(integer, smallint[]), public.get_drift_replay() to authenticated;

commit;
