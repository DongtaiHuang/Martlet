-- Six-deck shoe and Hi-Lo count for blackjack (ADR 0071), solo (migrations 019, 027) and tables
-- (020, 027). PLAY MONEY ONLY: Martlet points have no cash value.
--
-- Like most casinos, cards now come from a 6-deck shoe (312 cards) that carries over from hand to
-- hand. The cut card sits 1.5 decks from the back: a hand or round never starts with fewer than
-- 78 cards left, so about 75% of the shoe is dealt before a reshuffle. Solo players each have
-- their own shoe (blackjack_shoes); each table has one (bj_table_secrets.deck, as before).
--
-- Count: each hand or round records the Hi-Lo count and cards left at its start (shoe_count,
-- shoe_cards). Every card dealt before that was shown in full, so these leak nothing; the hole
-- card and the shoe stay secret. The browser adds the cards it has shown to get the live count.
-- Card ids stay 0–51 (six copies of each). Safe to re-run.
begin;

-- Shared ------------------------------------------------------------------------------------
-- Hi-Lo: 2–6 count +1, 7–9 count 0, tens and aces count −1. A full shoe counts 0.
create or replace function public.blackjack_hilo(p_cards smallint[]) returns integer
language sql immutable set search_path = '' as $$
  select coalesce(sum(case when c % 13 between 1 and 5 then 1 when c % 13 between 6 and 8 then 0 else -1 end), 0)::integer
  from unnest(p_cards) as c;
$$;

-- A freshly shuffled 6-deck shoe (gen_random_uuid uses a strong random source).
create or replace function public.blackjack_new_shoe() returns smallint[]
language sql volatile set search_path = '' as $$
  select array_agg((c % 52)::smallint order by gen_random_uuid()) from generate_series(0, 6 * 52 - 1) as c;
$$;

-- Solo hands --------------------------------------------------------------------------------
create table if not exists public.blackjack_shoes (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  cards smallint[] not null default '{}',  -- what's left in the shoe between hands
  shuffled_at timestamptz not null default now()
);
alter table public.blackjack_shoes enable row level security;
revoke all on public.blackjack_shoes from public, anon, authenticated;
-- No policies: the shoe stays secret.

-- Count and cards left when the hand was dealt. Older hands came from a fresh single deck.
alter table public.blackjack_hands
  add column if not exists shoe_count integer not null default 0,
  add column if not exists shoe_cards integer not null default 52;

-- Starts a hand from the given cards (the rest of the shoe; SQL tests pass a fixed deck).
create or replace function public.blackjack_start(p_bet integer, p_deck smallint[]) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.market_require_user(); v_balance integer; v_id uuid;
begin
  if p_bet is null or p_bet < 1 or p_bet > 100 then
    raise exception 'bet between 1 and 100 points' using errcode = '22023';
  end if;
  if coalesce(cardinality(p_deck), 0) < 20 then raise exception 'bad deck' using errcode = '22023'; end if;
  if exists (select 1 from public.blackjack_hands where user_id = v_user and status = 'playing') then
    raise exception 'finish your current hand first' using errcode = 'P0001', hint = 'active';
  end if;
  if (select count(*) from public.blackjack_hands where user_id = v_user and created_at > now() - interval '1 day') >= 100 then
    raise exception 'daily hand limit reached' using errcode = 'P0001', hint = 'daily-limit';
  end if;

  perform public.market_wallet();
  select balance into v_balance from public.market_wallets where user_id = v_user for update;
  if p_bet > v_balance then raise exception 'not enough points' using errcode = 'P0001', hint = 'balance'; end if;
  update public.market_wallets set balance = balance - p_bet where user_id = v_user;

  insert into public.blackjack_hands (user_id, bet, deck, player, dealer, shoe_count, shoe_cards)
  values (v_user, p_bet, p_deck[5:], array[p_deck[1], p_deck[3]], array[p_deck[2], p_deck[4]],
          -public.blackjack_hilo(p_deck), cardinality(p_deck))
  returning id into v_id;
  -- Either side has blackjack: the dealer peeks and the hand ends at once.
  if public.blackjack_value(array[p_deck[1], p_deck[3]]) = 21 or public.blackjack_value(array[p_deck[2], p_deck[4]]) = 21 then
    perform public.blackjack_settle(v_id);
  end if;
  return public.blackjack_state(v_id);
end $$;

-- Deal a new hand from your shoe, reshuffling it at the cut card.
create or replace function public.blackjack_deal(p_bet integer) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.market_require_user(); v_cards smallint[];
begin
  insert into public.blackjack_shoes (user_id) values (v_user) on conflict (user_id) do nothing;
  select cards into v_cards from public.blackjack_shoes where user_id = v_user for update;
  if cardinality(v_cards) < 78 then
    v_cards := public.blackjack_new_shoe();
    update public.blackjack_shoes set cards = v_cards, shuffled_at = now() where user_id = v_user;
  end if;
  return public.blackjack_start(p_bet, v_cards);
end $$;

-- 027's settle, plus: the cards left go back into the player's shoe.
create or replace function public.blackjack_settle(p_hand uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare h public.blackjack_hands%rowtype; v_split boolean; v_r1 text; v_r2 text; v_payout integer; v_kept boolean;
begin
  select * into h from public.blackjack_hands where id = p_hand and status = 'playing' for update;
  if not found then return; end if;
  v_split := h.split_cards is not null;
  if (public.blackjack_value(h.player) <= 21 and (v_split or not (cardinality(h.player) = 2 and public.blackjack_value(h.player) = 21)))
     or (v_split and public.blackjack_value(h.split_cards) <= 21) then
    -- Dealer stands on all 17s; a dealer blackjack doesn't draw.
    while public.blackjack_value(h.dealer) < 17 loop
      h.dealer := h.dealer || h.deck[1];
      h.deck := h.deck[2:];
    end loop;
  end if;
  v_r1 := public.blackjack_outcome(h.player, h.dealer, not v_split);
  v_payout := public.blackjack_pay(v_r1, h.bet);
  if v_split then
    v_r2 := public.blackjack_outcome(h.split_cards, h.dealer, false);
    v_payout := v_payout + public.blackjack_pay(v_r2, h.split_bet);
  end if;
  update public.blackjack_shoes set cards = h.deck where user_id = h.user_id;
  v_kept := found;
  update public.blackjack_hands
  set dealer = h.dealer, deck = case when v_kept then '{}' else h.deck end,
      status = 'done', result = v_r1, split_result = v_r2, payout = v_payout, finished_at = now()
  where id = p_hand;
  if v_payout > 0 then
    update public.market_wallets set balance = balance + v_payout where user_id = h.user_id;
  end if;
end $$;

-- 027's state, plus the count and cards left when the hand was dealt.
create or replace function public.blackjack_state(p_hand uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'id', h.id, 'bet', h.bet, 'status', h.status, 'result', h.result, 'payout', h.payout, 'doubled', h.doubled,
    'player', to_jsonb(h.player), 'player_value', public.blackjack_value(h.player),
    'dealer', case when h.status = 'playing' then to_jsonb(h.dealer[1:1]) else to_jsonb(h.dealer) end,
    'dealer_value', public.blackjack_value(case when h.status = 'playing' then h.dealer[1:1] else h.dealer end),
    'split', h.split_cards is not null,
    'split_cards', to_jsonb(h.split_cards), 'split_value', public.blackjack_value(coalesce(h.split_cards, '{}')),
    'split_bet', h.split_bet, 'split_doubled', h.split_doubled, 'split_result', h.split_result,
    'active', h.active, 'total_bet', h.bet + h.split_bet,
    'can_double', h.status = 'playing'
      and cardinality(case when h.active = 2 then h.split_cards else h.player end) = 2
      and not (case when h.active = 2 then h.split_doubled else h.doubled end),
    'can_split', h.status = 'playing' and h.split_cards is null and public.blackjack_is_pair(h.player),
    'balance', (select w.balance from public.market_wallets w where w.user_id = h.user_id),
    'shoe_count', h.shoe_count, 'shoe_cards', h.shoe_cards
  )
  from public.blackjack_hands h where h.id = p_hand;
$$;

-- 027's current, plus your shoe between hands (null before your first hand).
create or replace function public.blackjack_current() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'hand', (select public.blackjack_state(h.id) from public.blackjack_hands h where h.user_id = (select auth.uid()) and h.status = 'playing'),
    'today', (select jsonb_build_object(
        'hands', count(*),
        'net', coalesce(sum(h.payout - h.bet - h.split_bet) filter (where h.status = 'done'), 0)
      ) from public.blackjack_hands h where h.user_id = (select auth.uid()) and h.created_at > now() - interval '1 day'),
    'shoe', (select jsonb_build_object('shoe_count', -public.blackjack_hilo(s.cards), 'shoe_cards', cardinality(s.cards))
      from public.blackjack_shoes s where s.user_id = (select auth.uid()))
  );
$$;

-- Tables ------------------------------------------------------------------------------------
-- Count and cards left at the start of the round (public: every earlier card was shown).
alter table public.bj_tables
  add column if not exists shoe_count integer not null default 0,
  add column if not exists shoe_cards integer not null default 0;

-- Records the count of the table's shoe as it stands. Callers hold the table lock and call it
-- only when every card dealt so far is face up.
create or replace function public.bj_mark_shoe(p_table text) returns void
language sql security definer set search_path = '' as $$
  update public.bj_tables t set shoe_count = -public.blackjack_hilo(s.deck), shoe_cards = cardinality(s.deck)
  from public.bj_table_secrets s where s.table_id = p_table and t.id = p_table;
$$;

-- 020's deal, dealing from the table's shoe (reshuffled at the cut card) instead of a fresh deck.
create or replace function public.bj_deal(p_table text) returns void
language plpgsql security definer set search_path = '' as $$
declare v_deck smallint[]; v_seats smallint[]; k integer; i integer; v_cards smallint[]; v_dealer smallint[];
begin
  select coalesce(test_deck, case when cardinality(deck) >= 78 then deck else public.blackjack_new_shoe() end)
  into v_deck from public.bj_table_secrets where table_id = p_table;
  update public.bj_table_secrets set test_deck = null where table_id = p_table;

  select array_agg(seat order by seat) into v_seats from public.bj_seats where table_id = p_table and status = 'bet';
  k := coalesce(cardinality(v_seats), 0);
  if k = 0 then
    update public.bj_tables set phase = 'open', deadline = null where id = p_table;
    return;
  end if;
  for i in 1..k loop
    v_cards := array[v_deck[i], v_deck[k + 1 + i]];
    update public.bj_seats
    set cards = v_cards, status = case when public.blackjack_value(v_cards) = 21 then 'blackjack' else 'playing' end
    where table_id = p_table and seat = v_seats[i];
  end loop;
  update public.bj_seats set status = 'out' where table_id = p_table and status = 'seated';
  v_dealer := array[v_deck[k + 1], v_deck[2 * k + 2]];
  update public.bj_table_secrets set deck = v_deck[2 * k + 3:], dealer = v_dealer where table_id = p_table;
  update public.bj_tables
  set phase = 'playing', round = round + 1, dealer = v_dealer[1:1], turn_seat = null, deadline = null,
      shoe_count = -public.blackjack_hilo(v_deck), shoe_cards = cardinality(v_deck)
  where id = p_table;
  -- The dealer peeks: a dealer blackjack ends the round at once.
  if public.blackjack_value(v_dealer) = 21 then perform public.bj_dealer_play(p_table);
  else perform public.bj_advance(p_table);
  end if;
end $$;

-- 027's state, plus the count and cards left at the start of the round.
create or replace function public.bj_state(p_table text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'id', t.id, 'name', t.name, 'phase', t.phase, 'round', t.round, 'version', t.version,
    'dealer', to_jsonb(t.dealer), 'dealer_value', public.blackjack_value(t.dealer), 'dealer_hidden', t.phase = 'playing',
    'turn_seat', t.turn_seat, 'deadline', t.deadline, 'now', now(),
    'shoe_count', t.shoe_count, 'shoe_cards', t.shoe_cards,
    'seats', coalesce((
      select jsonb_agg(jsonb_build_object(
        'seat', s.seat, 'name', coalesce(p.display_name, 'Martlet Student'), 'me', s.user_id = (select auth.uid()),
        'bet', s.bet, 'cards', to_jsonb(s.cards), 'value', public.blackjack_value(s.cards), 'status', s.status,
        'result', s.result, 'payout', s.payout, 'doubled', s.doubled,
        'split_cards', to_jsonb(s.split_cards), 'split_value', public.blackjack_value(coalesce(s.split_cards, '{}')),
        'split_bet', s.split_bet, 'split_doubled', s.split_doubled, 'split_result', s.split_result, 'active', s.active
      ) order by s.seat)
      from public.bj_seats s left join public.profiles p on p.id = s.user_id
      where s.table_id = t.id), '[]'::jsonb),
    'my_seat', (select s.seat from public.bj_seats s where s.table_id = t.id and s.user_id = (select auth.uid())),
    'balance', (select w.balance from public.market_wallets w where w.user_id = (select auth.uid()))
  )
  from public.bj_tables t where t.id = p_table;
$$;

-- 027's bet, plus: clearing the last round's cards re-marks the count so it keeps them.
create or replace function public.bj_bet(p_table text, p_bet integer) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.market_require_user(); v_phase text; v_status text; v_balance integer;
begin
  if p_bet is null or p_bet < 1 or p_bet > 100 then raise exception 'bet between 1 and 100 points' using errcode = '22023'; end if;
  perform public.market_wallet();
  perform public.bj_lock(p_table);
  perform public.bj_tick(p_table);
  select status into v_status from public.bj_seats where table_id = p_table and user_id = v_user;
  if not found then raise exception 'take a seat first' using errcode = 'P0001', hint = 'seat'; end if;
  select phase into v_phase from public.bj_tables where id = p_table;
  if v_phase = 'playing' then raise exception 'wait for the next round' using errcode = 'P0001', hint = 'round'; end if;
  if v_status = 'bet' then raise exception 'you already bet this round' using errcode = 'P0001', hint = 'already'; end if;
  if (select count(*) from public.bj_results where user_id = v_user and created_at > now() - interval '1 day') >= 100 then
    raise exception 'daily hand limit reached' using errcode = 'P0001', hint = 'daily-limit';
  end if;
  select balance into v_balance from public.market_wallets where user_id = v_user for update;
  if p_bet > v_balance then raise exception 'not enough points' using errcode = 'P0001', hint = 'balance'; end if;

  if v_phase = 'open' then  -- a new round: clear the last one and open the betting window
    update public.bj_seats
    set bet = 0, cards = '{}', status = 'seated', result = null, payout = 0, doubled = false,
        split_cards = null, split_bet = 0, split_doubled = false, split_result = null, active = 1
    where table_id = p_table;
    update public.bj_tables set phase = 'betting', dealer = '{}', deadline = now() + interval '15 seconds' where id = p_table;
    perform public.bj_mark_shoe(p_table);
  end if;
  update public.market_wallets set balance = balance - p_bet where user_id = v_user;
  update public.bj_seats set bet = p_bet, status = 'bet', last_seen = now() where table_id = p_table and user_id = v_user;
  perform public.bj_tick(p_table);  -- deals at once if everyone seated has bet
  perform public.bj_bump(p_table);
  return public.bj_state(p_table);
end $$;

-- Tables between rounds: record their count now.
select public.bj_mark_shoe(id) from public.bj_tables where phase <> 'playing';

revoke execute on function public.blackjack_hilo(smallint[]), public.blackjack_new_shoe(), public.bj_mark_shoe(text)
  from public, anon, authenticated;

commit;
