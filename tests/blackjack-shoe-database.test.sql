-- Six-deck shoe and Hi-Lo count (migration 051). Run only on a disposable database with all
-- migrations applied. Cards: rank = card % 13 (0 = ace, 1–8 = 2–9, 9 = 10, 10–12 = J Q K).
begin;
create function pg_temp.expect_error(command text, expected text) returns void language plpgsql as $$
begin
  execute command;
  raise exception 'Expected SQLSTATE % from: %', expected, command;
exception when others then
  if sqlstate <> expected then raise; end if;
end;
$$;
create function pg_temp.assert(ok boolean, what text) returns void language plpgsql as $$
begin
  if ok is not true then raise exception 'Assertion failed: %', what; end if;
end;
$$;
create function pg_temp.deck(variadic first integer[]) returns smallint[] language sql as $$
  select (select array_agg(c::smallint order by o) from unnest(first) with ordinality as f(c, o))
      || (select array_agg(c::smallint order by c) from generate_series(0, 51) as c where c <> all (first));
$$;
-- Runs as the test owner, so it can read the secret shoes.
create function pg_temp.shoe() returns smallint[] language sql security definer as $$
  select cards from public.blackjack_shoes where user_id = '00000000-0000-4000-8000-000000000511';
$$;
create function pg_temp.table_shoe() returns integer language sql security definer as $$
  select cardinality(deck) from public.bj_table_secrets where table_id = 'leacock';
$$;
create function pg_temp.hilo(c smallint[]) returns integer language sql security definer as $$ select public.blackjack_hilo(c) $$;
create temp table seen (cards smallint[]) on commit drop;
grant all on seen to authenticated;

insert into auth.users (id) values ('00000000-0000-4000-8000-000000000511');
select set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000511', true);

-- Shared rules.
select pg_temp.assert(public.blackjack_hilo(array[0, 1, 5, 6, 8, 9, 12]::smallint[]) = -1, 'A 2 6 7 9 10 K = -1');
select pg_temp.assert(cardinality(public.blackjack_new_shoe()) = 312, '312 cards');
select pg_temp.assert((select bool_and(n = 6) and count(*) = 52 from (
  select count(*) as n from unnest(public.blackjack_new_shoe()) as c group by c) x), 'six of each card');
select pg_temp.assert(public.blackjack_hilo(public.blackjack_new_shoe()) = 0, 'a full shoe counts 0');

-- Players can't read shoes or use the helpers.
set local role authenticated;
select pg_temp.expect_error($q$select * from public.blackjack_shoes$q$, '42501');
select pg_temp.expect_error($q$select public.blackjack_new_shoe()$q$, '42501');
select pg_temp.expect_error($q$select public.bj_mark_shoe('leacock')$q$, '42501');

-- 1. The first hand comes from a fresh shoe.
do $$
declare s jsonb := public.blackjack_deal(10);
begin
  perform pg_temp.assert((s->>'shoe_count')::int = 0 and (s->>'shoe_cards')::int = 312, 'fresh shoe: ' || s::text);
  perform pg_temp.assert(s::text not like '%deck%', 'deck not exposed');
  if s->>'status' = 'playing' then s := public.blackjack_action((s->>'id')::uuid, 'stand'); end if;
  insert into seen values ((select array_agg(c::smallint) from jsonb_array_elements_text((s->'player') || (s->'dealer')) as c));
end $$;

-- 2. Cards left go back into the shoe, and the next hand counts what the first one showed.
reset role;
select pg_temp.assert(cardinality(pg_temp.shoe()) = 312 - (select cardinality(cards) from seen), 'shoe kept the rest');
select pg_temp.assert((select bool_and(deck = '{}') from public.blackjack_hands where user_id = '00000000-0000-4000-8000-000000000511'), 'hand rows drop the shoe');
set local role authenticated;
do $$
declare c jsonb := public.blackjack_current()->'shoe'; s jsonb;
begin
  perform pg_temp.assert((c->>'shoe_cards')::int = 312 - (select cardinality(cards) from seen), 'current shows the shoe: ' || c::text);
  perform pg_temp.assert((c->>'shoe_count')::int = pg_temp.hilo((select cards from seen)), 'count of the cards shown');
  s := public.blackjack_deal(10);
  perform pg_temp.assert((s->>'shoe_cards')::int = (c->>'shoe_cards')::int and (s->>'shoe_count')::int = (c->>'shoe_count')::int, 'same shoe: ' || s::text);
  if s->>'status' = 'playing' then perform public.blackjack_action((s->>'id')::uuid, 'stand'); end if;
end $$;

-- 3. The count during play leaves out the hole card. Shoe: P 10 6, D 5 up, K hole, then a full
-- deck, so the cards before this hand count 0 whatever the hole card is.
reset role;
update public.blackjack_shoes set cards = pg_temp.deck(9, 4, 18, 12) || pg_temp.deck(0) where user_id = '00000000-0000-4000-8000-000000000511';
set local role authenticated;
do $$
declare s jsonb := public.blackjack_deal(10);
begin
  perform pg_temp.assert((s->>'shoe_count')::int = 0 and (s->>'shoe_cards')::int = 104, 'mark from before the deal: ' || s::text);
  perform pg_temp.assert(jsonb_array_length(s->'dealer') = 1, 'hole card hidden');
  perform public.blackjack_action((s->>'id')::uuid, 'stand');
end $$;

-- 4. Below the cut card (78 left), the next deal reshuffles.
reset role;
update public.blackjack_shoes set cards = (pg_temp.deck(0) || pg_temp.deck(0))[1:77] where user_id = '00000000-0000-4000-8000-000000000511';
set local role authenticated;
do $$
declare s jsonb := public.blackjack_deal(10);
begin
  perform pg_temp.assert((s->>'shoe_cards')::int = 312 and (s->>'shoe_count')::int = 0, 'reshuffled: ' || s::text);
  if s->>'status' = 'playing' then perform public.blackjack_action((s->>'id')::uuid, 'stand'); end if;
end $$;

-- Tables: the shoe carries over between rounds.
-- Round 1 from a fixed deck: P 10 9, D 10 up, 7 hole. Stand: dealer 17, player wins.
select pg_temp.assert((public.bj_join('leacock')->>'my_seat')::int = 1, 'seated');
reset role;
update public.bj_table_secrets set test_deck = pg_temp.deck(9, 22, 8, 6) where table_id = 'leacock';
set local role authenticated;
do $$
declare s jsonb := public.bj_bet('leacock', 10);
begin
  perform pg_temp.assert(s->>'phase' = 'playing' and (s->>'shoe_cards')::int = 52 and (s->>'shoe_count')::int = 0, 'round 1 dealt: ' || s::text);
  s := public.bj_act('leacock', 'stand');
  perform pg_temp.assert(s->>'phase' = 'open', 'round 1 over: ' || s::text);
end $$;

-- Round 2: a new bet keeps round 1's count (10 10 9 7 = -2); 48 cards is past the cut, so the
-- deal reshuffles.
do $$
declare s jsonb := public.bj_bet('leacock', 10);
begin
  perform pg_temp.assert((s->>'shoe_cards')::int = 312 and (s->>'shoe_count')::int = 0, 'round 2 from a new shoe: ' || s::text);
  if s->>'phase' = 'playing' and (s->>'turn_seat')::int = 1 then s := public.bj_act('leacock', 'stand'); end if;
  perform pg_temp.assert(s->>'phase' = 'open', 'round 2 over');
end $$;

-- Round 3 deals from what round 2 left.
reset role;
delete from seen;
insert into seen select array[pg_temp.table_shoe()::smallint];
set local role authenticated;
do $$
declare left_after integer := (select cards[cardinality(cards)] from seen); s jsonb := public.bj_bet('leacock', 10);
begin
  perform pg_temp.assert((s->>'shoe_cards')::int = left_after, 'same shoe: ' || s::text || ' left ' || left_after);
end $$;

rollback;
