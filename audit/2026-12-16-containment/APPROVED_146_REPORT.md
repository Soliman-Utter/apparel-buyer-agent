# 146 approved outbox rows: row-level result (16 Dec 2026)

Source: live `buyer_outreach_outbox` (table waD5iDdAgl3YInSQ), filter status=approved. Read in two pages: skip 0 (100 rows, saved query output) and skip 100 (46 rows). Count reported by the table: 146. Both pages read; every id 1-238 approved row accounted for. Emails are masked here; full values are only in the scratch CSV, not in the repo.

Evidence labels: VERIFIED (checked against table field or code), NOT VERIFIED (no field exists to check), BLOCKED (data missing).

## Result counts

| Classification | Rows |
|---|---|
| DUPLICATE (superseded; hidden by skip list) | 73 |
| MISSING APPROVAL EVIDENCE | 60 |
| UNVERIFIED | 8 |
| UNVERIFIED (hidden by skip list) | 4 |
| INVALID SEND WINDOW | 1 |

- Rows marked VERIFIED SAFE: **0**. No row can reach that status: the table has no approver identity, content hash or approval-evidence column, and no row has an approve_batch that could be checked against an approval record.
- Rows with status=approved: 146. Rows with sent_at set: none of the 46 page-2 rows; page-1 sent_at not counted in this pass (all rows are status=approved, so none has been marked sent).
- Rows the Sender would NOT skip (not on the hard-coded skip list): **69**. Of these, 9 carry an approve_batch and 60 do not.
- Rows on the skip list (hidden approved rows): **77**. Each has a same-email, same-step twin in the approved set, except 4 that have none.

## Sendable rows: approval code present

IDs: 22, 25, 64, 67, 77, 92, 95, 151, 154

These still have no verified approver or content hash. The code alone is not approval evidence.

## Sendable rows: no approval code (MISSING APPROVAL EVIDENCE)

IDs: 103, 113, 115, 116, 119, 120, 121, 130, 131, 170, 172, 177, 179, 180, 181, 183, 184, 185, 186, 187, 188, 189, 190, 194, 196, 197, 198, 199, 200, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 219, 220, 221, 222, 224, 225, 226, 227, 228, 230, 231, 232, 234, 235, 236, 237, 238

## Window and holiday findings

- The table has no country, region or time-zone column. Window results use a zone assumed from the company's known location (for example New York, London, Stockholm). These results are NOT VERIFIED until the buyer's zone is stored.
- Year-end break (21 Dec to 2 Jan, Soliman rule 2026-12-12): rows 207, 208, 209 are sendable and send 21 Dec 04:00 UTC. Classified HOLIDAY CONFLICT.
- Window failures under the assumed zone: row 200 (janieandjack.com, New York assumed): 13:29 local; row 121 (janieandjack.com): 14:03 local; both are sendable or missing approval. Row 200 is also classified MISSING APPROVAL EVIDENCE, so its window problem is a second, independent failure.
- Rows 77 and 177 (shopduer.com) were flagged out of window, but this container's time-zone data reports America/Vancouver as MST (UTC-7) in January, which is wrong. The result is not reliable: NOT VERIFIED.
- Row 204 (Mayoral follow-up) uses step label `followup`, which is not a recognised step. Treated as an unknown step, so it must fail closed.

## Duplicate and contact-history findings

- No two sendable rows share the same normalised email and step. Duplicate-pair risk exists only through the skip list: 73 skip-listed rows have a same-email/step twin that is approved and sendable.
- Sabine Caspers (PME Legend) has six approved rows (195, 218, 229, 236, 237, 238). Rows 218, 229, 195 are on the skip list; 236, 237, 238 are the sendable replacements. Rows 236-238 changed to_domain from pme-legend.com to justbrands.nl; that domain change has no approval record.
- Rows 210 to 222 and 224 to 235: notes say 'Soliman approved Send on 17 Dec 02:52 UTC'. This is an approval claim in a note, not an approval record. Classified MISSING APPROVAL EVIDENCE where no code exists.
- Rows 205, 206, 207, 208, 209: notes say 'approved by Soliman in chat'. Chat approval is not recorded in the table.

## Full row list

| id | company | step | send_after (UTC) | code | skip | window | holiday | classification |
|---|---|---|---|---|---|---|---|---|
| 22 | JoJo Maman Bébé | 2 | 2026-12-17T10:52 | Y | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | UNVERIFIED |
| 25 | Deux par Deux | 2 | 2026-12-17T15:08 | Y | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | UNVERIFIED |
| 27 | Janie and Jack | UNKNOWN(reply-out_of_office) | 2026-12-22T18:14 | Y | Y |  |  | UNVERIFIED (hidden by skip list) |
| 56 | Mayoral | UNKNOWN(followup) | 2026-12-14T04:00 | N | Y |  |  | DUPLICATE (superseded; hidden by skip list) |
| 60 | Wax London | 3 | 2026-12-15T10:38 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 61 | Universal Works | 3 | 2026-12-15T10:52 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 62 | Mayoral | greeting | 2026-12-17T04:15 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 64 | SDV Partners (SDV Trading Dhaka) | greeting | 2026-12-17T04:55 | Y | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | UNVERIFIED |
| 66 | Molis & Co | greeting | 2026-12-17T09:20 | Y | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 67 | Quelton | greeting | 2026-12-17T09:50 | Y | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | UNVERIFIED |
| 77 | DUER (Duer Performance Inc.) | 2 | 2027-01-05T18:44 | Y | N | INVALID SEND WINDOW | OK | INVALID SEND WINDOW |
| 78 | DUER (Duer Performance Inc.) | 3 | 2027-01-19T19:06 | Y | Y | INVALID SEND WINDOW | OK | DUPLICATE (superseded; hidden by skip list) |
| 80 | Destination XL Group (DXL Big + Tall) | 2 | 2027-01-05T15:52 | Y | Y | OK | OK | UNVERIFIED (hidden by skip list) |
| 81 | Destination XL Group (DXL Big + Tall) | 3 | 2027-01-19T15:31 | Y | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 83 | Faherty Brand | 2 | 2027-01-06T15:14 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 84 | Faherty Brand | 3 | 2027-01-20T15:57 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 86 | La Maison Simons | 2 | 2027-01-05T15:26 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 87 | La Maison Simons | 3 | 2027-01-20T15:38 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 89 | GALLS LLC | 2 | 2027-01-06T16:21 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 90 | GALLS LLC | 3 | 2027-01-19T16:02 | Y | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 92 | Quince (Last Brand Inc.) | 2 | 2027-01-06T04:49 | Y | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | UNVERIFIED |
| 93 | Quince (Last Brand Inc.) | 3 | 2027-01-20T05:41 | Y | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 95 | Vineyard Vines | 2 | 2027-01-05T16:17 | Y | N | OK | OK | UNVERIFIED |
| 96 | Vineyard Vines | 3 | 2027-01-20T15:09 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 98 | J.Jill Inc. | 2 | 2027-01-06T15:48 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 99 | J.Jill Inc. | 3 | 2027-01-19T16:24 | Y | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 100 | Caulfeild Apparel Group (HANK.) | 1 | 2026-12-15T16:27 | Y | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | UNVERIFIED (hidden by skip list) |
| 101 | Caulfeild Apparel Group (HANK.) | 2 | 2027-01-05T15:03 | Y | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | UNVERIFIED (hidden by skip list) |
| 102 | Caulfeild Apparel Group (HANK.) | 3 | 2027-01-19T15:12 | Y | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 103 | Molis & Co | greeting | 2026-12-17T09:20 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 108 | SiATEX (BD) Ltd | 2 | 2026-12-16T04:00 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 109 | Ehsan Garments and Moonlight Garments (Khaled Group) | 2 | 2026-12-16T04:00 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 110 | Warptex Bangladesh Ltd | 2 | 2026-12-16T04:00 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 111 | Mayoral | greeting | 2026-12-17T04:15 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 113 | ME+EM | 2 | 2027-01-05T10:44 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 115 | Jigsaw | 2 | 2027-01-05T10:06 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 116 | Seasalt Cornwall | 2 | 2027-01-05T11:02 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 117 | Betty Barclay Group | 2 | 2027-01-06T09:09 | N | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 118 | Oui (Oui Gruppe GmbH & Co. KG) | 2 | 2027-01-06T10:21 | N | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 119 | White Stuff | 2 | 2027-01-06T10:27 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 120 | Hush | 2 | 2027-01-06T10:58 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 121 | Janie and Jack | 2 | 2027-01-05T19:03 | N | N | INVALID SEND WINDOW | OK | MISSING APPROVAL EVIDENCE |
| 123 | Jigsaw | 3 | 2027-01-19T10:42 | N | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 124 | ME+EM | 3 | 2027-01-19T11:08 | N | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 125 | Hush | 3 | 2027-01-19T11:27 | N | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 126 | Oui (Oui Gruppe GmbH & Co. KG) | 3 | 2027-01-20T09:14 | N | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 127 | Betty Barclay Group | 3 | 2027-01-20T09:51 | N | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 128 | Seasalt Cornwall | 3 | 2027-01-20T10:33 | N | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 129 | White Stuff | 3 | 2027-01-20T11:19 | N | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 130 | JoJo Maman Bébé | 3 | 2027-01-05T10:37 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 131 | Deux par Deux | 3 | 2027-01-05T16:16 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 132 | Janie and Jack | 3 | 2027-01-18T18:29 | N | Y | INVALID SEND WINDOW | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 135 | SiATEX (BD) Ltd | 2 | 2026-12-20T04:00 | N | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 136 | Ehsan Garments and Moonlight Garments (Khaled Group) | 2 | 2026-12-20T04:00 | N | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 137 | Warptex Bangladesh Ltd | 2 | 2026-12-20T04:00 | N | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 139 | Lager 157 | 2 | 2027-01-05T09:41 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 140 | Lager 157 | 3 | 2027-01-19T10:06 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 142 | PME Legend (Just Brands) | 2 | 2027-01-05T10:22 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 143 | PME Legend (Just Brands) | 3 | 2027-01-19T09:28 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 145 | MAC Jeans (MAC Mode GmbH & Co. KGaA) | 2 | 2027-01-06T09:09 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 146 | MAC Jeans (MAC Mode GmbH & Co. KGaA) | 3 | 2027-01-20T09:53 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 148 | MR MARVIS | 2 | 2027-01-06T09:46 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 149 | MR MARVIS | 3 | 2027-01-20T10:17 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 151 | Nudie Jeans | 2 | 2027-01-05T09:03 | Y | N | OK | OK | UNVERIFIED |
| 152 | Nudie Jeans | 3 | 2027-01-20T09:21 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 154 | FatFace | 2 | 2027-01-06T11:12 | Y | N | OK | OK | UNVERIFIED |
| 155 | FatFace | 3 | 2027-01-19T10:44 | Y | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 157 | Mayoral | greeting | 2026-12-21T04:15 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 158 | SDV Partners (SDV Trading Dhaka) | greeting | 2026-12-21T04:55 | N | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 159 | Molis & Co | greeting | 2026-12-21T09:20 | N | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 160 | Quelton | greeting | 2026-12-21T09:50 | N | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 161 | JoJo Maman Bébé | 2 | 2026-12-21T10:52 | N | Y | UNVERIFIED (no zone) | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 162 | Deux par Deux | 2 | 2026-12-21T15:08 | N | Y | UNVERIFIED (no zone) | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 163 | Lager 157 | 1 | 2026-12-21T09:14 | N | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 164 | PME Legend (Just Brands) | 1 | 2026-12-21T09:37 | N | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 165 | MR MARVIS | 1 | 2026-12-21T09:52 | N | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 166 | MAC Jeans (MAC Mode GmbH & Co. KGaA) | 1 | 2026-12-21T10:03 | N | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 167 | Nudie Jeans | 1 | 2026-12-21T10:24 | N | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 168 | FatFace | 1 | 2026-12-21T10:31 | N | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 170 | Betty Barclay Group | 2 | 2027-01-08T09:09 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 171 | MAC Jeans (MAC Mode GmbH & Co. KGaA) | 2 | 2027-01-08T09:09 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 172 | Oui (Oui Gruppe GmbH & Co. KG) | 2 | 2027-01-08T10:21 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 173 | Janie and Jack | 3 | 2027-01-20T18:29 | N | Y | INVALID SEND WINDOW | OK | DUPLICATE (superseded; hidden by skip list) |
| 174 | Destination XL Group (DXL Big + Tall) | 3 | 2027-01-20T15:31 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 175 | GALLS LLC | 3 | 2027-01-20T16:02 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 176 | J.Jill Inc. | 3 | 2027-01-20T16:24 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 177 | DUER (Duer Performance Inc.) | 3 | 2027-01-19T19:06 | N | N | INVALID SEND WINDOW | OK | MISSING APPROVAL EVIDENCE |
| 178 | Faherty Brand | 3 | 2027-01-20T15:57 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 179 | La Maison Simons | 3 | 2027-01-20T15:38 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 180 | Quince (Last Brand Inc.) | 3 | 2027-01-20T05:41 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 181 | Vineyard Vines | 3 | 2027-01-20T15:09 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 182 | Caulfeild Apparel Group (HANK.) | 3 | 2027-01-19T15:12 | N | Y | UNVERIFIED (no zone) | UNVERIFIED (no zone) | DUPLICATE (superseded; hidden by skip list) |
| 183 | Mayoral | greeting | 2026-12-17T04:15 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 184 | Jigsaw | 3 | 2027-01-19T10:42 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 185 | ME+EM | 3 | 2027-01-19T11:08 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 186 | Hush | 3 | 2027-01-19T11:27 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 187 | Oui (Oui Gruppe GmbH & Co. KG) | 3 | 2027-01-20T09:14 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 188 | Betty Barclay Group | 3 | 2027-01-20T09:51 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 189 | Seasalt Cornwall | 3 | 2027-01-20T10:33 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 190 | White Stuff | 3 | 2027-01-20T11:19 | N | N | UNVERIFIED (no zone) | UNVERIFIED (no zone) | MISSING APPROVAL EVIDENCE |
| 191 | SiATEX | 2 | 2026-12-20T04:00 | N | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 192 | Ehsan/Moonlight | 2 | 2026-12-20T04:00 | N | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 193 | Warptex | 2 | 2026-12-20T04:00 | N | Y | OK | HOLIDAY CONFLICT | DUPLICATE (superseded; hidden by skip list) |
| 194 | Lager 157 | 3 | 2027-01-19T10:06 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 195 | PME Legend | 3 | 2027-01-19T09:28 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 196 | MAC Jeans | 3 | 2027-01-20T09:53 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 197 | MR MARVIS | 3 | 2027-01-20T10:17 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 198 | Nudie Jeans | 3 | 2027-01-20T09:21 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 199 | FatFace | 3 | 2027-01-19T10:44 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 200 | Janie and Jack | 3 | 2027-01-20T18:29 | N | N | INVALID SEND WINDOW | OK | MISSING APPROVAL EVIDENCE |
| 201 | DXL | 3 | 2027-01-20T15:31 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 202 | GALLS | 3 | 2027-01-20T16:02 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 203 | J.Jill | 3 | 2027-01-20T16:24 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 204 | Mayoral | UNKNOWN(followup) | 2026-12-28T04:00 | N | N |  |  | MISSING APPROVAL EVIDENCE |
| 205 | Wax London | 3 | 2027-01-06T10:38 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 206 | Universal Works | 3 | 2027-01-06T10:52 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 207 | SiATEX | 2 | 2026-12-21T04:00 | N | N | OK | HOLIDAY CONFLICT | MISSING APPROVAL EVIDENCE |
| 208 | Ehsan/Moonlight | 2 | 2026-12-21T04:00 | N | N | OK | HOLIDAY CONFLICT | MISSING APPROVAL EVIDENCE |
| 209 | Warptex | 2 | 2026-12-21T04:00 | N | N | OK | HOLIDAY CONFLICT | MISSING APPROVAL EVIDENCE |
| 210 | Paul Fredrick | 2 | 2026-12-17T15:20 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 211 | DUER | 1 | 2026-12-17T18:17 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 212 | Faherty | 1 | 2026-12-17T15:41 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 213 | Simons | 1 | 2026-12-17T16:13 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 214 | GALLS | 1 | 2026-12-17T16:09 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 215 | Vineyard Vines | 1 | 2026-12-17T15:52 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 216 | J.Jill | 1 | 2026-12-17T15:33 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 217 | Lager 157 | 1 | 2026-12-17T09:14 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 218 | PME Legend | 1 | 2026-12-17T09:37 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 219 | MAC Jeans | 1 | 2026-12-17T10:03 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 220 | MR MARVIS | 1 | 2026-12-17T09:52 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 221 | Nudie Jeans | 1 | 2026-12-17T10:24 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 222 | FatFace | 1 | 2026-12-17T10:31 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 224 | Faherty | 2 | 2027-01-06T15:14 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 225 | Simons | 2 | 2027-01-05T15:26 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 226 | GALLS | 2 | 2027-01-06T16:21 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 227 | J.Jill | 2 | 2027-01-06T15:48 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 228 | Lager 157 | 2 | 2027-01-05T09:41 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 229 | PME Legend | 2 | 2027-01-05T10:22 | N | Y | OK | OK | DUPLICATE (superseded; hidden by skip list) |
| 230 | MR MARVIS | 2 | 2027-01-06T09:46 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 231 | MAC Jeans | 2 | 2027-01-08T09:09 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 232 | Faherty | 3 | 2027-01-20T15:57 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 234 | GALLS | 3 | 2027-01-20T16:02 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 235 | J.Jill | 3 | 2027-01-20T16:24 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 236 | PME Legend | 1 | 2026-12-17T09:37 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 237 | PME Legend | 2 | 2027-01-05T10:22 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
| 238 | PME Legend | 3 | 2027-01-19T09:28 | N | N | OK | OK | MISSING APPROVAL EVIDENCE |
