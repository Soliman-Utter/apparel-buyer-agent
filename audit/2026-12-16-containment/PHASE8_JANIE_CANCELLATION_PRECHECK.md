# Phase 8. Janie and Jack: cancellation pre-check (no cancellation authorised)

Status: **pre-check only. No cancellation is authorised.** Live statuses re-read on 16 Dec 2026.

| Row | Step | Live status | Approve code | send_after (UTC) | Pre-cancel check | Result |
|---|---|---|---|---|---|---|
| 121 | step 2 January copy | approved | **empty** | 2027-01-05 19:03 | status must be `approved`, code empty | Matches. Eligible when authorised. |
| 132 | step 3 January copy | approved | **empty** | 2027-01-18 18:29 | status must be `approved`, code empty | Matches. Eligible when authorised. |
| 173 | step 3 holiday move | approved | **empty** | 2027-01-20 18:29 | status must be `approved`, code empty | Matches. Eligible when authorised. |
| 200 | step 3 wording fix | approved | **empty** | 2027-01-20 18:29 | status must be `approved`, code empty | Matches. Eligible when authorised. |
| 27 | reply to out-of-office | approved | present (oh8t…) | 2026-12-22 18:14 | **hold stays** | Not in cancellation scope. Hold. |

## Rules for any future cancellation
1. Re-read each row immediately before cancelling. Abort the batch if any status or code differs from this table.
2. Cancel only the four rows listed. Row 27 is excluded.
3. Preserve each row's body and notes first (PHASE6_PRESERVED_SENT_RECORDS.md).
4. Set status only. Do not delete the row, edit its text, or change its date.
5. Record the cancellation in the audit log with the time and your approval reference.

## Preservation
- Rows 121, 132, 173 and 200: original text and notes preserved in PHASE6_PRESERVED_SENT_RECORDS.md and the Phase 6 cleanup proposal.
- Row 27: hold stays. Tamika is not independently verified.

## Authorisation
- **Not authorised.** Wait for your separate written approval.
