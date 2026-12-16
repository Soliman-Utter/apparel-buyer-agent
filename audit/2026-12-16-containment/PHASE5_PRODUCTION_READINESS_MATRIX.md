# Phase 5. Production readiness matrix (16 Dec 2026)

Result: **NOT READY FOR PRODUCTION.** The Sender stays paused and unpublished.

Key: VERIFIED (checked against a live or primary source) · PARTIALLY VERIFIED · NOT VERIFIED · BLOCKED (cannot proceed until a named decision or access is provided).

| # | Area | Status | Evidence | What is missing / next step |
|---|---|---|---|---|
| 1 | Contact-history reconciliation | PARTIALLY VERIFIED | 146 rows classified: 10 duplicate (Excel), 59 sent history only, 77 no history (`A_CONTACT_HISTORY_RECONCILIATION_146`). Sent-history query missed replied rows (11, 31, 70) until corrected. | 77 rows need dated first-send evidence. Blocked until supplied. |
| 2 | Approval evidence | FAILED | Approval code not enforced by the live Sender. Rows sent without a code: 1–2, 3, 4, 5, 11, 12, 13, 14, 15, 16, 52, 53, 54, 68, 69, 70, 71, 72, 104–107, 134, 169, others. Row 169 and 70 cite chat or wrong decisions. | Enforce `approve_batch` and content hash in the gate; correct citations. No sends until fixed. |
| 3 | Suppression completeness | NOT VERIFIED | `do-not-contact.csv` empty. No live suppression table. Kiabi record proposed, not written (see Kiabi report). | Central suppression table, approved Kiabi record, other exclusion sources checked. |
| 4 | Buyer timezone verification | BLOCKED | IANA data verified for Vancouver and Winnipeg (`G_TIMEZONE_VALIDATION.md`). No buyer's own time zone is verified. Gate blocks rows without one. | Verify each buyer's time zone from a reliable source. Do not infer from headquarters. |
| 5 | Company / contact limits | PARTIALLY VERIFIED | Simulation on 146 rows (`H_LIMIT_IMPACT_146`, plus max-in-7-days in mapping review). Limits provisional (2/7d company, 3 total contact, 5-day cold spacing). | Approve or reject each company merge. Confirm limits. |
| 6 | Effective buyer-task permissions | NOT VERIFIED | Both tasks have empty `permitted_tools`, which is not evidence of restriction. Connectors include send-capable Microsoft 365, Snov, Apollo. Prompts contain "AFTER APPROVAL" and push-to-main paths. | Read effective tool lists in the task UI. Approve permission reduction. No change made. |
| 7 | Sender gate integration | BLOCKED | `scripts/sender_gate.py` passes 96 offline tests but is not connected to n8n. | Approve integration plan and copy test environment. |
| 8 | Overdue-node replacement | PARTIALLY VERIFIED | Replacement specified in development (overdue → review_required, no date change, no send). Not in live workflow. | Approve the removal of the two nodes "Next weekday in buyer time" and "Move to new time". Live change needs authorization. |
| 9 | n8n end-to-end testing | BLOCKED | No test copy exists. Testing against live data would change production records. | Authorise a test copy and a test data table. |
| 10 | ChatGPT Reviewer 502 | BLOCKED | Reviewer returned 502 errors; rule is not to retry repeatedly. Drafts marked NOT REVIEWED. | Soliman to restore the reviewer or accept review by himself. |

## Blocking summary
- Sender: stays paused. Blocked by items 2, 4, 7, 8, 9.
- Buyer tasks: send-capable connectors remain. Blocked by item 6.
- Buyer contacts: 10 duplicate, 77 unreconciled, Brax drafts, Janie row 27 and any row without approval evidence remain blocked.

## Decisions required from Soliman
1. Approve review_required replacement and removal of the two overdue nodes.
2. Approve or reject each company merge (A1–A16, B1–B5). SDV kept separate.
3. Approve Kiabi suppression for kiabiasia.com (proposed record in Kiabi report).
4. Answer Brax (Manfred Wienken) personally and decide the wording of row 134.
5. Decide row 27 hold and whether the Janie and Jack step-3 rows (132, 173, 200) are withdrawn.
6. Decide dashboard decisions 6, 10, 11, 12 and 4 as listed.
7. Approve buyer-task permission reduction.
8. Approve test copy and new data tables.
9. Restore or accept manual review for the ChatGPT Reviewer.
10. Provide evidence for the 77 unreconciled rows, or cancel them.

## Not done in this phase
- No live change, send, credit spend, deployment, merge or Sender resumption.
- No dashboard decision applied.
- No buyer time zone checked against a source.
