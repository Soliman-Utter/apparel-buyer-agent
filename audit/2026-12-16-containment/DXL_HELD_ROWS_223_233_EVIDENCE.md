# DXL held rows 223 and 233: evidence report (16 Dec 2026)

**Status: both rows stay HELD. Nothing was changed. No approval is inferred from notes.**

Source: live `buyer_outreach_outbox` (table waD5iDdAgl3YInSQ), read-only, filter `to_domain = dxlg.com` (all statuses, 7 rows returned).

## Recipient and business context
- Company: Destination XL Group (DXL Big + Tall). Contact: Monica Sullivan, msullivan@dxlg.com (business address from the table).
- Outbox history for dxlg.com: **no row has status=sent or sent_at set.** Verified for this table only. Whether any email reached DXL by another route is NOT VERIFIED.
- Business context in the step-1 note (row 79): fiscal 2025 results (19 Mar 2026) set a plan to grow private brands; the source URL is given in the note. The note also says the merger vote is not mentioned and that the 21 Dec outcome may change who buys.
- Merger check: a one-shot scheduled task "DXL merger check before Monica's email" runs 23 Dec 2026 04:00 UTC (trig_01VL9Vm8vDAF9Qsd4DzgGVLr). Its result is not known and was not read in this pass.

## Full chain for DXL (all rows, live values)
| id | step | status | send_after (UTC) | approve_batch | skip-listed | note (first claim) |
|---|---|---|---|---|---|---|
| 79 | 1 (first email) | held | 15 Dec 15:08 (past) | present | not in approved set | NOT REVIEWED (ChatGPT down); Tier A 90; merger not mentioned |
| 80 | 2 | approved | 5 Jan 15:52 | present | **yes** | replaced by 223 |
| 81 | 3 | approved | 19 Jan 15:31 | present | **yes** | moved to 174 (20 Jan) |
| 174 | 3 | approved | 20 Jan 15:31 | **absent** | **yes** | replaces 81; replaced by 201 |
| 201 | 3 | approved | 20 Jan 15:31 | **absent** | **yes** | replaces 174; replaced by 233 |
| **223** | 2 | **held** | 12 Jan 15:52 | absent | not applicable | replaces 80; "approved 'Send on 17 Dec'" |
| **233** | 3 | **held** | 26 Jan 15:31 | absent | not applicable | replaces 201; "approved 'Send on 17 Dec'" |

Live send risk for DXL: rows 174 and 201 are skip-listed by the Sender, so the Sender will not send them. Their status is still `approved`, and the Sender's skip list is hard-coded, so this protection disappears if the skip list is edited.

## Message content
- **Row 223 (step 2)**, subject "Re: big and tall trousers": "Hi Monica, I hope the new year has started well for you. Following my note last week about DXL's private brand trousers, one practical question: for big and tall trousers, do you usually keep one fabric weight across the whole size range, or change it for the larger sizes?"
  - Problem: "my note last week" refers to row 79, which is held and has never been sent. The text therefore refers to an email the buyer never received.
- **Row 233 (step 3)**, subject "Re: big and tall trousers": "Hi Monica, One last note from me. If woven trousers for DXL's private brands are looked after by someone else, I'd be grateful if you could point me to the right person. Thank you either way."

## Approval evidence
- Notes on 223 and 233 both say "Soliman approved 'Send on 17 Dec' 02:52 UTC and 'Change skip list' 03:14 UTC". Those notes are the only approval evidence.
- The `approve_batch` code is **absent** on both rows.
- The `send_after` dates are **January 2027**, not 17 Dec 2026, so the approval note and the table disagree on when the email should go.
- Both notes say the rows are held "with DXL first email (row 79); release together with row 79 after the 5 Jan check". Row 79 is held.
- Conclusion: approval evidence is contradictory. Classification **HELD**. Soliman must state the release decision directly.

## Decisions required from Soliman (none taken here)
1. Keep 223 and 233 held until the merger check (23 Dec) has been read.
2. Decide whether row 79 (the first email, which 223 refers back to) should be released, edited, or retired. Its ChatGPT review was never completed.
3. Decide whether rows 174 and 201 (approved, no code, skip-listed) should be set to held or retired. This is a change to live records and needs approval.
