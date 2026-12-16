# Audit folder 2026-12-16-containment

Created after the first audit (`audit/2026-12-16/`). That folder is left unchanged.

## What is in this folder
- `APPROVED_146_REPORT.md`: row-level result for all 146 approved rows. Built from the live table, read in two pages (100 + 46). Counts, ID lists, window and holiday findings.
- `APPROVED_ROWS_146_MASKED.csv`: the same rows, emails masked.
- `DXL_HELD_ROWS_223_233_EVIDENCE.md`: evidence for the two DXL held rows. Both stay held.
- `CONTAINMENT_PROPOSAL_NOT_EXECUTED.md`: proposed live changes. None executed.

## Correction on the first attempt
An earlier version of the 146-row table in this session had 46 rows filled in from memory. Those values (emails, steps, send times) were invented and were discarded. Everything here is re-read from the live table.

## Top findings (verified in the live table)
1. 19 unskipped approved rows are due 16 to 18 Dec. 13 have no approval code. The Sender sends them automatically. See CONTAINMENT_PROPOSAL_NOT_EXECUTED.md section A.
2. Zero of 146 rows can be classed VERIFIED SAFE: no approver identity, content hash or approval record exists in the table.
3. Year-end break breached: rows 207, 208, 209 are sendable and send 21 Dec.
4. 77 of 146 rows are hidden by a hard-coded skip list. A same-email, same-step twin exists for most of them.
5. The table has no country or time-zone column. Window checks use assumed zones (NOT VERIFIED).

## Not done in this pass (stated plainly)
- Sender safeguards in code (status-based holds, approval-code and approver checks, content hash, suppression, global pause, concurrency lock, idempotency): NOT implemented here. The offline test file from session 1 covers only the window and holiday helper.
- Central suppression design and opt-out wording: NOT written in this pass.
- Reconciled rulebook with DECISION REQUIRED items: NOT written in this pass.
- Claude Code deny and ask rules and hook proposals with bypass tests: NOT written in this pass.
- Live configuration re-verification of the two scheduled tasks and the Sender: NOT done in this pass (based on session-1 readings).

## Phase 2 (development only, 16 Dec 2026, second pass)
Deliverables (in this folder):
1. `1_SENDER_RECOVERY_AND_OVERDUE_PROTECTION_SPEC.md`
2. `2_BUYER_TASK_PERMISSION_REDUCTION_PLAN.md`
3. `3_CENTRAL_APPROVAL_AND_SUPPRESSION_DESIGN.md`
4. `4_DUPLICATE_AND_CONTACT_HISTORY_CONTROL_SPEC.md`
5. `5_HISTORICAL_LIMIT_SIMULATION_REPORT.md`
6. `6_REGRESSION_TEST_REPORT.md`
7. `7_PRODUCTION_CHANGE_AND_ROLLBACK_PLAN.md`
- `RECOVERY_REPORT_BY_RESUME_DATE.md` and `recovery_by_date.txt`

Code and config (repository root):
- `scripts/sender_gate.py`: routing (SEND, WAIT, REVIEW_REQUIRED, BLOCKED), ApprovalStore, Suppression, company and duplicate keys, locked ClaimStore.
- `config/sender_policy.json`: central approver allowlist, limits (PROPOSED), suppression status.
- `config/buyer_task_permissions.json`: TARGET permission spec for both buyer tasks (not applied to any live task).
- `tests/test_sender_controls.py`: 39 offline tests.

Status: the Sender stays paused. No live workflow, outbox row, date, task, connector, credential or approval was changed in this phase. Nothing was sent, no credits were spent, nothing was merged or deployed.

## Phase 3 (16 Dec 2026, development and offline only)
- A_CONTACT_HISTORY_RECONCILIATION_146.md / .csv: contact-history reconciliation for the 146 approved rows (ids and company names only).
- G_TIMEZONE_VALIDATION.md: IANA timezone check, Vancouver and Winnipeg verified.
- H_LIMIT_IMPACT_146.md: company-by-company limit impact.
- C_SUPPRESSION_REVIEW.md: suppression sources reviewed; suppression not complete.
- B_APPROVAL_AND_SUPPRESSION_SCHEMAS.md: proposed schemas, no live tables created.
- D_E_BUYER_TASK_PERMISSIONS_AND_PLAN.md: buyer task configuration read; implementation plan.
- IMPLEMENTATION_READINESS_REPORT_16DEC.md: final readiness report. Not production ready.

## Phase 5 (16 Dec 2026, read-only and preparation)
- PHASE5_KIABI_SUPPRESSION_AND_INVESTIGATION.md
- PHASE5_BRAX_JANIE_RECONCILIATION.md
- PHASE5_COMPANY_MAPPING_REVIEW.md
- PHASE5_DASHBOARD_DECISIONS_REVIEW.md
- PHASE5_LEAD_DB_COVERAGE.md
- PHASE5_PRODUCTION_READINESS_MATRIX.md

## Phase 6 (16 Dec 2026, records and proposals only)
- PHASE6_REPORT.md (main report)
- PHASE6_INCIDENT_RECORDS.md
- PHASE6_PRESERVED_SENT_RECORDS.md
- PHASE6_KIABI_SUPPRESSION.md
- PHASE6_BRAX_RECONCILIATION_AND_RESPONSE_DRAFT.md
- PHASE6_JANIE_JACK_CLEANUP_PROPOSAL.md
- PHASE6_COMPANY_MAPPING_DECISION_SHEETS.md
- PHASE6_DASHBOARD_DECISIONS_RECONCILIATION.md
- PHASE6_77_ROW_EVIDENCE_REQUEST.csv

## Phase 7 (16 Dec 2026, read-only and offline)
- PHASE7_REPORT.md (main report)
- PHASE7_EXACT_ROW_CLEANUP_PROPOSAL.md
- PHASE7_BUYER_RELATIONSHIP_INCIDENT_REGISTER.md
- PHASE7_DECISION_CONFLICT_REGISTER.md
- PHASE7_146_CONTROL_SUMMARY.md
- PHASE7_146_ROW_CONTROL.csv
- PHASE7_PRODUCTION_READINESS_CHECKLIST.md
- PHASE7_KIABI_SUPPRESSION_PROPOSAL.md
- PHASE7_CORRECTION_DRAFTS_FOR_REVIEW.md
- PHASE7_77_ROW_INDIVIDUAL_RECOMMENDATIONS.csv
- PHASE7_COMPANY_MERGES_DEFERRED.md

## Phase 8 (16 Dec 2026, read-only and offline)
- PHASE8_REPORT.md (main report)
- PHASE8_KIABI_SUPPRESSION_FINAL_RECORD.md
- PHASE8_INCIDENT_PRESERVATION_CHECK.md
- PHASE8_JANIE_CANCELLATION_PRECHECK.md
- PHASE8_DASHBOARD_WITHDRAWAL_PROPOSALS.md
- PHASE8_77_ROW_STATUS.md
- PHASE8_PRODUCTION_CONTROL_PREPARATION.md
- PHASE8_READINESS_REGISTER_35.csv

## Phase 9 (16 Dec 2026, approved limited actions; live writes awaiting confirmation)
- PHASE9_REPORT.md (main report)
- PHASE9_KIABI_LIVE_WRITE_FOR_APPROVAL.md
- PHASE9_JANIE_CANCELLATION_OPERATION.md
- PHASE9_DASHBOARD_RECORDS_6_10.md
- PHASE9_GATE_DEVELOPMENT_REPORT.md

## Phase 10 (16 Dec 2026)
- PHASE10_REPORT.md (main report)
- PHASE10_JANIE_CANCELLATION_RESULT.md (not executed; stop conditions)
- PHASE10_KIABI_SUPPRESSION_DESIGN.md (design and tests; not written)
- PHASE10_ISOLATED_INTEGRATION_TEST.md
- PHASE10_DASHBOARD_WITHDRAWAL_RECORDS.md

## Phase 11 (16 Dec 2026)
- PHASE11_REPORT.md (main report)
- PHASE11_JANIE_JACK_ROUTE_AND_SKIPLIST.md (route, skip-list gap)
- PHASE11_DASHBOARD_DECISIONS_6_10_11_12.md (live state, withdrawal options)
- PHASE11_N8N_TEST_COPY_PLAN.md (plan only)
- PHASE11_CHATGPT_REVIEWER_502_INVESTIGATION.md

## Phase 12 (16 Dec 2026)
- PHASE12_REPORT.md (main report)
- PHASE12_JANIE_JACK_DECISION_PROPOSAL.md (proposed, not created)
- PHASE12_DECISIONS_6_10_11_12_CONTAINMENT.md
- PHASE12_ROW27_CONFLICT_NOTE.md
- PHASE12_N8N_TEST_COPY_TECHNICAL_PLAN.md
- PHASE12_REVIEWER_502_DIAGNOSIS.md

## Phase 13 (16 Dec 2026)
- PHASE13_REPORT.md (main report)
- PHASE13_A_DECISIONS_6_10_11_12_PROCEDURE.md (approval required)
- PHASE13_SCHEDULED_TASKS_REVIEW.md
- PHASE13_B_JANIE_DECISION_PREFLIGHT.md (approval required)
- PHASE13_D_REVIEWER_INVESTIGATION_AND_TEST_PROPOSAL.md (approval required)
- PHASE13_E_N8N_UNCERTAINTIES.md

## Phase 14 (16 Dec 2026)
- PHASE14_REPORT.md (main report)
- PHASE14_APPAREL_CONTAINMENT.md (pause options, revised prompt proposal)
- PHASE14_DASHBOARD_OPERATION_6_10_11_12.md (exact operation, not written)
- PHASE14_JANIE_DECISION_PROPOSAL.md (not created)
- PHASE14_BUYER_HUNTING_PERMISSIONS.md (proposal, not applied)
- PHASE14_REVIEWER_TEST_REQUEST.md (not run)

## Phase 16 (16 Dec 2026)
- PHASE16_BUYER_HUNTING_AUDIT.md (read-only audit, permission matrix, prompt proposal, suspension recommendation)
