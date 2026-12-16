# Phase 5. Company-name mapping review (16 Dec 2026)

Status: REVIEW ONLY. **Nothing is merged.** Each mapping needs Soliman's individual approval.

Correction to the Phase 4 document: it describes "15 strong groups", but its section A lists **16** rows. This review uses 16 strong (A1–A16) and 5 probable (B1–B5). Section C is not merged.

Limit figures: "max in 7 days" is the highest number of planned sends (by `send_after`) for the group in any rolling 7-day window, over the 146 rows. The 2-per-7-day company limit is provisional. The 146 rows are all currently blocked, so these figures show planning impact, not actual sends.

## A. Strong matches (same company, same email domain)

| ID | Proposed key | Existing keys (row ids) | Email domain | Contact-history evidence | Confidence and explanation | Rows | Max in 7 days | Limit effect (2/7d) |
|---|---|---|---|---|---|---|---|---|
| A1 | DXL / Destination XL Group | "Destination XL Group (DXL Big + Tall)" (80, 81, 174); "DXL" (201) | dxlg.com | none found | High. Same email domain; Lead DB and buyers.csv name the same group. buyers.csv website column shows dxl.com; the email domain is dxlg.com, to be confirmed. | 4 | 3 | Over the limit after merge (steps 2 and 3, Jan 19–20) |
| A2 | DUER | "DUER (Duer Performance Inc.)" (77, 78, 177); "DUER" (211) | shopduer.com | none | High. Same domain. | 4 | 2 | Within limit |
| A3 | GALLS | "GALLS LLC" (89, 90, 175); "GALLS" (202, 214, 226, 234) | galls.com | none | High. Same domain. | 7 | 4 | Over limit |
| A4 | Faherty | "Faherty Brand" (83, 84, 178); "Faherty" (212, 224, 232) | fahertybrand.com | none | High. Same domain. | 6 | 3 | Over limit |
| A5 | J.Jill | "J.Jill Inc." (98, 99, 176); "J.Jill" (203, 216, 227, 235) | jjill.com | none | High. Same domain. | 7 | 4 | Over limit |
| A6 | La Maison Simons | "La Maison Simons" (86, 87, 179); "Simons" (213, 225) | simons.ca | none | High. Same domain. | 5 | 2 | Within limit |
| A7 | MAC Jeans | "MAC Jeans (MAC Mode GmbH & Co. KGaA)" (145, 146, 166, 171); "MAC Jeans" (196, 219, 231) | mac-jeans.com | none | High. Same domain. | 7 | 3 | Over limit |
| A8 | MR MARVIS | "MR MARVIS" (148, 149, 165, 197, 220, 230) | mrmarvis.com | none | High. Single name. Merge not needed; listed for completeness. | 6 | 2 | Within limit |
| A9 | Nudie Jeans | "Nudie Jeans" (151, 152, 167, 198, 221) | nudiejeans.com | none | High. Single name. | 5 | 2 | Within limit |
| A10 | FatFace | "FatFace" (154, 155, 168, 199, 222) | fatface.com | none | High. Single name. | 5 | 2 | Within limit |
| A11 | Vineyard Vines | "Vineyard Vines" (95, 96, 181, 215) | vineyardvines.com | none | High. Single name. | 4 | 2 | Within limit |
| A12 | Lager 157 | "Lager 157" (139, 140, 163, 194, 217, 228) | lager157.com | none | High. Single name. | 6 | 2 | Within limit |
| A13 | Caulfeild Apparel Group (HANK.) | "Caulfeild Apparel Group (HANK.)" (100, 101, 102, 182) | caulfeild.com | **Excel: dated contact (duplicate, blocked)** | High. Single name. Blocked by the duplicate, not by the mapping. | 4 | 2 | Within limit |
| A14 | Warptex Bangladesh Ltd | "Warptex Bangladesh Ltd" (110, 137); "Warptex" (193, 209) | warptexbd.com | Sent history only (step 2) | Medium. Same domain in the outbox. Not in buyers.csv or Lead DB. Confirm the company is one entity. | 4 | 4 | Over limit (all step 2; all with history, so blocked) |
| A15 | SiATEX (BD) Ltd | "SiATEX (BD) Ltd" (108, 135); "SiATEX" (191, 207) | siatex.com | Sent history only (step 2) | Medium. As A14. | 4 | 4 | Over limit (blocked) |
| A16 | Ehsan Garments and Moonlight Garments (Khaled Group) | "Ehsan Garments and Moonlight Garments (Khaled Group)" (109, 136); "Ehsan/Moonlight" (192, 208) | ehsan-moonlight.com | Sent history only (step 2) | Medium. Two brand names on one domain. Confirm whether they are one or two buyers. | 4 | 4 | Over limit (blocked) |

Note on A13: the merge changes nothing; it only joins two name variants of one company.

## B. Probable matches (Soliman decides)

| ID | Proposed key | Existing keys (row ids) | Domain evidence | Contact-history evidence | Confidence and explanation | Rows | Max in 7 days | Limit effect |
|---|---|---|---|---|---|---|---|---|
| B1 | PME Legend (Just Brands) | "PME Legend (Just Brands)" (142, 143, 164); "PME Legend" (195, 218, 229, 236, 237, 238) | justbrands.nl (email) | none | Medium. buyers.csv and Lead DB name a German entity, PME Legend GmbH. Group is probable, buyer entity not confirmed. | 9 | 3 | Over limit if merged |
| B2 | Quince (Last Brand Inc.) | (92, 93, 180) | onequince.com | Sent history only (steps 2–3) | Medium. Single key. Kept separate; no other name variant found. | 3 | 2 | Within limit |
| B3 | Jigsaw | (115, 123, 184) | email insidejigsaw.com; buyers.csv website jigsaw-online.com | Sent history only | Medium-low. Email and website domains differ. Needs confirmation that both belong to one company. | 3 | 2 | Within limit |
| B4 | Seasalt Cornwall | (116, 128, 189) | email seasaltcornwall.co.uk; website seasaltcornwall.com | Sent history only | Medium. Differs only by TLD. Likely one company; confirm. | 3 | 2 | Within limit |
| B5 | Molis & Co | (66, 103, 159) | molisandco.com | **Excel: dated contacts (duplicate, blocked)**; greetings only (step "greeting") | High for identity, but a greeting is separate from cold follow-ups under decision 4. | 3 | 3 greetings (0 cold) | No cold-limit effect |

## C. Not merged

| Names | Reason |
|---|---|
| SDV Partners (rows 64, 158) vs the SDV entities in the Excel | Different email domains (sdvpartners.com vs sdv.pt / sdv.com.pt). Excel shows separate contacts. **Not merged; decision needed.** |
| Mayoral (6 rows, one domain) | Single key. No merge needed. |
| Janie and Jack (5 rows, one domain) | Single key. Row 27 remains blocked (see Janie report). |
| Quelton (rows 67, 160) | Single key. Both are greeting rows; no buyers.csv record. |

## Summary for approval

- Approve or reject each A and B item individually. Nothing is applied by default.
- Merges change only the company key used for the limit. They do not change any outbox row.
- Max-in-7-days figures are computed over planned send dates. Some merges push a group over the limit (A1, A3, A4, A5, A7, B1), which would hold back later steps.
- A14–A16 and all step-2 rows are blocked by their history anyway.
