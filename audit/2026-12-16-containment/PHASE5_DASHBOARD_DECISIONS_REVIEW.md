# Phase 5. Dashboard decisions 6, 10, 11, 12 and decision 4 (16 Dec 2026)

Status: REVIEW ONLY. **No decision was applied and no decision status was changed.** Read from `dashboard_decisions` (read-only).

## Decision 6 (manual, status approved, decided 12 Dec 08:13:21Z)
- **Title:** fix the Sender so late emails never go out at night or on weekends.
- **Proposed action:** send only if within 60 minutes of the planned time; otherwise move to the next weekday, 10:00–11:30 buyer time.
- **Dependencies:** the live Sender workflow. The Sender is paused and unpublished.
- **Live impact if applied:** this is the same reschedule behaviour found unsafe in Phase 2 (overdue approved rows get new dates and then send without a fresh approval). It conflicts with the review_required replacement you approved.
- **Recommendation:** do not apply. Replace with the review_required spec.
- **Status in dashboard:** "Approved – Claude will make this change in its next session". Not done. The result text is a promise, not a change.

## Decision 10 (manual, status approved, decided 12 Dec 09:49:12Z)
- **Title:** move Christmas-week follow-ups to early January.
- **Proposed action:** second emails 21–22 Dec and 29 Dec move to 5–6 Jan; last notes move 14 days later; Janie follow-up moves Tue 29 Dec to Tue 5 Jan. Rows 29, 32, 35, 38, 41, 44, 47, 50, 19 and 30, 33, 36, 39, 42, 45, 48, 51 are named.
- **Dependencies:** decision 17 (old rows rejected), decision 12 (New Year line), the Sender schedule.
- **Live state (mixed):** January copies exist for Brax (114, 122, cancelled), Janie (121, 132, 173, 200, approved). Rows 32, 33 and 19 are rejected under decision 17. The decision is still shown approved, so the record is inconsistent.
- **Live impact if applied again:** creating more copies would duplicate contacts and steps (see Janie 132, 173, 200). **Do not apply further.** Needs a reconciled list first.

## Decision 11 (manual, status approved, decided 12 Dec 09:47:58Z)
- **Title:** Sender runs only in buyers' sending hours (about 740 runs a month instead of 1,460).
- **Proposed action:** change the live Sender schedule.
- **Dependencies:** the Sender workflow (paused). Also the buyer time-zone verification, which is not complete.
- **Live impact:** a schedule change on a paused workflow. Resuming it would change the send window. Not applied.
- **Recommendation:** keep as a prerequisite to any resume. Note that no buyer time zone is verified, so the window cannot yet be checked per recipient.

## Decision 12 (manual, status approved, decided 12 Dec 09:46:52Z)
- **Title:** add "I hope the new year has started well for you." to January cold follow-ups (11 emails).
- **Proposed action:** edit text of listed rows.
- **Dependencies:** decision 10 dates; the holiday rule (greetings only to active conversations; cold follow-ups in 1–20 Jan take the line).
- **Live state:** partly reflected. Brax 114/122 and Janie 121/132/173 contain it. Janie 200 removed the repeated line. Not verified as applied to all 11 rows.
- **Recommendation:** verify row by row before treating as done. Do not apply to any row blocked by this report.

## Decision 4 (kind set_body, target row 27, status done, decided 12 Dec 08:09:07Z)
- **Title/result:** "Email text replaced"; "Send date stays Tue 22 Dec".
- **What it did:** replaced the body text of row 27. It did **not** set the row status. It does not hold or release the row.
- **Why it is marked done:** the text change was applied, so the decision was closed.
- **Conflict:** your instruction was to hold row 27. The dashboard entry does not say to hold it, and the row remains `approved`. The `updatedAt` of row 27 (2026-12-12 08:09:07Z) equals decision 4's decided_at, so the status change and the decision appear to have been written together. **The approval that set the status to approved is not recorded (NOT VERIFIED).**
- **Finding:** decision 4 did not hold row 27. Row 27 is still approved and must be held by a separate recorded instruction.

## Decisions requiring your action
1. Decision 6: approve replacement by the review_required spec (no date changes).
2. Decision 10: confirm it is withdrawn or narrowed, since 6 Jan dates on approved copies duplicate contacts.
3. Decision 11: approve as a prerequisite before any resume.
4. Decision 12: confirm which January rows should carry the line.
5. Decision 4: record a hold for row 27 (not applied here).

Evidence: `dashboard_decisions` rows 4, 6, 10, 11, 12, 17 (read-only); outbox rows 19, 27, 114, 121, 122, 132, 173, 200.
