---
description: Review the buyer pipeline, check replies in Gmail, and draft due follow-ups. Never sends.
---

1. Read `data/buyers.csv`. Find rows with status `sent` whose `next_action_date` ≤ today.
2. Search Gmail for replies from each contact's email/domain since the send date.
   - Reply found → set status `replied`, summarize the reply, draft a response (answer
     MOQ/price/lead-time questions only with facts from buyer-profile.md; otherwise ask me).
   - "Not interested / unsubscribe" → status `do_not_contact`, add to `data/do-not-contact.csv`.
   - No reply → draft the next follow-up from `drafts/`, set next_action_date +6 days.
     After follow-up 2 with no reply, set status `lost` (nurture in 90 days).
3. Save drafts as Gmail drafts if I said `gmail_drafts=yes`. Never send.
4. Give me a short pipeline report: counts per status, replies to handle today, hot leads.
