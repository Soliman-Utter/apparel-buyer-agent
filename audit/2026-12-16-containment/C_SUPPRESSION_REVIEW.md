# C. Suppression review (16 Dec 2026)

Status: PARTIALLY VERIFIED. Suppression is NOT complete, so the Sender's suppression check stays fail-closed (`SUPPRESSION LIST NOT VERIFIED`).

## Sources reviewed in this step
| Source | Read | Result |
|---|---|---|
| `data/do-not-contact.csv` | yes (earlier session) | Header only. No entries. |
| n8n `buyer_replies` (pH8E8lFHum9QeZpW) | yes, 16 Dec | 5 rows, listed below |
| n8n `hot_buyers` (63ZwwamqJiNcyWG2) | yes, 16 Dec | 0 rows |
| Excel contact history | yes, 16 Dec | Dated contacts for 10 approved rows; no opt-out column |
| Sent table (38 rows) | yes, 16 Dec | Sends and replies-by-email; no opt-out status recorded |
| `dashboard_decisions` (XHYWfO5qdxhQ22ot) | NOT read in this step | Unknown whether any opt-out or hold is recorded there |
| Buyer Lead Database sheet (1xwhnXpZ2Ecy4gVDS7S95Z2qqK6OrWlYotKpjDbTZddY) | NOT read in this step | Unknown |
| `data/buyers.csv` | NOT read in this step | Unknown |
| Gmail / inbox for opt-outs | NOT read (Reply Watcher is the source) | Unknown |

## Replies found (buyer_replies)
| Company | Category | What it says | Suppression effect |
|---|---|---|---|
| Janie and Jack | OUT_OF_OFFICE | Lily Mui on medical leave until 18 Dec; contact Tamika meanwhile. Reply draft planned for 22 Dec. | Not an opt-out. Five approved rows exist (ids 27, 121, 132, 173, 200). Hold these until Soliman decides. Tamika is a new contact that no source confirms. |
| Cotton Traders | OUT_OF_OFFICE | Danielle Adams, Buying Manager Womenswear, on a business trip, no return date. Reply draft planned for 21 Dec. | Not an opt-out. Not in the 146 rows. |
| Brax (Leineweber GmbH) | OTHER | Manfred Wienken confirms his role covers Raphaela trousers and asks "why are you asking?" | GENUINE REPLY, unanswered. Follow-ups must stop. Soliman must answer. Not in the 146 rows. |
| Kiabi (Bangladesh office) | NOT_INTERESTED | Arif Razzaque: the office has 50 sourcing staff and does not need support. | **Company-level suppression recommended** for kiabiasia.com. Not in the 146 rows. Needs Soliman's approval. |
| Intertex Milano (SUITS INC) | OTHER | Trade-fair promotion from a free mail account. Not a buyer. | Not a buyer. No suppression needed. |

## Gaps found
1. **No central suppression table exists.** `do-not-contact.csv` is empty, so no opt-out is recorded anywhere that the Sender reads.
2. **Kiabi's refusal is not recorded as suppression.** It is only in the reply table.
3. **Brax's genuine reply is not recorded as a stop.** The Sender only skips rows by ID. It does not stop follow-ups when a reply arrives.
4. **Janie and Jack has a reply-type row in the approved outbox** (`reply-out_of_office` in the step column, status approved, id 27). The reply-row rule (greetings and genuine replies are exempt from the cold spacing rule) does not cover auto-replies. It needs Soliman's decision.
5. **Excel duplicates are not suppression.** Ten approved rows duplicate dated Excel contacts. These are blocked by the duplicate check, not by suppression.

## Required before suppression can be declared complete
- Read `dashboard_decisions`, the Buyer Lead Database and `data/buyers.csv` for any opt-out, hold or "do not contact" note.
- Confirm with Soliman whether an opt-out or bounce list exists elsewhere.
- Add Kiabi as a company suppression, and Brax as a stop on follow-ups, only with Soliman's approval.

## Decision for Soliman
Approve company-level suppression for kiabiasia.com. Decide whether Brax's reply should stop follow-ups for Brax (the rule is that genuine replies stop follow-ups; this report recommends it, but does not apply it).
