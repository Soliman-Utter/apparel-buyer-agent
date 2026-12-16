# Sender paused: overdue rows, what resume does, recovery plan (16 Dec 2026)

Status: Sender workflow KG7ZC840xwmmQ0C1 is PAUSED (active=false, not_published). Not resumed. No row, date or workflow was changed in this step.

## 1. What the Sender does, read from its live definition
Source: `get_workflow_details` (full), read-only. Nodes:
- **Every 30 min** (cron `0,30 * * * *`) starts two branches.
- **Due branch** ("Get approved emails that are due"): status=approved, send_after between now−60 min and now, not on the hard-coded skip list, limit 5. Sends through SMTP, then "Mark as sent" (or "Mark as failed" on error).
- **Too-late branch** ("Get approved emails that are too late"): status=approved, send_after before now−60 min, not on the skip list, **no limit, no approval-code check**.
  - "Next weekday in buyer time" (JavaScript): keeps the UTC time of day, adds days until the buyer-local weekday is Mon to Fri. It uses Saturday and Sunday for every buyer, and has **no holiday or 21 Dec–2 Jan check**.
  - "Move to new time": writes the new `send_after` and a note. **The row stays `approved` and is not on the skip list.**
- **Consequence:** a moved row is sent automatically by the due branch at its new time, with no approval code, no content check and no holiday check.
- **No lock, no claim, no idempotency:** the send is followed by a separate "Mark as sent". If that update fails, the row stays `approved` and can be sent again on a later run within 60 minutes.

## 2. Rows that become overdue while paused
Unskipped approved rows only (the skip list excludes the other 77 from both branches). Computed from the live table (CSV from the 146-row audit).

Simulation of the too-late branch on resume (port of the live JavaScript, weekday rule only):

| Resume (UTC) | Overdue rows | What the branch does |
|---|---|---|
| 17 Dec 12:00 | 11 | all 11 move to Fri 18 Dec (same UTC time) and are then sent automatically |
| 18 Dec 12:00 | 19 | 17 move to Mon 21 Dec, inside the 21 Dec–2 Jan break. 2 move to 18 Dec |
| 21 Dec 12:00 | 22 | 19 move into the break (Mon 21 / Tue 22 Dec) |
| 4 Jan 12:00 | 23 | rows move to 4 to 5 Jan. Row 204 (unknown step "followup") also moves |

The 11 rows overdue even on a 17 Dec noon resume: 183 (greeting, Mayoral, no code), 64 (greeting, code), 217 (no code), 103 (greeting, no code), 236 (no code), 67 (greeting, code), 220, 219, 221, 222 (no code), 22 (code).

Rows with send times after the resume time are not affected by the branch; they wait for the due branch.

## 3. Exactly what happens on resume (current live workflow)
1. Due branch sends any unskipped approved row whose time is within 60 minutes, five at most per run, without checking approval code, content, holiday or suppression.
2. Too-late branch moves every older unskipped approved row to the next weekday with no cap and no review.
3. Moved rows are then sent automatically by the due branch on the next run after their new time.
4. Result: the 13 no-code rows of 17 Dec would be sent one weekday late, and holiday or break rules are not enforced on the move.

## 4. Recovery plan (PROPOSED, nothing executed)
Each step needs your approval.

A. **Before any resume, remove the auto-move.** Either disable the two nodes "Next weekday in buyer time" and "Move to new time" in the workflow, or add a status check so only `approved` rows with a valid code are touched. Effect: overdue rows are never sent and never moved; they stay `approved` until you decide on each one.

B. **Decide each overdue row individually.** For every row in section 2, choose one: keep as approved with a verified code, set to held, or retire. Only you decide; no row changes without your instruction. Rows with no code cannot be sent under the approval rule.

C. **Resolve the conflicting approval claims first.** Rows 210–222, 224–235 and 205–209 claim approval in notes only. Confirm each in writing before it is coded.

D. **Only then resume**, with A in place, and with the new gate (scripts/sender_gate.py, development only) either run as a pre-check or built into the workflow after separate approval.

E. **Keep the global stop.** The gate's emergency pause is a file flag; the live equivalent is pausing the workflow (which is what is in place now).

F. Greetings (rows 183, 103, 64, 67) go only to confirmed active conversations. The table has no conversation field, so these are blocked until that is verified.

## 5. Decisions needed from you
1. Authorise removal (or disabling) of the two too-late nodes before any resume.
2. Per-row decision for the 11 rows overdue on a 17 Dec resume, and for the 19 to 23 rows on later dates (list in section 2).
3. Whether to keep the 13 no-code rows of 17 Dec at all.
4. The DXL rows 223 and 233 remain held (see the separate DXL evidence file).
