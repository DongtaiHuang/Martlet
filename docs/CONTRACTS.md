# Shared contracts (freeze before branching)

Use `types/meetup.ts` and `lib/locations.ts` from this starter.

## Core service functions — Developer 3 (`lib/meetups.ts`)

```typescript
listMeetups(): Promise<MeetupSummary[]>
getMeetup(id: string): Promise<MeetupSummary | null>
createMeetup(input: CreateMeetupInput): Promise<Meetup>
cancelMeetup(id: string): Promise<void>
```

The starter's `listMeetups` and `getMeetup` initially return mock data. Developer 3 replaces their internals (not their signatures).

Implemented (see `docs/SUPABASE_SETUP.md`): the functions are **server-only**. Additional exports, no signature changes:
`getMeetupDataMode(): "live" | "mock"`, error classes `AuthRequiredError`, `MeetupValidationError` (`fieldErrors`), `MeetupNotFoundError`, `MockModeError`.
Client-safe validation lives in `lib/meetup-validation.ts` (`validateCreateMeetupInput`, `MEETUP_CATEGORIES`).

## Social service functions — Developer 4 (`lib/social.ts`)

```typescript
peck(meetupId: string): Promise<void>
unpeck(meetupId: string): Promise<void>
flap(meetupId: string): Promise<void>
unflap(meetupId: string): Promise<void>
```

Use the authenticated Supabase user ID internally; **never accept a `userId` argument from the browser**.

## Achievements (ADR 0019)

Server (`lib/achievements.ts`; the user always comes from the session):

```typescript
listMyAchievements(): Promise<EarnedMap | null>   // null = no account (signed out or mock mode)
recordAchievement(id: AchievementId): Promise<"new" | "already" | "guest">
```

Server action `earnAchievement(id: unknown): Promise<EarnResult>` (`app/achievements/actions.ts`). In the browser, call `earn(id)` from `components/achievements/earn.ts`, or mark an element with `data-achievement="<id>"` to earn it on hover/focus. Ids and copy live in `lib/achievement-catalog.ts`.

## Trend service functions — `lib/trends.ts` (issue #43, ADR 0017)

```typescript
listTrends(type?: TrendType, limit?: number): Promise<TrendEntry[]>
createTrend(input: CreateTrendInput): Promise<void>
setTrendLike(id: string, liked: boolean): Promise<void>
purgeMyDeadTrendImages(): Promise<number>                // background Storage clean-up (ADR 0043)
```

Server-only. Types in `types/trend.ts`; client-safe validation in `lib/trend-validation.ts` (`validateCreateTrendInput`, `TREND_TYPES`).

- Data interpretation: one like per user per entry (composite primary key); rank = like count descending, then newest first. `likedByMe`/`createdByMe` are computed for the current user only.
- Coffee and study entries may reference an approved `CAMPUS_LOCATIONS` id; recipes and songs are address-free. Links must be empty or start with `https://`.
- Errors: `TrendError`; `AuthRequiredError` and `MockModeError` are reused from `lib/meetups.ts`. Mutations run through the RPCs in `supabase/migrations/010_trends.sql`.
- Images (ADR 0043): `createTrend` fetches album art (Spotify songs) or an `og:image` (allowlisted recipe sites) once, through the SSRF-guarded `lib/trend-image-fetch.ts`, and stores it in the private `trend-images` bucket. `TrendEntry.imageUrl` is a short-lived signed URL or `null`. Reports use `reportContent("trend_image", entryId, …)`.

## Prediction markets — `lib/markets.ts` (issue #139, ADR 0033)

```typescript
listMarkets(view: "open" | "settled"): Promise<Market[] | null>
getMarket(id: string): Promise<MarketPage | null>        // market, history, position, balance, moderator
getBalance(): Promise<number | null>
getMarketLeaderboard(limit?: number): Promise<Leaderboard | null>
listMyProposals(): Promise<Market[]>
listPendingMarkets(): Promise<Market[]>                   // moderators; RLS returns nothing to others
proposeMarket(input: { question: string; details: string; closesAt: string }): Promise<string>
tradeMarket(id: string, side: Side, action: "buy" | "sell", amount: number): Promise<TradeResult>
reviewMarket(id: string, approve: boolean): Promise<void>
resolveMarket(id: string, outcome: "yes" | "no" | "cancelled"): Promise<number>
```

Server-only. `null` means signed out or migration 018 not applied; preview mode returns `lib/mock-markets.ts`. Writes throw `MarketError` with a message safe to show. Pricing math for previews is in `lib/market-math.ts` (client-safe); the database (`trade_market`) is the source of truth. Points are play money only.

## Blackjack — `lib/blackjack.ts` (ADR 0034)

```typescript
getBlackjackTable(): Promise<BlackjackTable | null>       // hand in play, today's record, balance
dealHand(bet: number): Promise<HandState>
playHand(id: string, action: "hit" | "stand" | "double" | "split"): Promise<HandState>
```

Splits (ADR 0041, migration 027): `HandState.player` is hand 1 and `split_cards` hand 2; `active` is the hand in play and `payout` covers both. Table seats carry the same `split_*` fields.

Table chat — `lib/blackjack-tables.ts` (ADR 0041, migration 028):

```typescript
getTableChat(): Promise<TableChat | null>   // the table you're seated at, or null
sendTableChat(body: string): Promise<void>  // 1–200 characters, 10 a minute
```

Reports reuse `reportContent("table_chat", …)` from `lib/board.ts`.

Server-only; the database deals and pays (migration 019) and never returns the deck or the hole card while a hand is in play. `null` means the practice table (signed out, preview mode or migration missing). Rules, card names and the practice engine are in `lib/blackjack-engine.ts` (client-safe). Errors: `BlackjackError`.

## Meetup photo albums — `lib/meetup-photos.ts` (issue #117, ADR 0039)

```typescript
getMeetupAlbum(meetup: { id: string; host_id: string }): Promise<Album | null>   // null: not the host or going
addMeetupPhoto(meetupId: string, image: Uint8Array): Promise<void>               // JPEG, resized in the browser
removeMeetupPhoto(photoId: string): Promise<void>                                // uploader, host or moderator
purgeMyDeadMeetupPhotos(): Promise<number>                                       // background Storage clean-up
```

Server-only. Album rules (7 days, 20 photos per person) are in `lib/meetup-album.ts` (client-safe); the database (migration 025) enforces them. Reports reuse `reportContent("photo", id, …)` from `lib/board.ts`. Errors: `AlbumError`.

## Marketplace — `lib/marketplace.ts` (issue #48, ADR 0040)

```typescript
listListings(filter?: { category?; kind?; q?; mine? }): Promise<Listing[] | null>   // null: signed out
getListing(id: string): Promise<{ listing: Listing; threads: Thread[] } | null>   // threads: your own, or all for the seller
createListing(input: NewListing): Promise<string>                                 // photos: JPEGs resized in the browser
setListingStatus(id: string, status: "active" | "reserved" | "sold"): Promise<void>
renewListing(id: string): Promise<void>                                            // only with 7 days or less left
removeListing(id: string): Promise<void>
sendListingMessage(id: string, buyerId: string | null, body: string): Promise<void> // buyer: null; seller: the buyer's id
purgeMyDeadListingPhotos(): Promise<number>
```

Server-only. Catalog, banned items and price helpers are in `lib/marketplace-catalog.ts` (client-safe); preview mode returns `lib/mock-listings.ts`. Reports reuse `reportContent("listing" | "listing_message", …)` from `lib/board.ts`. Errors: `MarketplaceError`. No payments.

## Creator directory — `lib/creators.ts` (ADR 0042)

```typescript
listCreators(filter?: { discipline?; q?; open? }): Promise<Creator[] | null>          // null: signed out
getCreator(userId: string): Promise<Creator | null>                                   // with every work
getMyCreator(): Promise<Creator | null>
saveCreatorProfile(input: CreatorProfileInput): Promise<void>                         // create or update your own
deleteMyCreatorProfile(): Promise<void>                                               // deletes works and requests too
addCreatorWork(input: { title; caption; link; image }): Promise<string>               // image: JPEG resized in the browser
deleteCreatorWork(id: string): Promise<void>
setCreatorPhoto(image: Uint8Array): Promise<void>                                    // square JPEG cropped in the browser (ADR 0045)
removeCreatorPhoto(): Promise<void>
setCreatorCover(workId: string | null): Promise<void>                               // directory card image; null: oldest (ADR 0069)
sendCreatorRequest(input: NewCreatorRequest): Promise<string>                          // opens a private thread
listMyRequests(): Promise<{ received: CreatorRequest[]; sent: CreatorRequest[] } | null>
getCreatorRequest(id: string): Promise<{ request; messages } | null>
sendCreatorMessage(requestId: string, body: string): Promise<void>
setCreatorRequestStatus(requestId: string, status: "accepted" | "declined" | "closed"): Promise<void>
purgeMyDeadCreatorWorkFiles(): Promise<number>
```

Server-only. Kinds of work, limits and link helpers are in `lib/creator-catalog.ts` (client-safe); preview mode returns `lib/mock-creators.ts`. Reports reuse `reportContent("creator" | "creator_message", …)` from `lib/board.ts` (a creator report's id is the student's id). Errors: `CreatorError`. No payments.

## Groups — `lib/groups.ts` (issue #42, ADR 0063)

```typescript
listGroupsForYou(courseCodes: string[], limit?: number): Promise<Group[]>             // open groups for your courses that you haven't joined (ADR 0065)
listGroups(): Promise<{ open: Group[]; mine: Group[] }>                              // mine includes invite-only groups
getGroup(id: string): Promise<GroupPage | null>                                      // members and code only for members
createGroup(fields: GroupFields): Promise<string>
updateGroup(id: string, fields: GroupFields): Promise<void>                          // owner or admin
joinGroup(id: string): Promise<void>                                                 // open groups
joinGroupByCode(code: string): Promise<string>                                       // returns the group id
leaveGroup(id: string): Promise<"left" | "deleted">                                  // the owner hands over; the last one out deletes
deleteGroup(id: string): Promise<void>                                               // owner
resetGroupCode(id: string): Promise<string>                                          // owner or admin
removeGroupMember(id: string, userId: string): Promise<void>
setGroupAdmin(id: string, userId: string, admin: boolean): Promise<void>             // owner
```

`lib/group-chat.ts` (ADR 0066): `getGroupChat(groupId): Promise<GroupChatMessage[] | null>` (null unless you are a member) and `sendGroupChat(groupId, body): Promise<void>`; both go through `group_chat_recent` and `group_chat_send`. Messages are 1 to 300 characters, kept 30 days, and the report target is `group_chat`.

`lib/meetups.ts` also has `listGroupMeetups(groupId): Promise<MeetupSummary[]>` (upcoming and ongoing; RLS hides members-only ones from non-members). `CreateMeetupInput` takes optional `group_id` and `visibility` (`"everyone"` default, or `"members"`, which needs a group); `MeetupSummary.group` is `{ id, name } | null` (ADR 0064).

Server-only. Client-safe validation is in `lib/group-validation.ts` (`validateGroupFields`, `normalizeGroupCode`); preview mode returns a few open groups. Errors: `GroupError` with a message safe to show. The acting user always comes from the session; `userId` arguments name the member being removed or promoted, and the database checks the caller's role.

## Weather and feed layout

- `lib/weather.ts` (issue #138, ADR 0032): `getCampusWeather(): Promise<Forecast | null>` fetches Open-Meteo for the fixed campus coordinates, cached 15 minutes; `null` when unreachable. Pure helpers: `parseForecast`, `forecastAt`, `upcomingHours`, `weatherTip`, `describeWeather`.
- `lib/dashboard.ts` (issue #46, ADR 0031): `parseLayout(cookie)` / `serializeLayout(layout)` for the `martlet.dashboard` cookie, plus `moveWidget`, `toggleWidget`, `visibleWidgets`. A new feed widget is an entry in `WIDGETS` and a slot in `app/meetups/page.tsx`.

## Data interpretation

- Meetups store one to three unique categories in selection order. Other stands alone. The legacy `category` is the first value and controls the card accent and map marker. Study can be anywhere in the list for course selection and filtering.
- A meetup's host is automatically participating without a `meetup_pecks` row.
- `attendee_count = 1 + pecks count`.
- `has_pecked` true only when the *current user* has a peck row.
- `has_flapped` true only when the *current user* has a flap row.
- `status='cancelled'` hides meetup from the upcoming feed, but can still render a cancelled detail page.
- Cancelled/past meetups cannot receive new pecks or flaps.
- Time is stored in UTC `timestamptz`; display in user's local timezone.
- The creation form submits an approved campus ID or a custom meeting spot. The server resolves campus IDs to canonical coordinates. Custom locations store 3–160 characters of trimmed text and null coordinates. Existing public venue rows retain their verified coordinates. Consumers must check both coordinates before rendering a marker.
- `auth.users` handles auth; `profiles` contains public-facing display names.

## UX component API

```typescript
type MeetupCardProps = {
  meetup: MeetupSummary;
  viewerId?: string | null; // signed-in user (live mode); null = read-only counts
}
```

Cards render Developer 4's `PeckButton`/`FlapButton` (which call `lib/social.ts`) when `viewerId` is set; Peck is disabled for the host. Developer 2's detail page can reuse the same reaction components.

## Validation
- title 3–80 characters, description max 500
- category one of `coffee | study | food | sports | gaming | other`
- starts_at in the future; recommend within next 7 days for hackathon
- max one Peck / one Flap per user and meetup (database primary keys)
- non-host may join/leave; host can cancel; host counted as participant automatically
- no exact live geolocation or private addresses

## End-to-end acceptance tests
- Two users: A creates, B sees feed and map; B pecks/flaps; A sees counts.
- B cannot cancel A's meetup via UI **or direct database API**.
- Unauthorized user cannot create, like, join, or cancel.
- Duplicate peck/flap does not increase count.
- Past/cancelled meetups cannot be joined.
- Future timestamp and approved location validation prevents bad data.
- Mobile screen 375px wide usable without horizontal scroll.
