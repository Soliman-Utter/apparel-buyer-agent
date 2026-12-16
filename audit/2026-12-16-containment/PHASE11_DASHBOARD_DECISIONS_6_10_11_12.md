# Phase 11. Dashboard decisions 6, 10, 11, 12: live state and withdrawal options (read-only, 16 Dec 2026)

Source: `dashboard_decisions` (data table XHYWfO5qdxhQ22ot), read in full, 19 rows. Nothing changed.

## Documented status vocabulary (observed in live data)
- Decision `status`: `waiting`, `approved`, `done`, `sent_back`, `test`.
- Decision `kind`: `set_status` (applied automatically by the apply workflow), `set_body` (automatic), `manual` (Claude acts in a run), `test`.
- Outbox `status` values seen live: `draft`, `approved`, `sent`, `replied`, `rejected`, `failed`, `cancelled_buyer_replied`, `waiting`.
- CLAUDE.md: set_status accepts `new_status` of `rejected` or `draft` only.
- `withdrawn`, `cancelled`, `cancelled_manual_review` do not appear anywhere in the live vocabulary.

## Current records
| id | Title | kind | status | Live effect now | Note |
|---|---|---|---|---|---|
| 6 | Fix the Sender so late emails never go out at night or on weekends | manual | **approved** | Not applied. Claude's next run is told to change the Sender's too-late branch to move dates to the next weekday. This is the date-moving behaviour you rejected. | Still pending in run instructions |
| 10 | Move Christmas-week follow-ups to early January | manual | **approved** | Not applied as a date move. Its effect was realised by decision 17 and January copies, see below. | Still pending in run instructions |
| 11 | Sender: run only in buyers' sending hours on weekdays | manual | **approved** | Not applied. Would change the Sender's trigger schedule. Sender is paused, so no effect now. | Prerequisite only, per your decision |
| 12 | Open January follow-ups with a short New Year wish | manual | **approved** | Not applied as a bulk edit. January copies already carry the New Year line (see rows 19/20 notes). | Your decision: keep unverified January rows blocked |
| 4 | Janie and Jack: Lily's reply wording | set_body | **done** ("Email text replaced") | **Applied.** Row 27's body was replaced on 12 Dec 08:09 UTC. | Conflicts with your hold on row 27 |
| 17 | Retire the 20 old Christmas week rows | set_status (rejected) | **done** ("Applied to 20 row(s)") | Applied. Rows 29, 32, 41, 50, 35, 38, 44, 47, 19, 33, 42, 30, 48, 45, 36, 51, 39, 23, 26, 20 are rejected. | Precedent that set_status rejected works |

Rows 6 and 10 both sit in the approved-manual queue. CLAUDE.md requires each run to read approved items and "do them now". So decisions 6, 10, 11 and 12 can be acted on in a future run, even though the Sender is paused. This is a live hazard.

## Evidence the documented rejected route works
- Decision 17 (`set_status`, `rejected`) reports "Applied to 20 row(s)" and its rows now show `rejected` in the outbox.
- Decision 13 and 14 also report "Applied". Decision 3 and 5 show "Sent back for correction" (the decision was not applied because of a wrong ID).

## Withdrawal options (none applied)
1. **Soliman sends decisions 6 and 10 back on the dashboard (recommended).** Each is changed to `sent_back` through the UI, which is the documented Approve / Send back action. Unrelated decisions are not touched. Whether the UI accepts "send back" on an already-approved manual item is NOT VERIFIED. Soliman can check.
2. **Add a new decision withdrawing 6, 10, 11 and 12 (kind manual, status waiting).** This is a new row and needs approval. It does not change the existing rows, so the four stay `approved` until someone changes them. A run could still act on them. Not recommended as the only step.
3. **Edit the daily-run prompt to ignore decisions 6, 10, 11 and 12.** This is a task change and needs approval. It is the strongest protection.

No option can change decision 6 or 10 with the available tools. No tool updates an existing decision row.

## Unrelated decisions
Options 1 and 3 do not touch decisions 4, 11, 12, 16 or 17. Option 2 adds a row only.

## Decision 4 conflict
Decision 4 is marked `done` and changed row 27 after your Phase 3 instruction to hold row 27. The correction is to mark decision 4 as conflicting with your hold, to record that it changed row 27's body, and to keep row 27 blocked. No correction has been applied, since that needs a new decision or your approval.

## Decision 10 duplicate effect
Decision 10 was realised as 20 January copies in the outbox (rows 19–20 notes, rows 23, 26, 30, 33, 36, 39, 42, 45, 48, 51 and others). Re-applying it would create more duplicates. Do not re-apply.
