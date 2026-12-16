# Phase 7. Final 146-row control summary (16 Dec 2026)

Result: **146 of 146 rows are BLOCKED.** No row passes every control. Per-row detail: `PHASE7_146_ROW_CONTROL.csv`.

## Controls checked per row
| Control | Result across 146 |
|---|---|
| Approval code present | 40 present; **106 empty** |
| Approver and content-hash record | **0 of 146** (no approver or hash column exists) |
| Contact history reconciled | 0 verified-clear. 77 no history; 10 duplicate (Excel dated contact); 59 sent history only (not reconciled to Excel) |
| Hard-coded Sender skip list | 77 on the list; 69 not on the list |
| Buyer time zone verified | 0 verified for buyers. 43 rows have no zone for the domain |
| Send window | 93 OK; 43 unverified; 7 outside window; 3 blank |
| Holiday check | 81 OK; 41 unverified; 21 holiday; 3 blank |
| Unknown step label | 3 rows (for example row 204 "followup") |
| Suppression source | not available for any row (do-not-contact file empty; no live table) |

## Breakdown by final proposed status
| Status | Rows | Note |
|---|---|---|
| BLOCKED (no further recommendation) | 59 | History-only rows awaiting approval evidence and zone verification |
| RECOMMENDED CANCELLATION | 56 | Follow-ups with no sent first email |
| NO EVIDENCE EXISTS (first contact) | 19 | Keep blocked pending dated first-contact evidence |
| EVIDENCE REQUESTED - UNAVAILABLE; RECOMMENDED CANCELLATION | 2 | Quelton greetings, no record in any source |
| BLOCKED - duplicate | 10 | Duplicate-contact rows |

Total: 59 + 56 + 19 + 2 + 10 = **146**.

## Notes on the earlier classes
- The Phase 2 file also carried a legacy class column ("DUPLICATE (superseded)" 73, "MISSING APPROVAL EVIDENCE" 60, "UNVERIFIED" 8 and others). Those classes overlap and were produced before the Phase 3 reconciliation. This summary uses the controls above instead.
- The Janie and Jack step-3 chain (rows 132, 173, 200) is a duplicate collision that the legacy classes did not flag.

## Sent rows in this set
- Rows with a send date in the past and status `sent` or `replied` are not in the 146 list. Their controls are covered in the incident register (Kiabi 11, 70, 169; Brax 31, 134).
