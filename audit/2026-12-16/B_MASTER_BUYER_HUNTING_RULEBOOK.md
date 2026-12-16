# B. Master buyer-hunting rulebook (PROPOSED — needs Soliman's approval)

Status: **PROPOSED.** This consolidates the rules in CLAUDE.md, buyer-profile.md, the subagent files and the live task prompts. Where sources conflict, the conflict is listed, not resolved. Nothing here changes live behaviour until approved.

## 1. Positioning (use exactly)
- Utter Sourcing is an apparel sourcing and production partner based in Dhaka, Bangladesh, coordinating woven-garment production through partner factories. Its China office supports fabric sourcing, fabric development and quality control. Its Portugal office does marketing only. Utter does not own the partner factories. Source: buyer-profile.md, CLAUDE.md.
- Never call Utter a "buying house" or an importer of record.

## 2. Offered categories (only these)
Denim jeans and bottoms; chino and twill trousers (including twill work trousers, never canvas or ripstop); corduroy; woven jackets (no padded or lined); women's woven (no dresses); children's woven. Source: buyer-profile.md.

## 3. Never claim (unless Soliman provides documents)
Certifications or audit status; capacity; MOQ; lead time; prices or costing; denim washing; padding, lining, ripstop, canvas; GOTS; factory ownership. Source: CLAUDE.md, buyer-profile.md.
- **Conflict:** the fabric sales task states MOQ and lead time. Needs Soliman's confirmation before any fabric email uses them.

## 4. Markets and priority
Europe first, then USA and Canada, then Japan and Korea (Japan and Korea only with verified emails). Source: CLAUDE.md, daily-run prompt.

## 5. Targets, sizes, titles
Target types and size filter (20–5,000 employees or revenue ≥ USD 5M) and title priority: buyer-profile.md. Maximum one primary and one backup contact per company (Skill 03 rule, daily-run prompt).

## 6. Scoring
Product fit 0–30, market 0–15, size 0–15, contact 0–20, buying signal 0–20. Keep score ≥ 60; Tier A ≥ 80. Do not change recorded scores retrospectively. Source: buyer-profile.md.

## 7. Evidence
- Every company, person, email and signal must come from a tool result or an opened source. Unknown fields are left blank and stated.
- Every buying signal needs a source URL and a date. Signals seen only in search snippets are labelled as such.
- Verified email status `valid` or `verified` only. Catch-all: keep but mark `risky` and do not email without Soliman's approval (wording conflict in A).

## 8. Duplicate checks (all of these, before any draft)
1. Company name and domain (normalised, parent and trading names checked).
2. Contact name and business email (normalised).
3. LinkedIn URL.
4. Outbox: any row for the company that is not cancelled or rejected (including `held` and `approved`).
5. `data/buyers.csv`.
6. `data/do-not-contact.csv` and the live suppression list (**the live list does not exist yet; see E**).
7. The Excel contact history in Drive (search, read all sheets, match by company, domain and email).
8. Buyer replies: `buyer_replies` and `hot_buyers` tables.
If any check cannot be completed, mark the company UNRECONCILED and block outreach. Do not clear the block automatically. Source: daily-run prompt, audit brief.

## 9. Sequence rules
- Four emails per contact in total. Seven-day spacing between steps. Never reset counts. Source: CLAUDE.md, audit brief.
- No repeat question or sentence in any follow-up. Each follow-up asks something new or is not written. Source: daily-run prompt step 4.
- Any buyer reply stops that buyer's follow-ups. Source: CLAUDE.md.

## 10. Send timing
- Monday to Friday, 10:00 to 11:29 buyer local time. The Sender cadence is every 30 minutes.
- Buyer holidays: no step 1–3 email on a public holiday in the buyer's country (or region when known). Resume on the second working day after the holiday ends. Greetings are not blocked.
- No step 1–3 email from 21 Dec to 2 Jan.
- Bangladesh holidays apply only to Bangladesh fabric buyers.
- Use `scripts/send_slot.py` for every new draft time, and run `check` on all rows before queueing.
- **Conflict:** daily-run prompt says 10:35–11:00. Pending decision 11.

## 11. Greetings
Greetings go only to buyers with an active conversation (replied or real inquiry). Neutral wording, two or three lines, no pitch, no prices. Never to cold prospects. Source: CLAUDE.md holiday rules.

## 12. Cold-prospect January line
Any follow-up to a cold prospect sent 1–20 January opens with: "I hope the new year has started well for you." Source: CLAUDE.md.

## 13. Drafting rules
- 70–120 words for the first email; follow-ups shorter. Plain text. No bold, bullets, emojis, exclamation marks, or dashes used as punctuation.
- No attachments and no offer of documents in any automated email. Soliman handles documents after a reply.
- No prices, samples, meetings or calls in a first email.
- No sign-off or signature in the body (the Sender adds it).
- Transparency or opt-out wording: **pending Soliman's decision.** Mark drafts TRANSPARENCY WORDING PENDING. Do not write opt-out wording.

## 14. Review and approval
- Drafts are written only with `status=draft`. Only Soliman sets `approved`.
- Every draft row needs an `approve_batch` code (32 letters or digits). Source: CLAUDE.md, 13 Dec rule.
- Review: the ChatGPT reviewer is down (502 since 12 Dec). Do not retry repeatedly. Mark drafts `NOT REVIEWED (ChatGPT reviewer unavailable)`. The automated "Claude check" is an additional check, not a human review.
- The automation never approves its own messages.

## 15. Credits
At most 20 Apollo/Snov credits per day, each spend stated before it happens. Research tasks spend no credits. Source: CLAUDE.md. **Conflict:** the research task prompt says zero credits, the daily run says 20.

## 16. Data handling
Personal data (names, emails, LinkedIn URLs) is kept only where needed for outreach. Do not copy the Excel contact history into the repo. Company names and skip reasons may appear in reports. See E.

## 17. Replies and escalation
- Buyer replies, RFQs, tech packs, samples, pricing questions go to the top of the run summary and are handed to Soliman. Claude never answers a buyer.
- Negotiation, costing and commercial decisions stay with Soliman.
