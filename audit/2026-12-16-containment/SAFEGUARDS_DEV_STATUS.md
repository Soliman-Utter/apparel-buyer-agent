# Sender safeguards: development status (16 Dec 2026)

Scope: offline development only. Not wired to n8n. Not deployed. The live Sender stays paused.

## Files
- `scripts/sender_gate.py`: pure gate. evaluate(row, ctx, now) returns block reasons; plan_run() decides a batch; overdue_rows() lists overdue rows for review; ClaimStore for idempotency; run_lock() for concurrency; pause_active() for an emergency pause flag; write_audit() JSONL log.
- `tests/test_sender_gate.py`: 31 tests (24 scenarios plus 7 extra). Covers the 24 scenarios from the brief (scenario 21, paid-credit approval, is not applicable to the Sender and is skipped) and extra cases (overdue, run limit, fail-closed history, greeting rule, content hash, audit log).
- `tests/test_send_slot.py`: 19 tests from session 1 (holiday and window helper).

## Test results (offline, `python3 -I -m unittest discover -s tests`)
- 50 tests run, 49 passed, 1 skipped (scenario 21, not applicable). 0 failed.
- Unit tests only. No integration test against n8n. No live test.

## Live data check (read-only)
- Gate applied to all 146 live approved rows with no approvals supplied and history not reconciled: **0 rows allowed**.
- Main reasons: no approval record (143), no country or time zone in table (143), contact history not reconciled (146), approval code missing or invalid (104), on skip list (77), duplicate contact+step with a sendable twin (67), greeting without confirmed conversation (11), overdue (3), unknown step "followup" (2).

## Control status
| Control | Status |
|---|---|
| Approval code format (32 letters and digits) | PROPOSED: implemented and tested offline |
| Approver identity | PROPOSED: needs a verified approval store. None exists in the table. Fails closed. |
| Content hash and invalidation on change | PROPOSED: implemented and tested. No hash column exists; the store must hold it. |
| Normalised email and contact+step duplicates | PROPOSED: implemented and tested |
| Company and contact limits | PROPOSED: limits are my proposed values (3 per company in 7 days, 4 per contact); need your confirmation |
| Follow-up spacing (7 days) | PROPOSED: implemented and tested |
| Holiday and time-zone checks | PARTIALLY VERIFIED: uses the existing helper. Unknown country and unsupported year fail closed. Time-zone data in this container is wrong for America/Vancouver (reports MST in January). Table has no country or time-zone column. |
| Opt-out and suppression | PROPOSED: check implemented. The live suppression list is empty (do-not-contact.csv) and no suppression table exists. NOT VERIFIED on live data. |
| Emergency pause | PARTIALLY VERIFIED: gate flag and the live workflow pause both work; the live workflow pause is verified in this session |
| Concurrency lock | VERIFIED offline (fcntl lock test). NOT verified on n8n. |
| Idempotency | VERIFIED offline (claim test). NOT verified on n8n. Live Sender has no claim step. |
| Audit log | PROPOSED: JSONL writer tested. No live log exists. |
| Max 5 per run | VERIFIED offline (limit test) |
| Overdue rows never auto-moved | VERIFIED offline (gate reports OVERDUE, never reschedules) |

## Not done
- Not connected to the live Sender. Wiring needs your approval, and a test on a copy of the workflow first.
- Suppression list: no live source to read.
- Approval store: no verified approver record exists; the gate fails closed until one exists.
- Holiday list for countries outside the existing table: fails closed.
- Integration test against n8n: not run.
