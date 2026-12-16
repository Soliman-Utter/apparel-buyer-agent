# G. Outbox and Sender safety audit

Date: 16 Dec 2026 · Source: full read of the live Sender workflow (`KG7ZC840xwmmQ0C1`, published, updated 16 Dec 03:19 UTC) and the outbox table (`waD5iDdAgl3YInSQ`). No changes made.

## 1. What the Sender does (verified from the workflow)
1. Every 30 minutes (`0,30 * * * *`).
2. **Due query:** rows with `status=approved`, `send_after` between now minus 60 minutes and now, minus a hard-coded list of about 130 IDs, limit 5, oldest first.
3. **Too-late query:** rows with `status=approved` and `send_after` older than 60 minutes, minus the same ID list. Each is moved to the same local time on the next weekday (weekends only, **no holiday check**).
4. Adds the signature (text and HTML). Sends by SMTP from soliman@, Reply-To soliman@, BCC soliman@.
5. On success marks `sent` with `sent_at`. On error marks `failed` with the error message.

## 2. Control checklist

| Control | Present? | Notes |
|---|---|---|
| Sends only `approved` | Yes | |
| Time window | Yes (60 min) | Window does not check the buyer's local time against 10:00–11:29 |
| Holiday check | **No** | Only the `send_slot.py` helper does this, and it is not called by the live Sender |
| 21 Dec–2 Jan break | **No** | |
| Approval code check | **No** | 60 of 100 approved rows read have no code |
| Content-hash check (edit after approval invalidates) | **No** | |
| Reply and opt-out suppression | **No** | Reply Watcher cancels follow-ups in its own workflow; the Sender does not read that state |
| Contact cap (4 emails) | **No** | |
| Duplicate-send guard | **Partial** | Only the hard-coded ID list |
| Emergency pause | **No** | No pause switch in the live workflow (only in TEST) |
| Lock or idempotency key | **No** | A slow run overlapping the next 30-minute run could resend. Low likelihood |
| Final validation immediately before send | **No** | |
| Failure alerting | Partial | Marks `failed`; no alert |
| Audit log of sends | Partial | Row update only; no separate log |

## 3. Measured on the approved rows read (100 of 146)
- 68 approved rows are on the skip list and will not be sent. Their status still reads `approved`.
- 32 approved rows are sendable. 23 of these have no approval code.
- Sendable send dates (UTC): 17 Dec (6), 5 Jan (9), 6 Jan (4), 8 Jan (2), 19 Jan (4), 20 Jan (7). No sendable step 1–3 row falls in 21 Dec–2 Jan.
- No (email, step) pair has more than one sendable copy in the rows read.
- Rows read cannot confirm the other 46 approved rows.

## 4. Findings

- **S-01 (Critical):** The skip list is the duplicate guard. Any edit to it can cause duplicate sends or silent non-sends.
- **S-02 (High):** Skipped rows remain `approved`. Soliman sees an approved count larger than what will send.
- **S-03 (High):** No holiday check on live sends, and the too-late move ignores holidays (a moved row can land on a public holiday).
- **S-04 (High):** No approval-code, content-hash or suppression checks.
- **S-05 (Medium):** No emergency pause in the live path.
- **S-06 (Medium):** Sender changed 16 Dec 03:19 UTC; change not recorded in the repo.

## 5. Recommended changes (PROPOSED, need approval and n8n change control)
1. Replace the ID list with a `hold_reason` or `retired` status. Re-set skipped rows to a non-approved status through the dashboard decision flow.
2. Add holiday, window, approval-code, suppression and cap checks as Code nodes before send. Test in a TEST copy first.
3. Add a global pause flag read at the start of each run.
4. Add an idempotency key so a row cannot be sent twice.
5. Alert on any send failure and on any row found on the skip list with `approved` status.

Rollback: restore the previous published version through n8n workflow history (`get_workflow_history`, `restore_workflow_version`), or unpublish the workflow.
