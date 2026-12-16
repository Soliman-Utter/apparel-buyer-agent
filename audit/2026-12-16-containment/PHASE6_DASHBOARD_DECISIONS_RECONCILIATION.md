# Phase 6. Dashboard decisions 4, 6, 10, 11, 12: reconciliation (16 Dec 2026)

Read-only. No decision was applied, changed or resubmitted. Source: `dashboard_decisions` (16 Dec read) and live outbox rows.

| Decision | Kind / status | What it authorised | Applied in live records | Still unapplied | Would applying again duplicate? | Conflicts with your holds |
|---|---|---|---|---|---|---|
| 4 | set_body, status **done** (12 Dec 08:09:07Z) | Replace row 27 body text. Send date stays 22 Dec. | **Yes.** Row 27 body equals the new text. | None. Row 27 status is still `approved`; decision 4 never set a status. | No | **Yes.** Row 27 is still `approved` and must be held. The decision was closed as done, which reads as complete. |
| 6 | manual, status **approved** (12 Dec 08:13:21Z) | Send only within 60 min of plan; otherwise move to next weekday 10:00–11:30 buyer time. | **No.** Sender is paused and unchanged. | Entire decision. | Would reintroduce date moves. | Indirectly. It moves overdue approved rows, which is the reschedule behaviour you approved replacing with review_required. |
| 10 | manual, status **approved** (12 Dec 09:49:12Z) | Move Christmas-week follow-ups to early January. Rows 29, 32, 35, 38, 41, 44, 47, 50, 19 and 30, 33, 36, 39, 42, 45, 48, 51. | **Partly, by duplication.** Those rows were rejected by decision 17; January copies were added as new rows (121, 114, 122, 132, 173, 200). The decision still shows approved. | Its own date moves are not applied as written. | **Yes.** Applying it again would create more copies. Janie copies already duplicate (132, 173, 200). | **Yes.** Janie and Brax January copies sit under your holds (row 27 and the Brax follow-up hold). Decision 10 names Brax rows 32 and 33 and Janie row 19. |
| 11 | manual, status **approved** (12 Dec 09:47:58Z) | Sender checks only in buyers' sending hours (about 740 runs a month). | **No.** The Sender trigger still reads "Every 30 min"; the workflow is paused and unpublished. | Entire decision. | No | No direct conflict. It is a prerequisite for any resume; buyer timezones are not verified (BLOCKED). |
| 12 | manual, status **approved** (12 Dec 09:46:52Z) | Add "I hope the new year has started well for you." to 11 January cold follow-ups. | **Partly.** Present in Brax 114 and 122, Janie 121, 132 and 173. Absent in Janie 200 (removed). Not verified in the other seven January rows (JoJo, Jigsaw, ME+EM, Hush, Deux par Deux, Oui, Betty Barclay, Seasalt, White Stuff). | Verification of the rest. | No | **Yes.** It names Brax and Janie January rows. Brax is on hold; Janie 132, 173 and 200 are duplicates and must be cancelled first. |

## Decisions that conflict with your holds
1. **Decision 4 vs row 27 hold.** Closed as done with no hold. Row 27 is still approved. Needs an explicit hold record.
2. **Decision 10 vs Brax hold and Janie duplicates.** Re-applying would create more Brax and Janie copies.
3. **Decision 12 vs Brax hold.** Names Brax January rows.
4. **Decision 6 vs review_required.** Approved but superseded.

## Recommended actions (for your approval; none applied)
- Decision 4: record a hold for row 27 (or cancel it, per the Janie cleanup proposal).
- Decision 6: withdraw. Replace with the review_required spec.
- Decision 10: withdraw. The January copies are already live and duplicated.
- Decision 11: keep as a prerequisite; no action now.
- Decision 12: verify the seven unverified January rows; apply only to rows that are not blocked.
