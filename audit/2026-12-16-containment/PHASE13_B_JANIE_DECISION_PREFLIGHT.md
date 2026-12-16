# Phase 13 B. Janie and Jack: preflight and PROPOSED decision (NOT CREATED, NOT APPLIED)

## Preflight (16 Dec 2026)
| Row | Company | Contact | Status | Approval code | sent_at | send_after (UTC) | updated_at | Result |
|---|---|---|---|---|---|---|---|---|
| 121 | Janie and Jack | Lily Mui | approved | none | null | 2027-01-05T19:03Z | 2026-12-14T12:20Z | pass |
| 132 | Janie and Jack | Lily Mui | approved | none | null | 2027-01-18T18:29Z | 2026-12-14T12:20Z | pass |
| 173 | Janie and Jack | Lily Mui | approved | none | null | 2027-01-20T18:29Z | 2026-12-15T08:11Z | pass |
| 200 | Janie and Jack | Lily Mui | approved | none | null | 2027-01-20T18:29Z | 2026-12-15T09:10Z | pass |
| 27 | Janie and Jack | Lily Mui | approved | present | null | 2026-12-22T18:14Z | 2026-12-12T08:09Z | **not in scope; on hold** |

- **Buyer replies:** full table re-read (5 rows, newest 15 Dec 05:52 UTC). No new Janie and Jack reply. The only one is the 10 Dec out-of-office.
- **Sender:** `active: false`, `not_published`, re-read this phase.
- **Row 121 and row 200:** not on the Sender's skip list (Phase 11). Retirement needed before any resume.

## Proposed decision record (NOT CREATED)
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

## Route and expected effect (verified in Phase 12 by reading the apply workflow)
- Applied only when Soliman approves on the approvals page. Claude cannot trigger it.
- Updates only the listed IDs, only where status is not `sent`.
- Precedent: decision 17 rows 19, 20, 23, 26, 29–51 read `rejected` in this phase (20 of 20 verified).
- Row 27 is not listed and is not changed.

## Not done
No decision created. No outbox row changed. **STOP. Explicit approval required before creation and before anyone applies it.**
