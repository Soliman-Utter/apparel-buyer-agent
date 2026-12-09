---
description: Find real apparel buyers, verify contacts, and draft outreach. Usage: /find-buyers <segment> | <countries> | <count> [| credits=N] [| gmail_drafts=yes]
argument-hint: denim brands | USA, Canada | 20 | credits=50
---

Run the apparel buyer pipeline for: **$ARGUMENTS**

Defaults if missing: segment = all products in buyer-profile.md, countries = all target markets,
count = 20 companies, credits = 50, gmail_drafts = no.

Steps (follow CLAUDE.md hard rules):
1. Read `buyer-profile.md`, `data/buyers.csv`, `data/do-not-contact.csv`. If the "About us"
   section still has `<...>` placeholders, warn me and continue (outreach will use placeholders).
2. Delegate to the **buyer-researcher** subagent with the segment, countries and count.
3. Show me the top companies and wait only if fewer than 5 qualified; otherwise continue.
4. Delegate to the **contact-finder** subagent with the companies file and the credit budget.
5. Delegate to the **outreach-writer** subagent with the contacts file.
6. Append new qualified rows to `data/buyers.csv` (status=drafted, next_action_date=today).
7. Write `reports/run-<date>.md` and give me: table of Tier A buyers (company, country, contact,
   title, signal), counts, credits used, and where the drafts are.
