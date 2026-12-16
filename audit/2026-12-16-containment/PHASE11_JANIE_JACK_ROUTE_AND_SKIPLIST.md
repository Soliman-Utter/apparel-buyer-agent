# Phase 11. Janie and Jack rows 121, 132, 173, 200: retirement route and Sender skip-list gap (read-only)

Live read 16 Dec 2026 (outbox waD5iDdAgl3YInSQ), row IDs 27, 121, 132, 173, 200:

| Row | status | approve_batch | send_after (UTC) | sent_at | Protected by Sender skip list? |
|---|---|---|---|---|---|
| 27 | approved | present (32 chars) | 2026-12-22T18:14Z | null | yes (on list) |
| 121 | approved | empty | 2027-01-05T19:03Z | null | **NO** |
| 132 | approved | empty | 2027-01-18T18:29Z | null | yes |
| 173 | approved | empty | 2027-01-20T18:29Z | null | yes |
| 200 | approved | empty | 2027-01-20T18:29Z | null | **NO** |

## Skip-list gap (important)
The Sender's "Get approved emails that are due" node excludes ids including 27, 132, 173, but NOT 121 or 200. The "too late" node has the same gap. Rows 121 and 200 would be picked up by the Sender on resume and sent, with no approval code check. They are safe only while the Sender stays paused. Retire them before any resume.

## Is `rejected` appropriate for retiring these four?
Yes, in principle:
- They have no approval code and were never approved by you, so they should never send.
- The Sender only sends rows with status `approved` (confirmed in the node filter). A `rejected` row cannot send, even if the skip list is removed.
- `rejected` is the documented retirement status (CLAUDE.md; decision 17 precedent).
- Caveat: the value means "rejected", not "cancelled". The note on each row should say it was retired for lacking an approval code, a duplicate, and a Janie and Jack collision.

## Supported route to update an existing row
- The n8n data-table tools cannot update or delete an existing row.
- The only supported route is a dashboard decision of kind `set_status`, new_status `rejected`, target_ids `121,132,173,200`. It is applied by the existing workflow "Utter Sourcing – Apply dashboard decision" once Soliman approves it. Decision 17 used the same route successfully.
- Adding that decision is itself a write to `dashboard_decisions`, so it needs your approval first. It does not require changing any production workflow.
- If the apply workflow's behaviour on a row with no code is not verified here, that is a stated assumption. It has been used for 20 rows before.

## Result
- Rows 121, 132, 173, 200: **unchanged** in this phase.
- Row 27: **unchanged** and on hold. Its body was changed by decision 4 (see the dashboard report). Its approval code is present. Tamika is not verified.
