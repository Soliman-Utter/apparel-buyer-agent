# 6. Updated regression test report (16 Dec 2026)

Command (repository root): `python3 -I -m unittest discover -s tests -v`

| Module | Tests | Result |
|---|---|---|
| test_send_slot (holiday and window helper, session 1) | 19 | OK |
| test_sender_gate (24 brief scenarios and extras) | 31 | OK, 1 skipped (scenario 21: paid-credit approval not applicable to the Sender) |
| test_sender_controls (this phase) | 39 | OK |
| **Total** | **89** | **OK, 1 skipped, 0 failed** |

## 6.1 Coverage by the requested areas
| Requested test | Where | Status |
|---|---|---|
| Overdue rows | test_sender_controls.Overdue (4 tests) | PASS (offline) |
| Approval invalidation | ApprovalSecurity (invalidated_when_body_changes, survives_restart, reapproval) | PASS (offline) |
| Duplicate prevention | DuplicatesAndSuppression (collision, step, company key) | PASS (offline) |
| Suppression | DuplicatesAndSuppression (email, domain, company, not verified, across steps) | PASS (offline) |
| Unauthorised approver | ApprovalSecurity (allowlist, forged line, malformed code) | PASS (offline) |
| Concurrent sending | ConcurrencyRetriesPause (lock, shared claims, parallel claims) | PASS (offline). Parallel test: 5 threads, one claim |
| Sender retries | failed_send_is_never_auto_retried, already_sent_row_is_not_resent | PASS (offline) |
| Emergency pause | emergency_pause_blocks_every_row, pause_flag_file | PASS (offline) |
| Time zone and holiday | TimeZoneHoliday (DST, regional holiday, year-end break, missing zone, unsupported year) | PASS (offline) |
| Buyer-task permission boundaries | BuyerTaskPermissionBoundaries (7 tests on the target spec) | PASS against the TARGET spec only |

## 6.2 What these tests do NOT prove
- No test reads or changes a live task, workflow or outbox row.
- Buyer-task tests check the target spec file, not the live tool lists. Live effective permissions are NOT VERIFIED.
- Concurrency tests run in one machine and one process group. n8n's own execution model is not tested.
- The gate is not connected to n8n. No integration test exists.
- Holiday data covers only the countries in send_slot.py. Unknown countries fail closed.
- Time-zone data in this container reports America/Vancouver incorrectly (MST in January). Vancouver results are NOT VERIFIED.

## 6.3 Defects found and fixed during this phase
- ClaimStore read the file once at creation, so two instances could both claim the same row. Fixed: claim now takes a file lock and re-reads the file.
- Company-limit check matched only by domain. Fixed: matches by domain or company key.
- Test expectations corrected for the new spacing (5 days), wording, and the DST check. The DST test used 11:20 Berlin time, which is inside the window; corrected to 11:45.
