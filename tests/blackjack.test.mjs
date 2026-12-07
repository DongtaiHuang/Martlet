import assert from "node:assert/strict";
import test from "node:test";
import {
  CUT_CARDS, cardInfo, handValue, hiLo, isBlackjack, isSoft, liveCount, markShoe, nextShoe, payoutFor, practiceAction, practiceDeal,
  practiceView, SHOE_CARDS, shuffledDeck, shuffledShoe,
} from "../lib/blackjack-engine.ts";

// A deck that starts with the given cards; the rest follow in order. Same helper as the SQL test.
const deck = (...first) => [...first, ...Array.from({ length: 52 }, (_, i) => i).filter((c) => !first.includes(c))];

test("card names", () => {
  assert.deepEqual(cardInfo(0), { rank: "A", suit: "♠", red: false, name: "Ace of spades" });
  assert.equal(cardInfo(25).name, "King of hearts");
  assert.equal(cardInfo(35).rank, "10");
  assert.equal(cardInfo(51).name, "King of clubs");
});

test("hand values match the SQL function", () => {
  assert.equal(handValue([0, 12]), 21);
  assert.equal(handValue([0, 0]), 12);
  assert.equal(handValue([0, 0, 12]), 12);
  assert.equal(handValue([0, 5, 9]), 17);
  assert.equal(handValue([9, 10, 11]), 30);
  assert.equal(isSoft([0, 5]), true);
  assert.equal(isSoft([0, 5, 9]), false);
  assert.equal(isBlackjack([0, 12]), true);
  assert.equal(isBlackjack([4, 5, 9]), false);
});

test("payouts", () => {
  assert.equal(payoutFor("blackjack", 15), 37);
  assert.equal(payoutFor("win", 10), 20);
  assert.equal(payoutFor("push", 10), 10);
  assert.equal(payoutFor("lose", 10), 0);
  assert.equal(payoutFor("bust", 10), 0);
});

test("practice hands follow the same rules as the SQL test", () => {
  let h = practiceDeal(10, deck(9, 22, 8, 6));
  assert.equal(practiceView(h, "x", 0).dealer.length, 1, "hole card hidden");
  assert.equal(practiceAction(h, "stand").result, "win");
  assert.equal(practiceDeal(15, deck(0, 9, 12, 5)).result, "blackjack");
  assert.equal(practiceDeal(10, deck(9, 0, 22, 12)).result, "lose");
  assert.equal(practiceDeal(10, deck(0, 13, 12, 25)).result, "push");
  assert.equal(practiceAction(practiceDeal(10, deck(9, 22, 5, 6, 35)), "hit").result, "bust");
  h = practiceAction(practiceDeal(20, deck(4, 22, 5, 3, 9, 1)), "double");
  assert.deepEqual([h.result, h.bet, handValue(h.player), handValue(h.dealer), h.dealer.length], ["win", 40, 21, 17, 4]);
  assert.equal(practiceAction(practiceDeal(10, deck(9, 22, 7, 20)), "stand").result, "push");
});

test("shuffles use every card once", () => {
  const d = shuffledDeck();
  assert.equal(d.length, 52);
  assert.equal(new Set(d).size, 52);
});

test("splitting pairs follows the same rules as the SQL split test", () => {
  // 8 8 vs 10 7: split, double hand 1 into 21, stand on 18. Both win.
  let h = practiceDeal(10, deck(7, 9, 20, 6, 2, 22, 12));
  assert.equal(practiceView(h, "x", 0).can_split, true);
  h = practiceAction(h, "split");
  let v = practiceView(h, "x", 0);
  assert.deepEqual([v.split, v.active, v.player_value, v.split_value, v.can_split, v.can_double], [true, 1, 11, 18, false, true]);
  assert.equal(practiceAction(h, "split"), h, "split only once");
  h = practiceAction(h, "double");
  assert.deepEqual([h.active, h.bet, handValue(h.player), h.result], [2, 20, 21, null]);
  h = practiceAction(h, "stand");
  v = practiceView(h, "x", 0);
  assert.deepEqual([v.result, v.split_result, v.payout, v.total_bet], ["win", "win", 60, 30]);

  // Split aces: one card each, then settle. A K after a split is a plain win.
  h = practiceAction(practiceDeal(10, deck(0, 9, 13, 6, 12, 4)), "split");
  assert.deepEqual([h.result, h.splitResult, practiceView(h, "x", 0).payout], ["win", "lose", 20]);

  // Hand 1 busts; hand 2 still plays and the dealer draws for it.
  h = practiceAction(practiceAction(practiceDeal(10, deck(7, 9, 20, 5, 4, 22, 12, 25)), "split"), "hit");
  assert.equal(h.active, 2);
  h = practiceAction(h, "stand");
  assert.deepEqual([h.result, h.splitResult, h.dealer.length], ["bust", "win", 3]);

  // K Q is not a pair.
  h = practiceDeal(10, deck(12, 9, 11, 6));
  assert.equal(practiceView(h, "x", 0).can_split, false);
  assert.equal(practiceAction(h, "split"), h);
});

test("a shoe holds six of each card", () => {
  const shoe = shuffledShoe();
  assert.equal(shoe.length, SHOE_CARDS);
  assert.equal(SHOE_CARDS, 312);
  const counts = new Map();
  for (const c of shoe) counts.set(c, (counts.get(c) ?? 0) + 1);
  assert.equal(counts.size, 52);
  assert.ok([...counts.values()].every((n) => n === 6));
});

test("Hi-Lo values match the SQL function", () => {
  // A 2 3 4 5 6 7 8 9 10 J Q K
  assert.deepEqual(Array.from({ length: 13 }, (_, r) => hiLo(r)), [-1, 1, 1, 1, 1, 1, 0, 0, 0, -1, -1, -1, -1]);
  assert.equal(hiLo(13 + 4), 1); // six of hearts
  assert.equal(shuffledShoe().reduce((t, c) => t + hiLo(c), 0), 0); // a full shoe counts 0
});

test("practice hands carry the shoe over and reshuffle at the cut card", () => {
  const shoe = shuffledShoe();
  const first = practiceAction(practiceDeal(10, shoe), "stand");
  assert.deepEqual(markShoe(shoe), { shoe_count: 0, shoe_cards: 312 });
  const rest = nextShoe(first.deck);
  assert.equal(rest, first.deck); // same shoe, not a new one
  const second = practiceDeal(10, rest);
  // The second hand starts from the count of every card the first one showed.
  const seen = [...first.player, ...first.dealer];
  assert.deepEqual(second.mark, { shoe_count: seen.reduce((t, c) => t + hiLo(c), 0), shoe_cards: 312 - seen.length });
  assert.equal(nextShoe(shoe.slice(0, CUT_CARDS - 1)).length, 312);
  assert.equal(nextShoe(shoe.slice(0, CUT_CARDS)).length, CUT_CARDS);
  assert.equal(nextShoe(null).length, 312);
});

test("the live count leaves out cards not yet shown", () => {
  // 10 6 to the player, dealer 5 up and K in the hole: the count shows +1, not 0.
  const h = practiceDeal(10, deck(9, 4, 18, 12));
  const view = practiceView(h, "x", 0);
  const c = liveCount(view, [...view.player, ...view.dealer]);
  assert.equal(c.running, 1);
  assert.equal(c.cardsLeft, 52 - 3);
  assert.equal(liveCount(null, []).cardsLeft, 312);
  assert.equal(liveCount({ shoe_count: 6, shoe_cards: 156 }, []).trueCount, 2);
  assert.equal(liveCount({ shoe_count: 3, shoe_cards: 10 }, []).trueCount, 6); // floor of half a deck
});
