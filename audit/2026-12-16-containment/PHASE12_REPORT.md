# Phase 12. Containment actions and decision preparation (16 Dec 2026)

## Summary
- **No live change.** The Sender is `active: false`, `not_published`. No outbox row, decision, table, workflow, prompt, permission, connector or credential was touched. Nothing was sent or spent, and nothing was merged or deployed.
- **Janie and Jack (121, 132, 173, 200):** re-verified. A proposed decision record is prepared and **not created**. The apply route is verified and affects only the listed IDs.
- **Decisions 6 and 10:** the apply workflow **cannot execute them**. The real risk is a scheduled run or session that reads CLAUDE.md and acts on approved manual items, and both daily runs read CLAUDE.md. Recommended owner-side status change to `sent_back`, before the 17 Dec runs.
- **Decisions 11 and 12:** same risk, prerequisites only. Same recommended correction.
- **Row 27:** conflict note written (documentation only). Row 27 unchanged and on hold.
- **n8n test copy:** technical plan written. Nothing created.
- **Reviewer 502:** the AI-credit explanation is not supported by the log. Cause NOT VERIFIED. Recovery plan written. Still blocked.

## 1. Current Sender status
`KG7ZC840xwmmQ0C1`: `active: false`, `not_published`, no triggers, last updated 16 Dec 03:19:12 UTC.

## 2. Janie and Jack rows
| Row | Status | Approval code | sent_at | Changed since Phase 11? |
|---|---|---|---|---|
| 121 | approved | none | null | No |
| 132 | approved | none | null | No |
| 173 | approved | none | null | No |
| 200 | approved | none | null | No |
| 27 | approved | present | null | No (on hold) |

No new buyer reply from Janie and Jack. Details: `PHASE12_JANIE_JACK_DECISION_PROPOSAL.md`.

## 3. Proposed dashboard decision (NOT created)
- Kind `set_status`, status `waiting`, target IDs `121,132,173,200`, new status `rejected`. The record is in the proposal file.
- The apply workflow updates only the listed IDs, only where status is not `sent`. Row 27 is not listed.
- **Waiting for your explicit approval before creation and before anyone applies it.**

## 4. Decisions 6 and 10 containment
- **Executable by the apply workflow:** no. It acts only on `waiting` decisions. Send back on an approved decision does nothing.
- **Executable by an agent:** yes, in principle, because CLAUDE.md tells runs to act on approved manual items, and both daily runs read CLAUDE.md. Decision 10 would move dates on approved January copies. Decision 6 would change the Sender.
- **Recommended:** change the status of rows 6, 10, 11 and 12 in the `dashboard_decisions` data table to `sent_back`, by you in the n8n UI, before the 17 Dec 02:51 and 03:44 UTC runs. Whether the UI allows this is NOT VERIFIED. No withdrawal row is needed.

## 5. Decisions 11 and 12
Treat as prerequisites only. Decision 12 would duplicate the New Year line on January copies that already have it. Decision 11 would edit the Sender schedule. Same owner correction as in section 4.

## 6. Row 27 conflict note
Decision 4 changed row 27's text on 12 Dec. The later hold takes precedence. Row 27 must not be sent, rewritten, approved or modified without separate written authorisation. Documented in `PHASE12_ROW27_CONFLICT_NOTE.md`.

## 7. n8n test-copy plan
- JS port of the gate in one Code node, with no network and no credential.
- Differential tests: about 60 golden fixtures, Python output versus JS output, zero differences required.
- Concurrency: an atomic filtered update (preferred, to test) or a `claim_token` read-back (weaker). Three simultaneous manual runs must yield exactly one send record per test ID.
- Exclusion: separate project, no credentials, no production table or workflow IDs, no webhooks, manual trigger only.
- No-send proof: static JSON scan, production snapshots before and after, execution-log check, `.test` recipients.
- NOT VERIFIED: crypto in the Code node; whether the data-table update returns matched rows; whether manual executions run concurrently.
- Details: `PHASE12_N8N_TEST_COPY_TECHNICAL_PLAN.md`.

## 8. Reviewer 502 diagnosis
- The log has successful reviews up to 15 Dec 16:50 UTC and no 502 entries. The workflow is active.
- Failures on 13–15 Dec were "resource not found", and stopped after the 15:48 workflow update.
- Cause of the 502 reported here: NOT VERIFIED. Most likely at the connector or gateway layer, before n8n.
- Recovery: check the connector, one approved test call, then report to the provider if it still fails. No retry loops. Details: `PHASE12_REVIEWER_502_DIAGNOSIS.md`.
- Governance: the Claude check task is not an independent reviewer. You must decide whether to accept it.

## 9. Remaining blockers and decisions needed
Blockers:
1. Janie and Jack rows 121, 132, 173, 200 remain approved (row 121 and row 200 are not on the Sender skip list).
2. Decisions 6, 10, 11 and 12 remain `approved`, and daily runs can act on them through CLAUDE.md.
3. Row 27 carries decision 4's text, against the hold.
4. Reviewer: no working independent review confirmed.
5. Janie, Brax and Kiabi decisions and records remain as in Phase 10 and 11.
6. Gate not connected; no JS port; no test copy.
7. Buyer timezones unverified. Both buyer tasks still have send-capable connectors (the Buyer hunting run still has Microsoft 365; the Apparel run still says "push to main").
8. 77 unreconciled rows and 21 deferred merges remain.

Decisions required from you:
1. **Approve creating** the Janie and Jack decision record (rows 121, 132, 173, 200 → rejected), or decline.
2. **Make the owner status change** on decisions 6, 10, 11 and 12 (`sent_back`) before the 17 Dec 02:51 and 03:44 UTC runs. Or tell me to proceed with a different route.
3. **Acknowledge row 27** as held, and approve the conflict note as recorded, or a correction.
4. **Approve or decline the test-copy plan**, and approve each creation step separately.
5. **Reviewer:** approve the one test call, or name another independent reviewer. Decide whether the Claude check task counts as independent review.
6. **Sender:** keep paused and unpublished.

Commit: `PHASE12_*` documents on `claude/dreamy-ramanujan-ouzdoo`. No merge, no deployment.
