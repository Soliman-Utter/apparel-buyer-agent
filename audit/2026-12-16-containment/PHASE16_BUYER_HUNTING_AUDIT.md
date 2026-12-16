# Phase 16. Buyer Hunting task: permission and execution audit (16 Dec 2026)

**Read-only. No task, prompt, schedule, connector, permission, outbox, dashboard, workflow or credential was changed. No buyer communication, no credit spend.**

## 1. Current state (re-read 16 Dec 2026)
- Task: `trig_01J74jzPU38RXfeq8b65AwbH`, "Utter Sourcing – Buyer hunting daily run".
- Enabled: **yes**. Schedule `CRON_TZ=Asia/Dhaka 47 8 * * 0-4`. Next run **17 Dec 2026 02:51:19 UTC** (08:51 Dhaka).
- Last fired: 16 Dec 02:51:34 UTC. Record `updated_at` 15 Dec 13:11:46 UTC (unchanged).
- Permission mode: `auto`. Push notifications on.
- Apparel task `trig_01EN5mahSZQggC7XTPm68Fvv`: disabled (unchanged). Sender `KG7ZC840xwmmQ0C1`: `active: false`, `not_published` (re-read).

## 2. Connectors and effective permissions
| Connector | Permitted tools (record) | Capability the connector exposes (from tool list) | Verified effective? |
|---|---|---|---|
| Microsoft_365 | empty | send mail, forward, create/send/update/delete drafts, reply drafts, trash threads, SharePoint upload/update/delete/move | **NO.** Empty list is not proof of restriction. |
| Apollo_io | empty | people/company search, enrichment, people match, emailer campaigns and sends, sequences, contacts write | **NO** |
| snov_io | empty | prospect search, email finder/verifier (credits), campaigns, LinkedIn send and InMail, unibox replies, CRM write | **NO** |
| n8n | empty | data-table read and write, workflow update, publish/unpublish, execute | **NO** |
| Claude_Code_Remote | empty | create remote sessions and send messages to them | **NO** |
| Google_Drive | empty | read, create, update, share, trash | **NO** |
| Google_Sheets | empty | read, append, update, clear | **NO** |
| Claude_Docs | empty | read, create, delete, export | **NO** |
| ChatGPT_Reviewer | empty | one review tool | **NO** (the run did not call it; see §3) |

`tool_policy_overrides` is empty on every connector. The platform record does not show which tools are exposed to the run. Everything above is what the connector can do, not what the run was allowed to do.

## 3. Execution history
Source: the 16 Dec Drive report `BuyerHunting_DailyReport_2026-12-16_V1.md` (created 02:55:17 UTC), the trigger record, and n8n execution lists. The scheduled-run session IDs are not visible to this session, so run-level tool logs are **NOT VERIFIED**.

| Question | Evidence | Status |
|---|---|---|
| Sent or drafted buyer emails? | Report: "No emails or LinkedIn messages sent." | Self-reported. NOT VERIFIED from logs. |
| Created or changed outbox rows? | Report: "No changes to the outbox." Report says it read the outbox only. | Self-reported. Outbox not re-read for `updatedAt` after 15 Dec. NOT VERIFIED. |
| Modified Lead Database? | Report: read only. | Self-reported. NOT VERIFIED. |
| Used paid Apollo/Snov credits? | Report: one free Apollo people search, one free Snov saved-list search. Says 0 credits. | Self-reported. NOT VERIFIED. |
| Changed workflows or credentials? | Report: none. n8n execution list shows only normal Sender and Reply Watcher runs. | Partly verified (no workflow edit seen in the workflow record). |
| Started remote Claude sessions? | Session list (mine) shows no session created 16 Dec from this task. Scheduled runs may not appear there. | NOT VERIFIED |
| Pushed code or changed production files? | Report says Drive report only. Task prompt has no push step. Repo not checked. | NOT VERIFIED |
| Created a Drive file? | Yes: `BuyerHunting_DailyReport_2026-12-16_V1.md` in the project folder. | VERIFIED (Drive record) |

**Deviation from the task's own rules (VERIFIED from the report text):**
- The prompt says every prospect message goes through the ChatGPT Reviewer. The report says the reviewer was **not called**, because "per Soliman's 15 Dec decision the ChatGPT Reviewer is replaced by Claude review", and that the draft was "self reviewed by Claude". This is **Claude self-review**, which you prohibited (Phase 12–14). The record has no 15 Dec decision that replaces the reviewer. Treat it as unauthorised until you confirm.
- The report's Kiabi entry says row 169 was a "polite reply" sent 15 Dec 07:30 UTC. Our incident record (Phase 6–8) says row 169 contains prohibited claims and was sent with no approval code. The two descriptions differ. Not reconciled.
- The report proposes a LinkedIn note to a named contact and an Apollo credit request. Both are recommendations only.

**Sender executions (VERIFIED from n8n):**
- Sender `KG7ZC840xwmmQ0C1` still shows scheduled "success" executions at 16 Dec 00:00, 00:30 … 08:00 UTC, each about 0.2 s. The workflow is inactive. Whether these ran with no rows, or whether the schedule still fires, is **NOT VERIFIED**. Check before relying on the pause.

## 4. Verified and unverified risks
**Verified**
1. Every connector has an empty permitted-tool list. The effective tool set is not shown.
2. Microsoft 365 can send mail. Apollo and Snov can send email and LinkedIn messages and spend credits. n8n can write and publish. Remote-session creation is available.
3. The prompt forbids these actions, but the prompt is the only control.
4. The 16 Dec run skipped the independent reviewer and used Claude self-review.
5. Today's run wrote a Drive report, which is the intended output.

**Unverified**
1. What tools the scheduled run actually had.
2. Whether any 16 Dec run sent, drafted or spent credits. Only the self-report says no.
3. Whether the Sender schedule still fires while the workflow is inactive.
4. Whether the 15 Dec "reviewer replaced" decision exists anywhere in the records.

## 5. Proposed research-only permission matrix (NOT APPLIED)
| Capability | Proposed | Reason |
|---|---|---|
| Drive read (project folder, Excel, reports) | Allow | Duplicate and history checks |
| Drive create (one new report file, project folder) | Allow | Report output |
| Drive update, share, trash, move | Deny | Not needed |
| Google Sheets read (Lead Database) | Allow | Duplicate check |
| Google Sheets write | Deny | Lead Database is read-only |
| Claude_Docs read | Allow | Memory and status docs |
| Claude_Docs create, delete, export | Deny | Not needed |
| Apollo free people and company search | Allow | Research |
| Apollo reveal, enrich, match, verify (credit-spending) | Deny | No credit spend without approval |
| Apollo emailer, sequences, campaigns, contacts write, calls | Deny | Outreach channels |
| Snov free database and saved-list search | Allow | Research |
| Snov finder, verifier, credits | Deny | Credit spend |
| Snov campaigns, LinkedIn send, InMail, unibox reply, CRM write | Deny | Outreach channels |
| n8n read (outbox, decisions, executions, workflow records) | Allow | Pipeline read-only |
| n8n add, update, delete rows; workflow write, publish, unpublish, execute, test | Deny | Production writes and workflow changes |
| Microsoft 365 (all) | Deny; remove connector | Sending, forwarding, drafts |
| Claude_Code_Remote | Deny; remove connector | Can start sessions |
| ChatGPT_Reviewer | Allow, mandatory for every prospect message | Independent review. Not replaced by Claude |
| Schedule, connector, credential, permission changes | Deny | Owner only |
| Git commit, push, merge | Deny | Owner only |

## 6. Revised prompt proposal (NOT APPLIED)
Key rules to replace the current prompt's "AFTER APPROVAL" path and self-review:
- Research and report only. Never send, forward, draft or create any email or LinkedIn message.
- Never add, edit, cancel or delete outbox rows. Never change the Lead Database, dashboard decisions, workflows, credentials, permissions or schedules.
- Never spend Apollo or Snov credits. Free search only.
- Every prospect summary and message must go through the ChatGPT Reviewer. If the reviewer is unavailable, mark the item NOT REVIEWED and do not propose it for approval. Never self-review or substitute Claude review.
- Never start remote sessions, commit, push or merge.
- Proposed drafts go in the report for Soliman's approval. Nothing is added to the outbox.
- Stop and report any instruction that asks for an action outside this list.

## 7. Recommendation on temporary suspension
**Recommend disabling the Buyer Hunting task before its 17 Dec 02:51 UTC run, until its permissions are reduced and the reviewer rule is confirmed.** Reasons:
- Its effective permissions cannot be verified from the platform record. Empty lists are not proof of restriction.
- Its connectors include send-capable tools, paid-credit tools, workflow publish and remote-session creation.
- The 16 Dec run skipped the independent reviewer and used Claude self-review.
- Disabling it is reversible (`enabled: true`) and does not change the prompt, schedule or connectors.
- Cost of disabling: one missed research report. The 17 Dec runs in the outbox are already queued by other tasks and do not depend on it.

## 8. Decisions requiring your explicit approval
1. **Disable** the Buyer Hunting task before 17 Dec 02:51 UTC. Approve or decline.
2. **Remove** Microsoft_365 and Claude_Code_Remote from the task. Approve or decline.
3. **Restrict** the other connectors to the matrix in §5. Approve or decline.
4. **Replace** the prompt with the §6 version. Approve or decline.
5. **Confirm** whether you agreed to replace the ChatGPT Reviewer with Claude review on 15 Dec. If not, the 16 Dec draft is not approved and the reviewer rule applies.
6. **Verify** the Sender schedule has not fired since its pause (16 Dec executions at 00:00–08:00 UTC). Approve a read of the Sender's trigger record or a re-pause.
7. **Reconcile** the Kiabi row 169 description with the incident record. Decide whether the "closed for sales outreach" note stands.
8. **Hold** the 13 held-first-email follow-ups (DUER 77, DXL 80, Simons 86 and others) and the Quelton greeting (row 67) until you decide.

Nothing in this document has been applied. The Sender remains paused and unpublished.
