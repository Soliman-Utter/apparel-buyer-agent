# Phase 12. Janie and Jack: PROPOSED dashboard decision (NOT CREATED, NOT APPLIED)

## Live re-read (16 Dec 2026, outbox waD5iDdAgl3YInSQ)
| Row | Company | Contact | Status | Approval code | sent_at | send_after (UTC) | Result |
|---|---|---|---|---|---|---|---|
| 121 | Janie and Jack | Lily Mui | approved | none | null | 2027-01-05T19:03Z | matches Phase 11 |
| 132 | Janie and Jack | Lily Mui | approved | none | null | 2027-01-18T18:29Z | matches |
| 173 | Janie and Jack | Lily Mui | approved | none | null | 2027-01-20T18:29Z | matches |
| 200 | Janie and Jack | Lily Mui | approved | none | null | 2027-01-20T18:29Z | matches |
| 27 | Janie and Jack | Lily Mui | approved | present | null | 2026-12-22T18:14Z | **not in scope; on hold** |

Circumstances checked:
- New buyer reply: `buyer_replies` (pH8E8lFHum9QeZpW) read in full (5 rows, newest 15 Dec). **No new Janie and Jack reply.** The only one is the 10 Dec out-of-office, which predates all four rows.
- Sender: `active: false`, `not_published` (re-read this phase).
- Row 121 and row 200 are **not** on the Sender's skip list (see Phase 11). Retirement is needed before any resume.

## Supported apply route (verified by reading the apply workflow YwwH9yqXJdy6HlBE)
- The apply workflow is triggered only by a POST from the approvals page with `decision_id` and `verdict`.
- `Plan change` only acts on a decision whose status is `waiting`.
- For `kind = set_status` with `new_status = rejected`, it creates one update per ID in `target_ids`.
- `Set outbox status` updates the row where `id = <that ID>` **and `status != sent`**. Sent rows are protected.
- Only the IDs listed in `target_ids` are touched. Row 27 is not listed.
- **Precedent:** decision 17 (same route) reported "Applied to 20 row(s)" and those rows are now rejected.
- Claude cannot call that webhook. Only Soliman's approval triggers it.

## Proposed decision record (NOT CREATED)
```
title:        Janie and Jack: retire 4 unapproved rows (121, 132, 173, 200)
kind:         set_status
status:       waiting
target_ids:   121,132,173,200
new_status:   rejected
new_body:     (empty)
detail:       These four outbox rows have no approval code and were never approved. They must never send. Row 27 is excluded and stays on hold (Tamika not verified). Rows 121 and 200 are not on the Sender skip list, so they must be retired before any Sender resume. Checked 16 Dec 2026: no new buyer reply; Sender paused.
answer_note: (empty)
decided_at:  (empty)
result:      (empty)
```

## Expected effect when Soliman approves
- Rows 121, 132, 173 and 200: status `approved` → `rejected`. Nothing else changes (no date, no body, no code).
- Row 27: unchanged.
- No email is sent. The Sender stays paused.

## Not done
No decision row was created. No outbox row was changed. Stop here until you approve the exact record above.
