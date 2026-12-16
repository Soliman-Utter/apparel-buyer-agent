# Implementation-readiness report (16 Dec 2026)

**Overall: NOT READY for production.** The Sender stays paused. Nothing in production was changed, sent, approved, rescheduled or spent. Development is on `claude/dreamy-ramanujan-ouzdoo` only.

## 1. Verified data coverage
| Source | Coverage | Status |
|---|---|---|
| Live outbox approved rows | 146 rows, all `status=approved`, none sent | VERIFIED (earlier query) |
| Live outbox sent rows | 38 rows (2 TEST) | VERIFIED |
| Excel contact history (`GlobalBuyerAcquisition_ContactHistoryExcel_2026-12-14_V1.xlsx`) | Full export read: Europe and filter sheets, Sweden, Canada, USA | VERIFIED (by export; dates not checked against live sends) |
| `buyer_replies` | 5 rows | VERIFIED |
| `hot_buyers` | 0 rows | VERIFIED |
| `dashboard_decisions` | not read this step | NOT VERIFIED |
| Buyer Lead Database sheet | not read this step | NOT VERIFIED |
| `data/buyers.csv` | not read this step | NOT VERIFIED |
| `data/do-not-contact.csv` | header only, no entries | VERIFIED (earlier) |
| Gmail opt-outs | not read (Reply Watcher is the source) | NOT VERIFIED |

## 2. Remaining missing contact history
Reconciliation of the 146 rows (`A_CONTACT_HISTORY_RECONCILIATION_146.md`):
- **77 rows: no history in any source** (blocked). Many are follow-ups with no recorded first send, including DXL, DUER, Faherty, GALLS, J.Jill, Vineyard Vines, Simons, Lager 157, PME Legend, MAC Jeans, Nudie Jeans, FatFace, Mr Marvis and Quelton.
- **10 rows: duplicate of a dated Excel contact** (blocked): ids 64, 66, 100, 101, 102, 103, 158, 159, 182 and 210 (SDV Partners, Molis & Co, Caulfeild, Paul Fredrick).
- **59 rows: prior send in the sent table** (not reconciled to the Excel; limits apply).
- The Excel is incomplete: Janie and Jack, Wax London, Universal Works, Mayoral and Lucy & Yak are absent from it but have sends.

## 3. Effective permissions of both buyer tasks
See `D_E_BUYER_TASK_PERMISSIONS_AND_PLAN.md`.
- Research task: connectors include Microsoft 365 (send), Snov (LinkedIn and campaigns), Apollo, n8n. Permission mode **auto**. Tool allow-list empty, so the effective tool set is **NOT VERIFIED**.
- Daily task: Apollo, Snov, n8n, Google Drive, Supermetrics. Tool allow-list empty. Prompt instructs a push to main.
- Neither task is technically blocked from sending. Both rely on prompt text.

## 4. Proposed approval and suppression schemas
See `B_APPROVAL_AND_SUPPRESSION_SCHEMAS.md`. **No live table has been created.** Proposed suppression entries (Kiabi, Brax) need Soliman's approval.

## 5. Limit-impact analysis
See `H_LIMIT_IMPACT_146.md`.
- 31 company keys have more than 2 rows, so the 2-per-7-days limit binds.
- Real send history: the largest per company in 7 days was 2, and the largest per contact was 3. The limits would not have blocked any past send.
- Company keys are approximate (DXL and Destination XL, GALLS variants, etc.). Soliman must confirm merges.

## 6. Timezone validation
See `G_TIMEZONE_VALIDATION.md`.
- Vancouver: permanent UTC-7 (MST). Correct. An earlier claim that this was wrong is withdrawn.
- Winnipeg: permanent UTC-5 after the Manitoba change on 31 Oct / 1 Nov 2026 (government and IANA sources). Correct.
- Buyer zones: **NOT VERIFIED** for every buyer. The gate blocks rows without a verified zone.

## 7. End-to-end test results
| Test | Scope | Result |
|---|---|---|
| Unit tests (`python3 -I -m unittest discover -s tests`) | gate, controls, holidays, time zones, permissions config | **96 tests, OK, 1 skipped** (paid-credit test, not applicable to the Sender) |
| Copied-data run, live-equivalent state | 146 copied rows, no approvals, history not reconciled, suppression unverified | **0 SEND**; 145 BLOCKED, 1 REVIEW_REQUIRED (`CONTACT HISTORY NOT RECONCILED`) |
| Copied-data run, approved with history and verified suppression | 146 rows with approval hashes, history complete, suppression verified | **0 SEND** at 17 Dec and 18 Dec; blocks on not-yet-due, overdue (REVIEW_REQUIRED at 18 Dec: 22 rows, not moved), greetings without active conversation, missing zone, unknown step labels |
| Integration against the real n8n Sender logic | Copy of workflow and tables | **BLOCKED.** No test copy was created, because creating a workflow or table is a live change and is not authorised. |
| Retries, emergency pause on n8n, concurrent execution on n8n | — | **NOT TESTED** on n8n. Offline file-lock and claim tests only. |

Note: the copied-data run uses the gate, not n8n. It shows the gate's decisions, not the n8n workflow's behaviour.

## 8. Production changes requiring separate approval
1. Resume or leave the Sender paused. **Keep paused** until the items below are approved and tested.
2. Remove the two overdue nodes ("Next weekday in buyer time", "Move to new time") and add REVIEW_REQUIRED logic. Development version exists in the spec; no live change.
3. Add the `review_required` status and the gate checks to the live Sender.
4. Create `buyer_approvals` and `buyer_suppression` as empty tables (schemas in B).
5. Insert the proposed suppression entries (Kiabi, Brax) after decisions.
6. Remove Microsoft 365, Snov, Apollo and Claude Code Remote from the research task; change its permission mode from auto; remove its "AFTER APPROVAL" path.
7. From the daily task: remove credit-spending tools, remove the "AFTER APPROVAL" path, remove push-to-main, remove Supermetrics.
8. Decide the 77 unreconciled rows and the 10 duplicates. No automatic change to outbox rows.
9. Decide each overdue row under a chosen resume date (see `RECOVERY_REPORT_BY_RESUME_DATE.md`).
10. Decide the limit merges and confirm the limits (2 per rolling 7 days, 3 total, 5-day cold spacing).

## 9. Decisions required from Soliman
1. Approve the 10 duplicate rows as blocked (64, 66, 100, 101, 102, 103, 158, 159, 182, 210).
2. Decide the 77 unreconciled rows: provide first-send evidence or cancel.
3. Approve Kiabi company suppression (kiabiasia.com).
4. Decide Brax: stop follow-ups because of the genuine reply, and answer "why are you asking?".
5. Janie and Jack: the approved reply row (id 27, `reply-out_of_office`) and the Tamika contact.
6. Read or provide `dashboard_decisions`, the Buyer Lead Database and `data/buyers.csv` for suppression completeness.
7. Confirm company merges for the limit counts.
8. Approve the research and daily task changes in section 8.
9. Approve creation of the empty `buyer_approvals` and `buyer_suppression` tables.
10. Approve the buyer-zone recording method (source URL and date for each zone).
11. Keep the Sender paused, or authorise resumption after items 1–10 are done.

## 10. Commit
Development commits: see `git log` on `claude/dreamy-ramanujan-ouzdoo`. No merge to main. No deployment.

## 11. Live changes made in this step
None. No outbox row, date, approval, workflow, task, connector, credential, table, or credit was changed. No message was sent. The Sender remains paused.
