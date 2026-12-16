# H. Limit-impact audit, 146 approved rows (16 Dec 2026)

Status: PARTIALLY VERIFIED. Counts are from the live approved rows (queried earlier) and the reconciliation in `A_CONTACT_HISTORY_RECONCILIATION_146.md`. Company keys are approximate, see caveats.

## Proposed provisional limits (Soliman, 16 Dec 2026)
- Company: at most 2 emails per rolling 7 days.
- Contact: at most 3 emails in total.
- Minimum 5 days between cold follow-ups. Greetings and genuine replies are exempt (decision 4).

## Effect on the 146 approved rows
- Companies: 42 company keys (approximate).
- Companies with more than 2 rows: 31. All of those rows would be deferred or blocked by the 2-per-7-days limit if sent in one week, and rows dated after the first two are blocked.
- Rows that exceed the contact limit of 3 for one email: 16 company keys. Most are duplicate rows for one email and step, not a real send count. Example: PME Legend has 9 rows for one email address.
- Real send history against these limits (sent table, 16 Dec): the largest number of sends to one company in 7 days is 2, and the largest per contact is 3 (Lucy & Yak). So the limits would not have blocked any past send. They would block the planned backlog.

## Company-by-company (approximate keys)
| Company (key) | Rows | Distinct emails | Max rows for one email | Company limit 2/7d | Contact limit 3 | History sources |
|---|---|---|---|---|---|---|
| pme legend | 9 | 1 | 9 | BINDS (9 rows > 2) | BINDS | NO_HISTORY_FOUND |
| mac jeans | 7 | 1 | 7 | BINDS (7 rows > 2) | BINDS | NO_HISTORY_FOUND |
| lager 157 | 6 | 1 | 6 | BINDS (6 rows > 2) | BINDS | NO_HISTORY_FOUND |
| mayoral | 6 | 1 | 6 | BINDS (6 rows > 2) | BINDS | SENT_HISTORY_ONLY |
| mr marvis | 6 | 1 | 6 | BINDS (6 rows > 2) | BINDS | NO_HISTORY_FOUND |
| fatface | 5 | 1 | 5 | BINDS (5 rows > 2) | BINDS | NO_HISTORY_FOUND |
| janie and jack | 5 | 1 | 5 | BINDS (5 rows > 2) | BINDS | SENT_HISTORY_ONLY |
| nudie jeans | 5 | 1 | 5 | BINDS (5 rows > 2) | BINDS | NO_HISTORY_FOUND |
| betty barclay group | 4 | 1 | 4 | BINDS (4 rows > 2) | BINDS | SENT_HISTORY_ONLY |
| caulfeild apparel group | 4 | 1 | 4 | BINDS (4 rows > 2) | BINDS | EXCEL_DATED_CONTACT |
| duer | 4 | 1 | 4 | BINDS (4 rows > 2) | BINDS | NO_HISTORY_FOUND |
| galls | 4 | 1 | 4 | BINDS (4 rows > 2) | BINDS | NO_HISTORY_FOUND |
| j jill | 4 | 1 | 4 | BINDS (4 rows > 2) | BINDS | NO_HISTORY_FOUND |
| oui | 4 | 1 | 4 | BINDS (4 rows > 2) | BINDS | SENT_HISTORY_ONLY |
| siatex | 4 | 1 | 4 | BINDS (4 rows > 2) | BINDS | SENT_HISTORY_ONLY |
| vineyard vines | 4 | 1 | 4 | BINDS (4 rows > 2) | BINDS | NO_HISTORY_FOUND |
| destination xl group | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | NO_HISTORY_FOUND |
| deux par deux | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | SENT_HISTORY_ONLY |
| faherty | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | NO_HISTORY_FOUND |
| faherty brand | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | NO_HISTORY_FOUND |
| galls llc | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | NO_HISTORY_FOUND |
| hush | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | SENT_HISTORY_ONLY |
| j jill inc | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | NO_HISTORY_FOUND |
| jigsaw | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | SENT_HISTORY_ONLY |
| jojo maman bébé | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | SENT_HISTORY_ONLY |
| la maison simons | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | NO_HISTORY_FOUND |
| me em | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | SENT_HISTORY_ONLY |
| molis co | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | EXCEL_DATED_CONTACT |
| quince | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | SENT_HISTORY_ONLY |
| seasalt cornwall | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | SENT_HISTORY_ONLY |
| white stuff | 3 | 1 | 3 | BINDS (3 rows > 2) | ok | SENT_HISTORY_ONLY |
| ehsan garments and moonlight garments | 2 | 1 | 2 | ok | ok | SENT_HISTORY_ONLY |
| ehsan moonlight | 2 | 1 | 2 | ok | ok | SENT_HISTORY_ONLY |
| quelton | 2 | 1 | 2 | ok | ok | NO_HISTORY_FOUND |
| sdv partners | 2 | 1 | 2 | ok | ok | EXCEL_DATED_CONTACT |
| simons | 2 | 1 | 2 | ok | ok | NO_HISTORY_FOUND |
| universal works | 2 | 1 | 2 | ok | ok | SENT_HISTORY_ONLY |
| warptex | 2 | 1 | 2 | ok | ok | SENT_HISTORY_ONLY |
| warptex bangladesh ltd | 2 | 1 | 2 | ok | ok | SENT_HISTORY_ONLY |
| wax london | 2 | 1 | 2 | ok | ok | SENT_HISTORY_ONLY |
| dxl | 1 | 1 | 1 | ok | ok | NO_HISTORY_FOUND |
| paul fredrick | 1 | 1 | 1 | ok | ok | EXCEL_DATED_CONTACT |

## Caveats
1. Keys are approximate. "DXL" and "Destination XL Group" are one company but two keys. "GALLS" and "GALLS LLC", "Faherty" and "Faherty Brand", "Simons" and "La Maison Simons", "J.Jill" and "J.Jill Inc.", and "Warptex" and "Warptex Bangladesh Ltd" are also split. Soliman must confirm the merges before the limits are applied. Merging them would increase the counts shown.
2. Many rows are duplicate rows for one email and one step. Removing duplicates would reduce row counts, but that is a change to outbox rows, which is not authorised.
3. A company with no history (NO_HISTORY_FOUND) is blocked regardless of the limits.
4. Rows whose history is only in the Excel are duplicates (blocked), so their limit counts do not matter.
