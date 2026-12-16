# Phase 7. Exact-row cleanup proposal (16 Dec 2026)

Status: **PROPOSAL ONLY.** No live row, status, date or decision was changed. Live statuses were re-read on 16 Dec 2026. Originals are preserved in PHASE6_PRESERVED_SENT_RECORDS.md.

Column key: "Live" is the status read on 16 Dec. "Code" is the approve code (present or empty).

## A. Janie and Jack (requested cancellations; each needs your separate approval)
| Row | Step | Live | Code | send_after (UTC) | Reason | Evidence | Proposed action |
|---|---|---|---|---|---|---|---|
| 27 | reply-out_of_office | approved | present | 2026-12-22 18:14 | Tamika not verified. The out-of-office reply directs follow-ups to Tamika. Decision 4 changed the body only; it did not hold the row. | outbox 27; buyer_replies row 1; decision 4 (done) | Keep blocked now. Propose cancellation. |
| 121 | step 2 January copy | approved | **empty** | 2027-01-05 19:03 | Duplicate January copy of rejected row 19. No approval code. | outbox 121; decision 17 (row 19 rejected) | Propose cancellation. |
| 132 | step 3 January copy | approved | **empty** | 2027-01-18 18:29 | Step-3 duplicate of rows 173 and 200 (same contact, same step). No approval code. | outbox 132, 173, 200 | Propose cancellation. |
| 173 | step 3 "holiday move" | approved | **empty** | 2027-01-20 18:29 | Replaces 132 per its note; same contact and step as 200. No approval code. | outbox 173 note | Propose cancellation. |
| 200 | step 3 "wording fix" | approved | **empty** | 2027-01-20 18:29 | Replaces 173 per its note; duplicate of 173 and 132. No approval code. | outbox 200 note | Propose cancellation. |

Preserve: all five rows, body text and notes, unchanged. Cancellation would set a status only.

## B. Kiabi (no cancellation proposed; preserve)
| Row | Step | Live | Code | sent_at (UTC) | Reason | Proposed action |
|---|---|---|---|---|---|---|
| 11 | Email 1 | replied | empty | 2026-11-30 04:30:01 | Sent; buyer replied. Approval recorded only as a note. | No change. Preserve. |
| 70 | Email 2 | replied | empty | 2026-12-15 05:00:04 | Sent without code. Note cites decision 6 (wrong). | No change. Preserve. Incident INC-002. |
| 169 | reply-not-interested | sent | empty | 2026-12-15 07:30:01 | Sent after decline, with prohibited claims. | No change. Preserve. Incident INC-001. Correction is a draft for your review only. |

## C. Brax (no cancellation proposed; preserve)
| Row | Step | Live | Code | Date | Reason | Proposed action |
|---|---|---|---|---|---|---|
| 31 | Email 1 | replied | present | sent 2026-12-14 10:00:02 | Sent; buyer replied. | No change. |
| 32, 33 | steps 2, 3 | rejected | present | not sent | Rejected by decision 17. | No change. Keep rejected. |
| 114, 122 | January copies | cancelled_buyer_replied | empty | not sent | Cancelled after reply. | No change. Keep cancelled. |
| 134 | reply-why-asking | sent | empty | sent 2026-12-14 18:00:01 | Sent without code; scope and sample claims. | No change. Preserve. Incident INC-003. Draft correction for your review only. |

## D. The 10 duplicate-contact rows (keep blocked; no cancellation proposed)
Rows 64, 66, 100, 101, 102, 103, 158, 159, 182, 210. Excel shows dated contact for each. Keep blocked. Individual review is needed before any action.

## E. The 77 unreconciled rows (keep blocked; individual recommendations)
- Full individual list: `PHASE7_77_ROW_INDIVIDUAL_RECOMMENDATIONS.csv`.
- **58 recommended for cancellation** (individually listed; not bulk-cancelled).
- **19 first-contact rows** kept blocked pending dated first-contact evidence.
- Two greeting rows for Quelton (67, 160) have no record in any source. Classified EVIDENCE REQUESTED - UNAVAILABLE and recommended for cancellation.

## F. 146-row summary
Per-row control state: `PHASE7_146_ROW_CONTROL.csv`. Summary: `PHASE7_146_CONTROL_SUMMARY.md`.

## Not included
- No cancellation of any row is applied. Each needs your separate, written approval.
