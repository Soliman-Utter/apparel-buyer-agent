# Phase 7. Decision conflict register: dashboard decisions 4, 6, 10, 11, 12 (16 Dec 2026)

Read-only. **No decision was changed or applied.** Source: `dashboard_decisions` (re-read 16 Dec) and live outbox rows.

## Summary table
| Decision | Live status | Authorised | Applied | Duplicate effect if reapplied | Conflict with your holds | Proposed correction |
|---|---|---|---|---|---|---|
| 4 | done | Replace row 27 body text. Send date stays 22 Dec. | Yes (body). Row 27 is still `approved`. | None | **Conflicts** with row 27 hold. Marked done with no hold. | Correction proposal (below) |
| 6 | approved | Send only within 60 min; otherwise move to next weekday | No | Would create date moves on overdue rows | **Conflicts** with review_required (no reschedule). | Withdraw |
| 10 | approved | Move Christmas-week follow-ups to 5–6 Jan and 19–20 Jan | Partly, by duplication (rows 121, 114, 122, 132, 173, 200 added; originals rejected by decision 17) | **Yes.** Reapplying creates more copies. Janie copies already duplicate (132, 173, 200). | **Conflicts** with Brax hold (32, 33, 114, 122) and Janie hold (27, 121, 132, 173, 200). | Withdraw; document existing effects |
| 11 | approved | Sender runs only in buyer sending hours | No | None | None directly. Prerequisite for resume. | Prerequisite only |
| 12 | approved | Add New Year line to 11 January cold follow-ups | Partly: Brax 114, 122; Janie 121, 132, 173. Janie 200 removed it. Seven others unverified. | None (text edit) | **Conflicts** with Brax hold and Janie duplicates. Seven unverified rows are blocked. | Keep blocked; verify before any change |

## Decision 4: correction proposal
- **Recorded:** `done`, decided 12 Dec 08:09:07 UTC, "Email text replaced".
- **Conflict:** your instruction was to hold row 27. Decision 4 changed only the body. The row stayed `approved` and was never held.
- **Correction proposal (not applied):** change the decision's status note to "Conflicts with explicit hold: row 27 must remain blocked. Body text changed only; no hold was recorded." Hold row 27 by a separate recorded instruction, or cancel it per the cleanup proposal.

## Decision 6: withdrawal proposal
- Withdraw. Replace with the review_required spec that never reschedules overdue rows.
- No live workflow is changed by this register.

## Decision 10: existing duplicate effects (documented, not reapplied)
- Originals rejected by decision 17: rows 19, 20, 23, 26, 29, 30, 32, 33, 35, 36, 38, 39, 41, 42, 44, 45, 47, 48, 50, 51.
- January copies created: Janie 121, 132, 173, 200; Brax 114, 122 (cancelled).
- Janie 132, 173 and 200 are three step-3 emails to one contact.
- **No reapplication.** Withdraw the decision.

## Decision 11: prerequisite only
- The Sender trigger still reads "Every 30 min". Not changed.
- Needed before any resume. Buyer time zones are not verified, so the window cannot be checked per buyer.

## Decision 12: keep unverified January rows blocked
- Verified present: 114, 122, 121, 132, 173.
- Absent: 200.
- Not verified: JoJo Maman Bébé, Jigsaw, ME+EM, Hush, Deux par Deux, Oui, Betty Barclay, Seasalt, White Stuff.
- All unverified rows stay blocked. Brax and Janie rows stay on hold.
