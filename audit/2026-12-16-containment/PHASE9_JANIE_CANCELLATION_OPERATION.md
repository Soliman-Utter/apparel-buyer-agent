# Phase 9. Janie and Jack cancellations: pre-checks and exact operation (NOT executed)

Status: **all pre-checks pass on the live data read on 16 Dec 2026. Nothing has been cancelled.** Per your strict-boundary rule, the exact action waits for your separate confirmation.

## 1. Pre-check results (live)
| Check | Row 121 | Row 132 | Row 173 | Row 200 | Row 27 |
|---|---|---|---|---|---|
| Exact row ID | 121 ✓ | 132 ✓ | 173 ✓ | 200 ✓ | excluded |
| Company | Janie and Jack ✓ | ✓ | ✓ | ✓ | — |
| Contact (same address) | lily_mui at janieandjack.com ✓ | ✓ | ✓ | ✓ | — |
| Status remains approved | approved ✓ | approved ✓ | approved ✓ | approved ✓ | approved (hold) |
| No approval code | empty ✓ | empty ✓ | empty ✓ | empty ✓ | code present (not in scope) |
| No send timestamp | sent_at null ✓ | null ✓ | null ✓ | null ✓ | — |
| No subsequent reply | none ✓ | none ✓ | none ✓ | none ✓ | — |
| Sender still paused | active false, not_published ✓ | | | | |

- **Subsequent reply check:** the only Janie and Jack reply on record is the out-of-office reply of 10 Dec 2026 19:29:13 UTC. It predates all four rows, so no reply follows any of them.
- **Stop rule:** if any value above differs at the moment of action, stop. Do not cancel any other row.

## 2. Exact operation (for your confirmation)
```
For each row in [121, 132, 173, 200], in this order:
  1. Re-read the row. Confirm id, company, to_email, status = approved,
     approve_batch empty, sent_at null, no reply on file.
     If any check differs: STOP, report, do not cancel any row.
  2. Preserve the row (full record, including body_text and note) as a snapshot.
  3. Set status = cancelled_manual_review (proposed status value; no other field changes).
  4. Re-read the row. Confirm status = cancelled_manual_review and every other field is unchanged.
Do NOT touch row 27. Do NOT change send_after, body_text, note or approve_batch.
```

## 3. Expected effect
- Four rows leave the approved set. None sends. The gate would block them regardless.
- Row 27 remains approved and on hold.
- No date, text or other buyer row changes.

## 4. Status value
- `cancelled_manual_review` is a **proposed** status name. It is not used anywhere in the live outbox. Confirm the name, or give another, before the write.

## Not done
- No cancellation performed. Waiting for your separate confirmation of this exact operation.
