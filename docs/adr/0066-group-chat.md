# 0066. Group chat

- **Status:** Proposed
- **Date:** 2026-12-01
- **Builds on:** [0063](0063-groups.md) (groups), [0041](0041-blackjack-splits-and-table-chat.md) (table chat), [0051](0051-blocking.md) (blocking)

## Context

Groups (ADR 0063) and their meetups (ADR 0064) need a place to talk between meetups. The issue (#42) asks that only members see group content. Blackjack table chat (ADR 0041) already solved the same problem for a table.

## Decision

- **Same pattern as table chat (migration 048):** `group_chat_messages` (1 to 300 characters) is readable by group members and moderators only. Nobody writes the table directly. `group_chat_send` takes the user from the session, requires membership and allows 10 messages a minute.
- **Reading goes through `group_chat_recent`:** it returns the last 50 visible messages without user ids and leaves out people in a blocked pair with you (ADR 0051). The table's RLS also lets members subscribe through Supabase Realtime. A change only tells the page to fetch again, so blocks still apply. A 30 s poll covers dropped connections.
- **Reports and blocking:** group messages are a new report target, `group_chat`. Two reports from members hide a message until a moderator restores or removes it (a group is bigger than a table, where one report hides). "Report or block" also blocks the author. The moderation queue shows these messages.
- **Retention:** 30 days. Sending a message deletes that group's older ones. Messages go when the group is deleted.
- **Leaving or being removed** ends access at once. Past messages stay in the group under the author's display name.
- **Scope:** the chat sits on the group page for members. Preview mode and signed-out visitors don't see it. There is no push notification for new messages.

## Consequences

- Members can coordinate without sharing phone numbers.
- Chat is plain text only: no images, links aren't made clickable, no editing or deleting your own messages yet.
- Moderators can read every group's chat when reviewing a report (hidden ones included), as with table chat.
