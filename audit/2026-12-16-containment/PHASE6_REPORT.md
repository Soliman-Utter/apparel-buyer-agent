# Phase 6. Sent-message incident review and controlled cleanup (16 Dec 2026)

**Status: records and proposals only. The Sender is paused and unpublished (re-verified 16 Dec: `active: false`, `not_published`). No live row, status, date, table, decision, task, permission, connector, credential or workflow was changed. Nothing was sent. No credits were spent. Nothing was merged or deployed.**

## 1. Kiabi
- Suppression proposed for **kiabiasia.com only**. Not written.
- Domain check: **NOT VERIFIED.** Public sources do not confirm kiabiasia.com as the Bangladesh office domain. Recorded only in the outbox.
- Row 169 preserved verbatim (see PHASE6_PRESERVED_SENT_RECORDS.md). Incident INC-001 records the missing approval code and the prohibited claims (own production, direct manufacturer, China mill ownership).
- Row 70 citation is wrong (INC-002).

## 2. Brax
- Row 134 preserved. Incident INC-003 records the missing approval code and the "full package supplier" and sample claims. The wording is not to be reused.
- Reconciliation: outbox, Gmail and buyer_replies agree. buyers.csv and the Lead DB are stale. No Brax draft exists in the outbox; the "3 drafts" note is wrong.
- Response for Manfred drafted for your personal review and sending (PHASE6_BRAX_RECONCILIATION_AND_RESPONSE_DRAFT.md). Not sent.

## 3. Janie and Jack
- Row 27 stays blocked. Tamika is not verified. The out-of-office reply directs follow-ups to Tamika, so cancellation is recommended.
- Live check: rows 132, 173 and 200 are still `approved`. **Correction: none of them has an approval code.** Row 121 is the same.
- Cleanup proposed: cancel 121, 132, 173 and 200. Originals preserved. Duplicate chain recorded in INC-004.

## 4. Company mapping
- 21 decision sheets (16 strong, 5 probable) plus SDV kept separate. **No key merged.** Each sheet has an approve, reject or defer line.
- Max-in-7-days over the limit of 2: A1, A3, A4, A5, A7, B1 after merge; A14–A16 are over limit but blocked by history.

## 5. Dashboard decisions
- Decision 4: applied (body text only). Row 27 is not held. Conflict.
- Decisions 6, 11: not applied. Decision 6 is superseded.
- Decision 10: duplicated through copies; applying again would duplicate contacts. Conflicts with the Janie and Brax holds.
- Decision 12: partly applied. Not verified for seven January rows. Conflicts with the Brax hold.
- No decision was applied or changed.

## 6. The 77 unreconciled rows
- Keep blocked. Row-by-row file: PHASE6_77_ROW_EVIDENCE_REQUEST.csv.
- Classification: **19 no evidence exists** (step 1 first contacts, which need verified contact and approval); **58 recommended cancellation** (23 step-2 and 33 step-3 follow-ups with no sent first email on record, plus 2 greeting rows to cold prospects).
- Evidence requested but unavailable: none requested yet. Quelton rows 67 and 160 have no buyers.csv or Lead DB record at all.

## 7. Production controls (offline)
- No change to permissions, tables, tasks or n8n.
- ChatGPT Reviewer: still a BLOCKER (502). No bypass. Claude does not approve its own messages.
- Permission reduction plan, approval and suppression schemas, and isolated test plan: as prepared in Phase 3 (D_E_BUYER_TASK_PERMISSIONS_AND_PLAN.md, B_APPROVAL_AND_SUPPRESSION_SCHEMAS.md, IMPLEMENTATION_READINESS_REPORT_16DEC.md). Not updated for live use.

## 8. Remaining blockers
1. Sender: paused. Gate not integrated. Overdue-node replacement not live. No test copy.
2. Approval evidence: 19 approved or sent rows without approval code (rows listed in INC-005 and INC-004). Live Sender does not enforce the code.
3. Kiabi suppression not written; domain NOT VERIFIED.
4. Row 169 and row 134 incidents need your decision on any correction.
5. Brax response needs your personal decision.
6. Row 27 and Janie rows 121, 132, 173, 200 need your decision (cancel or hold).
7. 77 unreconciled rows: 58 recommended for cancellation, 19 need first-contact evidence. All blocked.
8. Company merges: 21 groups pending individual decisions.
9. Dashboard decisions 6, 10 and 12 need your decision; 4 needs a hold record.
10. Buyer timezones: not verified. Gate blocks rows without one.
11. Buyer task permissions: not reduced. Both tasks still have send-capable connectors.
12. ChatGPT Reviewer 502: unresolved.

## 9. Decisions for Soliman (no action taken until you approve)
1. Approve or reject the kiabiasia.com suppression record.
2. Confirm the Kiabi Bangladesh office domain, or supply a verified source.
3. Decide whether to send a correction about row 169 (and who sends it).
4. Review row 134 wording. Decide the Brax reply personally.
5. Approve cancellation of Janie rows 121, 132, 173, 200, and of row 27 (or keep it held).
6. Approve, reject or defer each of the 21 company merges.
7. Decide dashboard decisions 4 (hold row 27), 6 (withdraw), 10 (withdraw), 12 (verify, then apply or not).
8. Approve the cancellation recommendations for the 58 rows in the 77-row evidence file, or supply evidence for the 19 first-contact rows.
9. Decide the ChatGPT Reviewer position.
10. Approve the live implementation plan (cleanup, suppression writes, gate integration) separately. Nothing is live until then.

## Verification notes
- Live reads on 16 Dec 2026: outbox rows for janieandjack.com, kiabiasia.com and brax.com; dashboard_decisions (19 rows); Sender workflow status.
- Earlier Phase 5 claim that rows 132, 173 and 200 carry approval codes was **wrong** and is corrected here.
- Earlier Phase 5 claim of "3 Brax drafts" was **wrong** and is corrected here.
