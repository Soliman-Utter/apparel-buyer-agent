# H. Approval dashboard test report

Date: 16 Dec 2026 · Status: **static review only. Live tests BLOCKED.**

## Why live tests are blocked
Testing the approval controls would require approving, rejecting or changing live outbox rows and dashboard decisions. The brief prohibits this without separate approval. Instead, the test cases below are listed with their status. No control is marked PASS without a test.

## Versions
- Repo: `dashboard/index.html` (322 lines, Phase 1 "demo data, local only, never sends" per commit `1d4fc9f`) and `buyer-crm-dashboard/` (React, demo data). These are **not** the live approval page.
- Live page: "Buyer Email Approvals" Claude artifact (linked in README). Not opened in this audit to avoid any interaction with approval state.
- Specs in Drive: V7.17 (8 Dec) and V7.22 PROPOSED (13 Dec). No version adopted (see A §3).

## Test results

| Control | Status | Basis |
|---|---|---|
| Approval authentication | BLOCKED | Live page not tested. Static review of the repo page only |
| Approver identity | BLOCKED | Not tested live. The approve workflow uses the dashboard decision flow; approver identity not verified |
| Draft content hash | NOT VERIFIED | No hash column in `buyer_outreach_outbox` (columns: status, send_after, company, to_name, to_email, to_domain, step, subject, body_text, note, approve_batch, sent_at, id) |
| Content change invalidates approval | **FAILED (by design gap)** | No hash; the Sender sends whatever `body_text` holds at send time. A change after approval is not caught |
| Duplicate checks in approval | BLOCKED | Not tested |
| Recipient checks | BLOCKED | Not tested |
| Company limits | **FAILED (not implemented in Sender)** | Cap of 5 per run only; no per-company limit |
| Follow-up timing | BLOCKED | `send_slot.py` covers new drafts; live Sender does not check |
| Reply suppression | BLOCKED | Reply Watcher not tested live |
| Opt-out suppression | **FAILED** | No live suppression table |
| Sender final validation | **FAILED** | None (see G) |
| Audit logging | PARTIAL | Outbox updates and `dashboard_decisions` rows exist; no full event log |
| Failure recovery | PARTIAL | `failed` status; no retry policy documented |
| Emergency pause | **FAILED** | None in live path |
| Concurrent approval and sending | NOT VERIFIED | Not tested |
| Duplicate-send prevention | PARTIAL | Skip list only (see G) |

## Unit tests that were run
`tests/test_send_slot.py` covers the holiday and window logic, not the dashboard (see I).

## Corrective actions (PROPOSED)
1. Add a content hash to outbox rows and a check in the Sender and the approval flow.
2. Add a per-company limit and a suppression check.
3. Add a global pause and test it on a TEST copy before any change.
4. Write a live test plan that uses TEST tables only, for Soliman's approval.
