# A. Contact-history reconciliation, 146 approved rows (16 Dec 2026)

Status: VERIFIED for the sources listed. PARTIALLY VERIFIED overall, because no single complete contact history exists.

## Sources checked
1. Excel contact history `GlobalBuyerAcquisition_ContactHistoryExcel_2026-12-14_V1.xlsx` (Drive id 1Y2ysUUDIA3_0iag-hjUY7W6olqdgNyJM). All sheets read: Buyer Lead Europe (+ filter sheets), Sweden, Canada, USA. Export read in full (161,570 characters).
2. Live outbox sent history: 38 rows with status `sent` (2 are TEST rows), queried 16 Dec 2026.
3. Live `buyer_replies` table: 5 rows.
4. Live `hot_buyers` table: 0 rows.

Matching was by exact email or email domain. Company-name matching was not used for the final decision, because it produced false positives ("Molis" matched by normalisation only; the raw text contains it, so domain was used to confirm).

## Result per row
| Classification | Rows | Meaning |
|---|---|---|
| EXCEL_DATED_CONTACT (DUPLICATE) | 10 | Company has a dated contact in the Excel. A cold step is a duplicate. |
| SENT_HISTORY_ONLY | 59 | Earlier send exists in the sent table. Not all of these are in the Excel, so the Excel is incomplete. |
| NO_HISTORY_FOUND (UNRECONCILED) | 77 | No history in any of the three sources. Blocked: missing history never means a new prospect. |

Full row list: `A_CONTACT_HISTORY_RECONCILIATION_146.csv` (ids and company names only, no emails).

## Key findings
- **Excel is incomplete.** Verified by search of the export: Janie and Jack, Wax London, Universal Works, Mayoral, Lucy & Yak, DXL, Vineyard Vines, GALLS, DUER, Cotton Traders and Kiabi do not appear in the Excel, although several have sent rows. Molo IS in the Excel (contacts dated 23 Jul and 15 Sep 2026), yet a Molo follow-up was sent on 15 Dec, so the Excel dates are also not reliably current. The Excel cannot be the only duplicate check.
- **Follow-ups with no recorded first send.** Several step 2 and 3 rows for DXL, DUER, Faherty, GALLS, J.Jill, Vineyard Vines, Simons, Lager 157, PME Legend, MAC Jeans, Nudie Jeans, FatFace, Mr Marvis and Quelton have no history in any source. These must stay blocked until the first send is evidenced.
- **Row 210 (Paul Fredrick, step 2) is a duplicate.** The Excel shows dated contact with this company in May, June and September 2026. The row was approved in chat, not recorded, so it stays blocked.
- **Rows 100-102, 182 (Caulfeild) and 64, 158 (SDV Partners) are duplicates.** The Excel shows dated contact. Rows 66, 103, 159 (Molis & Co) are duplicates for the same reason.
- **Excel shows ongoing conversations** with Molis & Co, Paul Fredrick and SDV Partners. These are not closed, so any new cold email to them is a conflict for Soliman to decide.

## Decision
No row is released by this reconciliation. Every row stays blocked. The 77 NO_HISTORY_FOUND rows and the 10 EXCEL_DATED_CONTACT rows must not be sent under any resume date until Soliman decides each one.
