---
description: The automatic daily job. Finds new buyers, writes drafts to the n8n outbox, and reports hot buyers.
---

Today's segment rotates by weekday (use today's weekday in Asia/Dhaka):
- Mon: chino & twill trousers (casual brands + twill work/uniform trousers) | USA, Canada
- Tue: denim jeans & bottoms, corduroy | Germany, UK, Netherlands, France, Nordics
- Wed: children's woven | USA, Canada, UK
- Thu: denim, chinos, woven jackets | Japan, South Korea
- Fri: women's woven & woven jackets | Germany, UK, Netherlands, Poland, Spain, Italy

1. Run /find-buyers for today's segment with 15 companies and **credits=20** (hard limit).
   Since nobody is watching, do not stop to ask: if credits run out, stop and report.
2. Before adding outbox rows, run `python3 scripts/send_slot.py check` on the new drafts; no row may
   land on a buyer holiday, the 1st working day after one, or 21 Dec to 2 Jan (see CLAUDE.md, Send schedule).
3. Run /hot-buyers.
4. Commit the changed files (data/, drafts/, reports/, scripts/) and push to the current branch.
5. Finish with a short summary: new drafts waiting for approval in buyer_outreach_outbox,
   hot buyers today (company, what they want), credits used, any errors.
