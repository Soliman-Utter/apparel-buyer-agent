# Phase 11. Isolated n8n test-copy plan (PLAN ONLY, nothing created or activated)

## Purpose
Test the Sender's logic end to end (approval, due/too-late selection, suppression, duplicates, overdue routing, retries, concurrency, emergency pause) without any risk to production.

## What exists today (read-only evidence)
- Production Sender KG7ZC840xwmmQ0C1: 10 nodes, trigger "Every 30 min", `active: false`, `not_published`, updated 2026-12-16 03:19:12 UTC.
- Production tables it reads and writes: `buyer_outreach_outbox` waD5iDdAgl3YInSQ, plus `dashboard_decisions` XHYWfO5qdxhQ22ot, `buyer_replies` pH8E8lFHum9QeZpW and `hot_buyers` 63ZwwamqJiNcyWG2.
- Node types: scheduleTrigger, dataTable (get, update), set (signature), emailSend (SMTP credential), code (too-late branch).
- Gate logic is Python (`scripts/sender_gate.py`). n8n Code nodes run JavaScript. The gate has NOT been ported to JS. This is a gap.

## Proposed copy (each item needs approval before creation)
1. **Project:** a new, separate n8n project "TEST – Sender copy (non-production)". No production credentials are shared into it.
2. **Tables (new, empty, synthetic data only):** `test_outbox`, `test_approvals`, `test_suppression`, `test_replies`. Created in the test project. Rows use ids from 90001 and reserved `.test` domains (RFC 2606). No real names, emails or companies.
3. **Workflow copy:** clone of the Sender's 10 nodes with these changes:
   - Replace the schedule trigger with a **manual trigger** only.
   - Point every dataTable node at the `test_*` table IDs.
   - **Remove the emailSend node completely.** Replace with a Code node "Record only" that writes to `test_outbox` as status `sent_test`. It has no credential and no network call.
   - Remove the SMTP credential reference entirely.
   - Keep the too-late branch, but route its output to `test_outbox` only. Rename it `test_overdue_review` and set it to write `review_required` (the proposed status), never a date change.
   - Add the gate as a JS Code node (port required; see blocker).
4. **Test data:** synthetic scenarios covering the 24 tests in the Phase 10 list (new buyer, duplicate contact, replied contact, missing code, wrong approver, hash change, suppressed subdomain, company limit, overdue, unverified timezone, failed row, concurrent runs, emergency pause flag).
5. **Not created:** no webhook, no published version, no schedule, no tag, no credential, no link to production tables.

## Proof that the copy cannot send or touch production
Each proof is run before any test, and the results are recorded:
1. **Static scan of the exported copy JSON** (before activation):
   - Zero nodes of type `emailSend`, `gmail`, `microsoftOutlook`, `httpRequest`, `slack`, or any Snov/Apollo/LinkedIn node.
   - Zero credential references.
   - Zero occurrences of production IDs: `KG7ZC840xwmmQ0C1`, `waD5iDdAgl3YInSQ`, `XHYWfO5qdxhQ22ot`, `pH8E8lFHum9QeZpW`, `63ZwwamqJiNcyWG2`.
   - Only `test_*` table IDs appear.
   - `active: false` and `publicationStatus: not_published`.
2. **Read-only production snapshot before and after a test run:** row counts and a hash of `buyer_outreach_outbox`, `dashboard_decisions`, `buyer_replies` and `hot_buyers`. They must be identical afterwards.
3. **Execution log check:** the manual run's execution must show no node named send or SMTP, and only `test_*` table writes.
4. **Address safety:** every test recipient is on a reserved `.test` domain, which cannot receive mail. Even if a send node existed, no real buyer could be reached.
5. **Teardown:** deleting the test workflow and tables is a separate approved step. Its result is reported.

## Blockers to a meaningful test
- The gate is Python and the Sender uses JS Code nodes. The gate must be ported or called by a sandbox-safe method. A port is a development task, not a live change.
- Concurrency in n8n (two executions at once) cannot be tested by the Python lock. It needs n8n's own execution model in the copy.
- Creating a project, tables, a workflow, or a manual execution each need your written approval.

## Explicitly not done
No copy created, no tables created, no execution run, no credential attached, no activation. Production Sender is still paused and unpublished (re-checked this phase).
