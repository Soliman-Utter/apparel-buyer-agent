# Phase 8. Dashboard decisions 6 and 10: withdrawal and correction proposals

Status: **PROPOSALS ONLY.** No live decision record or workflow is altered.

## Decision 6 (manual, approved, 12 Dec 2026 08:13:21 UTC)
- **Current text:** "Fix the Sender so late emails never go out at night or on weekends" (move overdue approved rows to next weekday).
- **Conflict:** this is the reschedule behaviour that was found unsafe. It conflicts with the review_required replacement.
- **Proposed correction (for your approval):** change the decision's status note to "WITHDRAWN - superseded by review_required spec. Overdue rows must not be moved or sent without fresh recorded approval."
- **Live effect of applying the correction:** none on outbox rows. It records the withdrawal only.
- **Workflow:** no live workflow change is proposed here.

## Decision 10 (manual, approved, 12 Dec 2026 09:49:12 UTC)
- **Current text:** move Christmas-week follow-ups to early January.
- **Existing duplicate effects (documented, not reapplied):**
  - Originals rejected by decision 17: rows 19, 20, 23, 26, 29, 30, 32, 33, 35, 36, 38, 39, 41, 42, 44, 45, 47, 48, 50, 51.
  - January copies added: Janie 121, 132, 173, 200; Brax 114, 122 (cancelled).
  - Janie 132, 173, 200 are three step-3 emails to one contact.
- **Proposed correction (for your approval):** change the note to "WITHDRAWN - not reapplied. Existing January copies are under review (see Janie cancellation pre-check and the Brax hold)."
- **Live effect of applying the correction:** none on outbox rows.

## Decision 11
- Remains a prerequisite only. Not implementation approval.

## Decision 12
- All nine unverified January rows stay blocked: JoJo Maman Bébé, Jigsaw, ME+EM, Hush, Deux par Deux, Oui, Betty Barclay, Seasalt, White Stuff.

## Authorisation
- None of the above is applied. Wait for your written approval.
