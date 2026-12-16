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
