# Phase 14. Janie and Jack: exact set_status decision (PROPOSED, NOT CREATED, NOT APPLIED)

## Recheck (16 Dec 2026, immediately before this proposal)
| Row | Company | Contact | Status | Approval code | sent_at | send_after (UTC) | updated_at | Result |
|---|---|---|---|---|---|---|---|---|
| 121 | Janie and Jack | Lily Mui | approved | none | null | 2027-01-05T19:03Z | 2026-12-14T12:20Z | pass |
| 132 | Janie and Jack | Lily Mui | approved | none | null | 2027-01-18T18:29Z | 2026-12-14T12:20Z | pass |
| 173 | Janie and Jack | Lily Mui | approved | none | null | 2027-01-20T18:29Z | 2026-12-15T08:11Z | pass |
| 200 | Janie and Jack | Lily Mui | approved | none | null | 2027-01-20T18:29Z | 2026-12-15T09:10Z | pass |
| 27 | Janie and Jack | Lily Mui | approved | present | null | 2026-12-22T18:14Z | 2026-12-12T08:09Z | **excluded; on hold; unchanged** |

Other checks: no new buyer reply since 15 Dec 05:52 UTC (buyer_replies re-read, 5 rows). Sender `active: false`, `not_published`.

## Proposed record (NOT CREATED)
```
title:        Janie and Jack: retire 4 unapproved rows (121, 132, 173, 200)
kind:         set_status
status:       waiting
target_ids:   121,132,173,200
new_status:   rejected
new_body:     (empty)
detail:       These four outbox rows have no approval code and were never approved. They must never send. Row 27 is excluded and stays on hold. Rows 121 and 200 are not on the Sender skip list, so they must be retired before any Sender resume. Checked 16 Dec 2026: no new buyer reply; Sender paused.
answer_note:  (empty)
decided_at:   (empty)
result:       (empty)
```

## Apply route and expected effect (verified in Phase 12 by reading the apply workflow)
- Applied only when Soliman approves on the approvals page. Claude cannot trigger it.
- Updates only the IDs listed, and only where status is not `sent`.
- Precedent: decision 17 rows read `rejected` (20 of 20 verified in Phase 13).
- Row 27 is not listed and is not changed.

## Stop
No decision created. No outbox row changed. **Explicit approval required before creation and before anyone applies it.**
