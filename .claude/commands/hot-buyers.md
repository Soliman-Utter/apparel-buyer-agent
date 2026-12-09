---
description: Report hot buyers (agreed to work, asked for product details, or shared their product details) and prepare answers. Never sends.
---

1. Read the n8n data table `hot_buyers` (find it with search_data_tables, read with
   get_data_table_rows). Focus on rows with `status=new`, newest first.
2. For each hot buyer give: company, contact, category, what they want (products, quantity,
   target price, questions), and the suggested next step.
3. Draft a reply for each one into `drafts/hot/<date>/<domain>.md`. Follow Soliman's saved Buyer Reply &
   Negotiation rules: never quote or commit; certifications, MOQ, price, lead time, capacity and
   unconfirmed capabilities → [SOLIMAN TO CONFIRM: ...].
   No signature (Soliman replies personally from his mailbox). If the buyer asks for certificates,
   a profile or other documents, note it as [SOLIMAN TO SEND: ...]; never attach or invent them.
4. Update `data/buyers.csv` status to `replied` (or `meeting`/`sampling` when that fits).
5. Write `reports/hot-buyers-<date>.md` with a table and the counts by category, and show it to me.
Do not change `hot_buyers.status` — Soliman sets it to `handled` himself.
