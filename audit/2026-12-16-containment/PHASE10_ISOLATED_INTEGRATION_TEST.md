# Phase 10. Isolated integration test: environment and results

Status: **development only, non-production.** It proves the gate logic in an isolated environment. It is not an n8n test and it is not connected to any live system.

## 1. Environment
| Property | Value |
|---|---|
| Location | repository test code only (`tests/test_phase10_isolated_integration.py`) |
| Data | synthetic buyers on reserved `.test` domains (`synthetic-a.test`, `synthetic-b.test`) |
| Storage | temporary directory created per test, deleted afterwards |
| Approvers | the policy allowlist only; synthetic approvals recorded in temporary storage |
| Network | none. The gate imports no networking, mail, HTTP, SSL, subprocess or ctypes module (checked by AST scan) |
| Send function | none. The gate has no function beginning with `send` (checked) |
| n8n, workflows, tables | not touched |
| Production outbox or buyer database | not touched |
| Credentials | none |
| Sending | impossible by construction: the gate returns a plan (a list of ids). It has no mail, LinkedIn or campaign code |

## 2. Environment proofs (3 tests, all pass)
- Gate and send-slot modules import no network or mail library.
- The gate has no send function.
- Synthetic data uses only reserved `.test` domains.

## 3. Integration scenarios (15 tests, all pass)
| Scenario | Test | Result |
|---|---|---|
| Approval required before sending | test_approved_clean_row_sends_only_with_recorded_approval | Pass |
| Hash change invalidates approval | test_hash_change_after_approval_invalidates_it | Pass |
| Unauthorised approver refused | test_unauthorised_approver_is_refused | Pass |
| Missing code blocks | test_missing_code_blocks_even_with_recorded_approval | Pass |
| Replied contact stops cold steps | test_replied_contact_gets_no_cold_follow_up | Pass |
| Duplicate contact and step blocks both | test_duplicate_contact_and_step_blocks_both_rows | Pass |
| Subdomain suppression; lookalike not suppressed | test_suppression_subdomain_and_lookalike | Pass |
| Company limit (2 per rolling 7 days) | test_company_limit_two_per_rolling_seven_days | Pass |
| Overdue routed to review, row unchanged | test_overdue_row_is_routed_to_review_and_not_rescheduled | Pass |
| Unverified timezone blocked | test_unverified_timezone_is_blocked | Pass |
| Failed row to review, never retried | test_failed_row_goes_to_review_and_is_never_auto_retried | Pass |
| Concurrency: 8 threads, one claim wins | test_claim_store_lets_only_one_concurrent_claim_win | Pass |
| Second concurrent run refused | test_second_concurrent_run_cannot_take_the_lock | Pass |
| Emergency pause blocks every row | test_emergency_pause_blocks_every_row | Pass |
| Audit log per decision | test_audit_log_records_every_decision | Pass |

## 4. Suppression matching (8 tests, all pass)
See `PHASE10_KIABI_SUPPRESSION_DESIGN.md` section 5.

## 5. Full suite
- `python3 -I -m unittest discover -s tests` → **137 tests, 1 skipped, OK.**
- Breakdown: Phase 10 integration 18; Phase 10 suppression 8; Phase 9 gate 15; earlier suites 96 (of which 1 skipped).

## 6. What this does not prove
- n8n's own execution, scheduling, retries and locking. These need a separate test copy, which you have authorised in principle but which is not yet built.
- That the live Sender calls this gate. It does not.
- Independent review. The ChatGPT Reviewer is still returning 502, and no review has been performed by it.
- Buyer timezone accuracy. The tests use synthetic `tz_verified: true` rows; real buyer zones remain unverified.

## 7. Development-ready vs production-ready
- **Development-ready:** gate logic, suppression matcher, and these offline tests.
- **Not production-ready:** no n8n integration test, no live tables, no independent review, no verified buyer zones, live Sender still has the unsafe overdue nodes and no approval-code check.
