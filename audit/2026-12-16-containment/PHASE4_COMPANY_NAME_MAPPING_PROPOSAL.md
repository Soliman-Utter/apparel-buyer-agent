# Phase 4. Company-name mapping proposal (16 Dec 2026)

Status: PROPOSED. **Nothing is merged or applied.** Each merge needs Soliman's approval. Keys are the approximate groupings used in `H_LIMIT_IMPACT_146.md`.

Evidence sources: email domains of the 146 approved rows (`approved_146_FULL_PII.csv`, scratch only), `data/buyers.csv` domain and website columns, lead database Sheet1 website and email columns.

## A. Strong match: same company and same email domain (propose merge)
| Proposed company | Name variants in outbox (row ids) | Email domain (all rows) | Evidence |
|---|---|---|---|
| Destination XL Group (DXL Big + Tall) | "Destination XL Group (DXL Big + Tall)" (80, 81, 174), "DXL" (201) | dxlg.com | buyers.csv row names DXL Big + Tall; contact email at dxlg.com. Note: buyers.csv `domain` column says dxl.com (website). The email domain is dxlg.com. |
| DUER | "DUER (Duer Performance Inc.)" (77, 78, 177), "DUER" (211) | shopduer.com | buyers.csv: DUER (Duer Performance Inc.), website shopduer.com |
| GALLS | "GALLS LLC" (89, 90, 175), "GALLS" (202, 214, 226, 234) | galls.com | buyers.csv: GALLS LLC, galls.com |
| Faherty | "Faherty Brand" (83, 84, 178), "Faherty" (212, 224, 232) | fahertybrand.com | buyers.csv: Faherty Brand |
| J.Jill | "J.Jill Inc." (98, 99, 176), "J.Jill" (203, 216, 227, 235) | jjill.com | buyers.csv: J.Jill Inc. |
| La Maison Simons / Simons | "La Maison Simons" (86, 87, 179), "Simons" (213, 225) | simons.ca | buyers.csv: La Maison Simons |
| MAC Jeans | "MAC Jeans (MAC Mode GmbH & Co. KGaA)" (145, 146, 166, 171), "MAC Jeans" (196, 219, 231) | mac-jeans.com | buyers.csv: MAC Jeans |
| MR MARVIS | "MR MARVIS" (148, 149, 165, 197, 220, 230) | mrmarvis.com | single name |
| Nudie Jeans | "Nudie Jeans" (151, 152, 167, 198, 221) | nudiejeans.com | single name |
| FatFace | "FatFace" (154, 155, 168, 199, 222) | fatface.com | single name |
| Vineyard Vines | "Vineyard Vines" (95, 96, 181, 215) | vineyardvines.com | single name |
| Lager 157 | "Lager 157" (139, 140, 163, 194, 217, 228) | lager157.com | single name |
| Caulfeild Apparel Group (HANK.) | "Caulfeild Apparel Group (HANK.)" (100, 101, 102, 182) | caulfeild.com | single company; Excel duplicate (blocked) |
| Warptex Bangladesh Ltd | "Warptex Bangladesh Ltd" (110, 137), "Warptex" (193, 209) | warptexbd.com | Outbox email domain only; no buyers.csv or lead DB record |
| SiATEX (BD) Ltd | "SiATEX (BD) Ltd" (108, 135), "SiATEX" (191, 207) | siatex.com | Outbox email domain only; no buyers.csv or lead DB record |
| Ehsan Garments and Moonlight Garments (Khaled Group) | "Ehsan Garments and Moonlight Garments (Khaled Group)" (109, 136), "Ehsan/Moonlight" (192, 208) | ehsan-moonlight.com | Outbox email domain only; no buyers.csv or lead DB record |

## B. Probable match: same company, domain or group uncertain (ask Soliman before merging)
| Proposed company | Rows | Uncertainty |
|---|---|---|
| PME Legend (Just Brands) | "PME Legend (Just Brands)" (142, 143, 164), "PME Legend" (195, 218, 229, 236, 237, 238) | Email domain justbrands.nl. Lead DB and buyers.csv name a German entity, PME Legend GmbH. Same group is likely, but the buyer's entity is not confirmed. |
| Quince (Last Brand Inc.) | (92, 93, 180) | Single key. Not merged with any other name. |
| Jigsaw | (115, 123, 184) | Outbox email domain insidejigsaw.com. buyers.csv `domain` column says jigsaw-online.com (website), with email at insidejigsaw.com. Website and email domain differ. |
| Seasalt Cornwall | (116, 128, 189) | Outbox domain seasaltcornwall.co.uk. buyers.csv and lead DB show seasaltcornwall.com as the website. Differs only by TLD. |
| Molis & Co | (66, 103, 159) | Email domain molisandco.com. Single company; the Excel has these contacts (dated). |

## C. Do not merge (different companies, or unproven)
| Names | Reason |
|---|---|
| SDV Partners (SDV Trading Dhaka) (64, 158) vs SDV (sdv.pt contacts in Excel) | Different email domains (sdvpartners.com vs sdv.pt, sdv.com.pt) and the Excel shows separate contacts. Whether they are one group is unproven. |
| Mayoral (56, 62, 111, 157, 183, 204) | Single domain mayoral.com. Not merged, just noted: six rows, one company. |
| Janie and Jack (27, 121, 132, 173, 200) | Single domain. Not merged. |
| Quelton (67, 160) | Single domain queltonshop.com. Not merged. |
| JoJo Maman Bébé (22, 130, 161), Deux par Deux (25, 131, 162), Wax London (60, 205), Universal Works (61, 206), Paul Fredrick (210), Hush (120, 125, 186), Oui (118, 126, 172, 187), Betty Barclay Group (117, 127, 170, 188), White Stuff (119, 129, 190), ME+EM (113, 124, 185), Molis & Co (B) | Single domain each. No merge needed. |

## Summary of the decision needed
- **Section A (15 groups):** propose approval to merge. This changes only the `company_key` used for limits, not outbox rows.
- **Section B (5 groups):** Soliman decides.
- **Section C:** no merge. The SDV question must be answered before SDV rows can be cleared.

Effect on the limits: merging A groups increases the company counts shown in `H_LIMIT_IMPACT_146.md`. The counts there are the lower bound.
