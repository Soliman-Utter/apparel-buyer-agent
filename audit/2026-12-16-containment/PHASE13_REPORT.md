# Phase 13. Urgent containment and controlled verification (16 Dec 2026)

## Summary
- **No live change.** Re-verified this phase: Sender `KG7ZC840xwmmQ0C1` is `active: false`, `not_published`, no triggers, last updated 16 Dec 03:19:12 UTC.
- **A. Decisions 6, 10, 11, 12:** exact procedure prepared; **awaiting your approval**. Current state verified. Claude has no tool that can change an existing decision, so the change must be made by you in the n8n data-table UI (or approved for a specific route).
- **A. Scheduled tasks:** reviewed. The Apparel run reads CLAUDE.md and pushes to main. The Buyer hunting run does not read CLAUDE.md per its prompt, but has send-capable connectors and an "AFTER APPROVAL" path.
- **B. Janie and Jack:** preflight passed for rows 121, 132, 173, 200. Decision **prepared, not created**. Awaiting approval.
- **C. Row 27 / decision 4:** Phase 12 conflict note stands. Nothing changed.
- **D. Reviewer:** the failure path and endpoint are identified. The test is proposed, **not executed**. The reviewer workflow cannot send email or change outbox rows; it writes only to the review log.
- **E. n8n uncertainties:** 2 of 3 answered by documentation. The third (data-table matched-row count) needs a test.

## Corrections to Phase 12
1. **Decision 10:** I wrote that a run could re-date approved January copies. The rows the decision names are all already `rejected` (verified by reading 20 rows, 16 Dec). The residual risk is a run improvising on January copies by name, not the listed rows.
2. **Reviewer model:** the reviewer's model node is `gpt-6.1-terra`, but the log hardcodes `gpt-5-mini`. The log's model and cost fields are therefore unreliable.
3. **Concurrency test design:** the Phase 12 plan used manual runs. Per n8n docs, manual executions are not subject to the production concurrency limit, so a manual test does not exercise the production path. The test must use production-mode (webhook or schedule) triggers.

## A. Decisions 6, 10, 11, 12 (`PHASE13_A_DECISIONS_6_10_11_12_PROCEDURE.md`)
- Re-read today: all four `approved`, `manual`, none executed by the apply workflow.
- The apply workflow acts only on `waiting` decisions, so it cannot run these four.
- Risk is an agent reading CLAUDE.md, which says to act on approved manual items. The Apparel run reads CLAUDE.md explicitly.
- **Proposed operation:** owner edit in n8n, status `approved` → `sent_back`, for IDs 6, 10, 11 and 12 only. Reversible. Verification: re-read the four rows and confirm no other decision changed.

## A. Scheduled tasks (`PHASE13_SCHEDULED_TASKS_REVIEW.md`)
- **Apparel buyer daily run** (`trig_01EN5mahSZQggC7XTPm68Fvv`, next 17 Dec 03:44 UTC): reads CLAUDE.md (step 2), commits and **pushes to main** (step 6). Connectors include Google Drive, n8n and ChatGPT-Reviewer, with empty permitted-tool lists. Its prompt has no decision rule.
- **Buyer hunting daily run** (`trig_01J74jzPU38RXfeq8b65AwbH`, next 17 Dec 02:51 UTC): reads PROJECT_STATUS.md and memory files, not CLAUDE.md, per its prompt. It has Microsoft 365 (send-capable), Apollo, Snov and n8n connectors. It has an "AFTER APPROVAL" path that adds approved rows after Soliman's in-session approval. Permission mode: auto.
- Neither task was changed.

## B. Janie and Jack (`PHASE13_B_JANIE_DECISION_PREFLIGHT.md`)
- Rows 121, 132, 173, 200: `approved`, no approval code, `sent_at` null. Unchanged since Phase 12.
- No new buyer reply since 15 Dec 05:52 UTC. The only Janie reply is the 10 Dec out-of-office.
- Proposed decision (not created): `set_status`, `waiting`, target IDs `121,132,173,200`, new status `rejected`.
- Row 27: unchanged.

## C. Row 27 and decision 4
Conflict note stands. Decision 4 is `done`. Row 27 holds decision 4's text and is on hold. Nothing changed.

## D. Reviewer (`PHASE13_D_REVIEWER_INVESTIGATION_AND_TEST_PROPOSAL.md`)
- Endpoint: n8n production webhook `POST /webhook/chatgpt-review` on workflow `uLPdONRdfjhGGHhw`, requiring an `x-review-key` header.
- External actions: one call to the OpenAI model, and writes to the ChatGPT Review Log table only. No email, no outbox, no LinkedIn, no Snov or Apollo.
- The **502 is deliberate**: the failure path returns HTTP 502 and logs the error. A failure should therefore leave a log row. Today's 502 left none, so it most likely failed before n8n (connector or gateway layer). Not verified.
- Logs: successes up to 15 Dec 16:50 UTC; failures 13–15 Dec with "resource not found". Execution history is not stored (save settings are `none`), so the log is the only record.
- **Test proposed, not run.** One call with a synthetic task and draft, using source `phase13-connectivity-test`. It writes one log row (precedent: row 173, cost about $0.0001).

## E. n8n uncertainties (`PHASE13_E_N8N_UNCERTAINTIES.md`)
1. **Crypto in Code node:** NOT VERIFIED on this instance. Community reports say `crypto` is available on n8n Cloud. Decision: use a pure-JavaScript SHA-256 (no dependency), tested against published vectors and Python output.
2. **Data-table update response:** NOT VERIFIED. The apply workflow's "Applied to N rows" text reports the planned count, not the matched count. Test in the copy by reading node output with the execution tool.
3. **Concurrency:** manual executions are not limited by the production concurrency limit (n8n docs). Production-mode concurrency must be tested with webhook triggers. Current sample of apply-workflow executions shows no overlap, so concurrency is NOT VERIFIED.

## Remaining blockers and decisions required
1. **Approve** the owner status change for decisions 6, 10, 11 and 12 (`sent_back`), before the 17 Dec 02:51 and 03:44 UTC runs. Or name another route.
2. **Approve or decline** creating the Janie and Jack decision (121, 132, 173, 200 → rejected).
3. **Approve or decline** the single reviewer connectivity test. It writes one log row.
4. **Decide** whether to change the Apparel task (remove "push to main", ignore decisions) and the Buyer hunting task (remove Microsoft 365, the send path). Each needs your approval.
5. **Decide** whether the Claude check task counts as independent review.
6. Test-copy creation: plan only; approve each step separately.
7. Sender: stays paused and unpublished.

Nothing was sent, spent, merged, deployed, or changed live in this phase.
