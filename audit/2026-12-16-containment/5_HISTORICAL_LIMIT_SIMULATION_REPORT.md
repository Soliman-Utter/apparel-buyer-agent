# 5. Historical limit simulation report (16 Dec 2026)

Data: 36 real sends (status=sent, excluding 2 test rows), read from the live table, and the 69 unskipped approved rows. Simulation replays the rows in time order, counting only earlier accepted sends.

Limitations (important):
- 36 sends is a small sample. Failed, held, rejected and draft rows were not included.
- Step labels in the history are inconsistent: "Email 2 (follow-up) v2", "re-introduction", "reply-not-interested" and others. Those map to "unknown" and are treated as steps for spacing.
- Country and time zone are not in the table; time zone affects no limit here, only the send window.

## 5.1 Facts observed in the real history
- Maximum sends to one company in any 7-day window: 2 (history alone and history plus schedule).
- Maximum sends to one contact: 3 (Lucy & Yak, Cordelia Harper-Masters).
- Same-contact gaps under 7 days in the history plus schedule: 6. Four are step 1 to step 2 at exactly 6 days (SiATEX, Warptex, Ehsan/Moonlight, Deux par Deux). One is a 1-day reply step; one is a 3-day greeting after a follow-up.

## 5.2 Grid (scheduled rows blocked of 69; history sends that would breach)
| Company per 7 days | Contact total | Spacing (days) | Scheduled rows blocked | History breaches |
|---|---|---|---|---|
| 1 | 2 | any | 26 to 29 | contact 1, company 1 |
| 1 | 3 | any | 5 | company 1 |
| 2 | 2 | any | 26 to 29 | contact 1 (+ spacing 1 at 3 to 7 days) |
| 2 | 3 | 0 | 0 | none |
| 2 | 3 | 3 | 0 | spacing 1 |
| 2 | 3 | 5 | 1 | spacing 1 |
| 2 | 3 | 7 | 5 | spacing 1 |
| 3 | 3 | 5 | 1 | spacing 1 |
| 3 | 4 | 7 | 5 | spacing 1 |

Rows blocked at spacing 7 (company 3, contact 4): 183 (greeting), 25, 207, 208, 209. Rows blocked at spacing 5: 183 only.

## 5.3 Recommendation (PROPOSED, needs your approval)
- Company: at most 2 sends per rolling 7 days. Evidence: real history never exceeds 2; limit 1 would block 26 to 29 rows.
- Contact: at most 3 sends in total, including greetings. Evidence: real history peaks at 3; limit 2 blocks 26 or more rows.
- Cold-step spacing: at least 5 days between step 1 and step 2, and between step 2 and 3. Evidence: at 7 days, the simulation blocks 4 scheduled step-2 rows (207 SiATEX, 208 Ehsan/Moonlight, 209 Warptex, 25 Deux par Deux) and the greeting 183. At 5 days it blocks only greeting 183, which the gate exempts from spacing, so 0 cold follow-ups are blocked.
- Exempt from spacing: greetings and replies (reply-type steps are a response to the buyer, not a cold follow-up).

## 5.4 Decision required
- DECISION REQUIRED: is the seven-day spacing an approved policy (from the original brief) or a draft? The brief said to respect seven-day spacing "where they remain the latest approved policy". No approved version was found in the documents read so far.
- The values above are NOT applied in production. They live in `config/sender_policy.json` and are used offline only.
