# Recovery report: overdue rows by possible resume date (16 Dec 2026)

Method: the gate (`scripts/sender_gate.py`, route()) was run on all 146 approved rows at each resume time. No approvals were supplied, history and suppression were treated as unverified (fail closed). This shows what the new design does. It does not change any row.

Rule applied: overdue rows (more than 60 minutes past their planned time) go to REVIEW_REQUIRED. No row was moved. No row was sent (no approvals exist in this context).

| Resume (UTC) | SEND | REVIEW_REQUIRED | BLOCKED |
|---|---|---|---|
| 17 Dec 12:00 | 0 | 21 | 125 |
| 18 Dec 12:00 | 0 | 29 | 117 |
| 21 Dec 12:00 | 0 | 49 | 97 |
| 4 Jan 12:00 | 0 | 50 | 96 |
| 18 Jan 12:00 | 0 | 89 | 57 |

Full REVIEW_REQUIRED ID lists per date are in `recovery_by_date.txt` in this folder.

## What this means for each overdue row
- Under the live Sender today (paused), an overdue row would be MOVED to the next weekday and then SENT at its new time, without review.
- Under the new design, the same row goes to REVIEW_REQUIRED and stays there until Soliman changes its time and records a fresh approval.
- The 11 unskipped rows overdue on a 17 Dec noon resume: 22, 64, 67, 103, 183, 217, 219, 220, 221, 222, 236. Each needs an individual decision: keep with a recorded approval, hold, or retire. The 17 Dec list in recovery_by_date.txt also includes older skip-listed rows, which the Sender never sends.

## Not covered
- The gate treats the 146 rows as they are today. Changes Soliman makes later will re-route the rows.
- Greetings (183, 103, 64, 67) remain BLOCKED for lack of confirmed active conversation even after review.
