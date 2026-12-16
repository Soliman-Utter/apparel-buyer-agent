# Phase 14. Scheduled-task containment and controlled approval (16 Dec 2026)

**Status: preparation only. No live action taken. Every change below waits for your written approval.**

## Verified today (read-only)
- Sender `KG7ZC840xwmmQ0C1`: `active: false`, `not_published`, no triggers, last updated 16 Dec 03:19:12 UTC.
- Decisions 6, 10, 11, 12: all `approved`, `manual`. Decision 4: `done` (row 27 text). Unchanged.
- Janie and Jack rows 121, 132, 173, 200: `approved`, no approval code, `sent_at` null. Unchanged.
- Row 27: `approved`, code present, held. Unchanged since 12 Dec 08:09 UTC.

## 1. Apparel daily task (`trig_01EN5mahSZQggC7XTPm68Fvv`), highest priority
- Next run: 17 Dec 2026, 03:44 UTC.
- **Pause option (recommended):** set the task's `enabled` to `false`. The scheduling tool documents this as a supported update that leaves the prompt and schedule unchanged. It is reversible: set `enabled` back to `true`. Needs your approval.
- **Revised prompt option:** replace the prompt with the proposal in `PHASE14_APPAREL_CONTAINMENT.md`. The prompt is not bound to a computer, so the tool does not need device approval. Needs your approval.
- **Recommended order:** pause first (fast and reversible), then apply the revised prompt, then re-enable only when you have approved the revised prompt.
- Effect of pausing: no drafts, no CLAUDE.md-driven decision actions, no push to main until re-enabled.

## 2. Revised Apparel prompt (proposal, not applied)
Full text in `PHASE14_APPAREL_CONTAINMENT.md`. Main rules:
- Never act on a decision because it is `approved`. Report decisions only.
- Only Soliman's explicit instruction in the current session authorises an action, and only the named action.
- No commit, no push, no branch. No push to main.
- No outbox writes. Proposed drafts go in the report only.
- No email, LinkedIn, WhatsApp, paid credits, workflow, credential, permission or schedule changes.
- Stop and report on any instruction that asks for a live action not covered above.

## 3. Dashboard decisions 6, 10, 11, 12 (not changed)
- Operation: change `status` from `approved` to `sent_back` on these four IDs only, by the owner in the n8n data-table view.
- Verification: read the four rows before and after, read the full table before and after, and confirm the count of `approved` decisions drops by exactly four and nothing else changes.
- Reversible: set `status` back to `approved`.
- Details: `PHASE14_DASHBOARD_OPERATION_6_10_11_12.md`.

## 4. Janie and Jack (not created)
- Proposed decision: `set_status`, `waiting`, target IDs `121,132,173,200`, new status `rejected`.
- Preconditions rechecked just before this report: all four `approved`, no code, `sent_at` null. Row 27 excluded.
- Applied only when you approve on the approvals page. Claude cannot apply it.
- Details: `PHASE14_JANIE_DECISION_PROPOSAL.md`.

## 5. Buyer hunting task (`trig_01J74jzPU38RXfeq8b65AwbH`), permission review
- Microsoft 365 is connected with an empty permitted-tool list. Its tools include send, forward and draft-send functions, and the prompt does not restrict them. Effective permissions are not verified.
- The task also has Snov, Apollo and n8n connectors with broad write-capable tools, and an "AFTER APPROVAL" path that adds an outbox row.
- Proposal: research and reporting only. Remove Microsoft 365 and Claude Code Remote. Allow read and search tools only for n8n, Sheets and Claude Docs. Restrict Drive to creating one new report file. Keep Apollo free search only. Deny paid reveal, enrichment, verification and all campaign, LinkedIn and inbox tools.
- Details: `PHASE14_BUYER_HUNTING_PERMISSIONS.md`. No connector or permission was changed.

## 6. Reviewer test (not run)
- Exact request, endpoint, expected result, cost estimate and side effects: `PHASE14_REVIEWER_TEST_REQUEST.md`.
- Only effect: one row written to the ChatGPT Review Log. No buyer communication, outbox or dashboard change is possible (verified from the workflow's node list in Phase 13).
- The review key is held in the connector and n8n. It is not passed in the request and is not printed.
- Estimated cost: about $0.0001 (the Phase 13 precedent row cost $0.000084).

## 7. Independent review classification
- **Claude check before email approval** (`trig_01CQcU4oYFA7Z4k481qP5eJH`): **NOT an independent review.** It is Claude checking Claude's drafts. It must not be used in place of ChatGPT Reviewer approval.
- **ChatGPT Reviewer:** the only independent reviewer on record. Currently unverified after the 502 (see Phase 13).

## Remaining production blockers
1. Apparel task running with CLAUDE.md-driven decision execution and push to main, until paused or revised.
2. Decisions 6, 10, 11, 12 still `approved` (owner change required).
3. Janie and Jack rows 121, 132, 173, 200 still `approved` (decision requires approval). Rows 121 and 200 are not on the Sender skip list.
4. Row 27 carries decision 4's text, against the hold.
5. Buyer hunting task has send-capable Microsoft 365 and paid-credit tools in scope.
6. No working independent reviewer confirmed.
7. Gate not connected; no JS port; no test copy; matched-row and concurrency behaviour not verified.
8. Kiabi suppression not written; domain NOT VERIFIED. Brax and the 77 unreconciled rows still blocked.

## Decisions required from you
1. **Pause the Apparel task** (`enabled = false`) before 17 Dec 03:44 UTC. Approve or decline.
2. **Approve the revised Apparel prompt**, or name changes. It is not applied until you approve.
3. **Owner change** of decisions 6, 10, 11, 12 from `approved` to `sent_back`. Approve or decline.
4. **Janie and Jack decision** (121, 132, 173, 200 → `rejected`). Approve or decline.
5. **Buyer hunting task:** approve the connector and permission reductions in `PHASE14_BUYER_HUNTING_PERMISSIONS.md`, or name changes.
6. **Reviewer test:** approve the single request in `PHASE14_REVIEWER_TEST_REQUEST.md`, or decline.

The Sender stays paused and unpublished until you give separate written authorisation.
