# 0071. Blackjack: six-deck shoe and a Hi-Lo count toggle

- **Status:** Proposed
- **Date:** 2026-12-07

## Context

Blackjack dealt a fresh 52-card deck for every hand (ADRs 0034, 0035). Casinos deal from a multi-deck shoe that carries over between hands, and students asked for that, plus a way to practise Hi-Lo card counting. Counting means nothing if the deck is reshuffled every hand.

## Decision

- **Six-deck shoe** (312 cards, the most common casino shoe). Solo players each have one (`blackjack_shoes`); each table has one (`bj_table_secrets.deck`); practice keeps one in the browser. The cut card is 1.5 decks from the back: no hand or round starts with fewer than 78 cards, so about 75% is dealt before a reshuffle. Card ids stay 0–51, six of each. Migration 051.
- **The count is computed, not trusted to the client.** Each hand or round stores the Hi-Lo count and cards left when it was dealt (`shoe_count`, `shoe_cards`). Every earlier card was shown in full, so these reveal nothing. The browser adds the cards it has put face up, so the count never includes the hole card before it flips, or the dealer's draws before they're animated.
- **Toggle:** "Show card count" on the solo, practice and multiplayer tables, off by default, remembered on the device. It shows the running count, the true count (running ÷ decks left, at least half a deck) and decks left.
- Counting is allowed everywhere. Points are play money, so a player who counts well and spreads bets 1–100 can beat the house; we accept that as a learning aid.

## Consequences

- Hand rows no longer keep the leftover deck once settled; the shoe table does.
- Tables reshuffle less often, and a player who sits down mid-shoe sees the count of rounds they missed (like watching from behind a table).
- Changing the deck count or penetration means changing `blackjack_new_shoe`, the 78 in migration 051 and `SHOE_DECKS`/`CUT_CARDS` in `lib/blackjack-engine.ts` together.
