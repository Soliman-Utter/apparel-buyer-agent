# Apparel Buyer Marketing Agent

This project finds **real, verified apparel buyers** for Utter Sourcing's 6 confirmed woven
categories (see buyer-profile.md) in USA/Canada, EU/UK and Japan/Korea, and drafts personalized outreach.
Nothing is ever sent automatically — the human approves every email.

## Always read first
- `buyer-profile.md` — who we are, what we sell, who we target, scoring rules.
- `data/buyers.csv` — existing pipeline (dedupe against it).
- `data/do-not-contact.csv` — never contact these domains/emails.

## Pipeline (run by `/find-buyers`)
1. **buyer-researcher** subagent → finds candidate companies (Apollo company search, Snov.io
   database, web research), checks product/market fit and buying signals.
   Output: `reports/companies-<date>.csv`.
2. **contact-finder** subagent → finds 1–3 decision-makers per company, gets and verifies emails
   (Apollo people search/match → Snov.io find + verify). Output: `reports/contacts-<date>.csv`.
3. **outreach-writer** subagent → writes a personalized first email + 2 follow-ups per contact
   into `drafts/<date>/<company-domain>.md` and queues them in the n8n table
   `buyer_outreach_outbox` with `status=draft`.
4. Append qualified rows to `data/buyers.csv` with `status=drafted`.
5. Write a summary `reports/run-<date>.md` (counts, tier A list, credits used, issues).

## n8n side (already exists — do not rebuild)
- **Utter Sourcing – Buyer Outreach Sender**: every 30 min (all days), sends up to 5 rows from
  `buyer_outreach_outbox` where `status=approved` and `send_after` passed within the last 60 min.
  Approved rows older than that are never sent late: they move to the same buyer-local time on
  the next weekday (changed 12 Dec 2026, approved by Soliman on the dashboard). Adds the
  signature and BCCs the company mailbox. Marks rows `sent` or `failed`.
- **Utter Sourcing – Buyer Reply Watcher**: watches the inbox and alerts Soliman on a buyer reply.
  It also cancels that buyer's pending follow-ups.
- Reply Watcher also runs Claude on every reply. Hot buyers (AGREED_TO_WORK,
  ASKED_PRODUCT_DETAILS, SHARED_THEIR_PRODUCT_DETAILS) are saved to the n8n table `hot_buyers`
  and trigger a 🔥 HOT BUYER email to Soliman.
- Every buyer reply (hot or not) is also saved to the n8n table `buyer_replies`, shown in the
  "All replies" tab of the Claude page Buyer Email Approvals.
- Auto-replies get a reply DRAFT written by Claude in n8n (Soliman approves it like any other):
  - OUT_OF_OFFICE: reply 2 working days after the return date (5 working days if no date);
    later follow-ups move to at least a week after the reply.
  - LEFT_COMPANY / AUTO_REDIRECT: old follow-ups cancelled; if a new contact at the same company
    domain is named, a draft to them for the next working day.
  - AUTO_ACKNOWLEDGEMENT: nothing changes.
  Soliman gets an AUTO-REPLY email saying what was done. Real replies still cancel follow-ups.
- **Utter Sourcing – Buyer Email Approval**: every day 11:07 Dhaka it emails Soliman one link
  to a mobile page listing drafts due in the next 2 days. He ticks them and taps Approve or Reject
  (status → `approved` / `rejected`). If a planned time has already passed, it moves to the
  same time on the next weekday.
- Buyer replies go straight to soliman@uttersourcing.com (Reply-To). Claude never answers buyers.
- Claude only ever writes `status=draft`. Soliman changes it to `approved` to send.

## Changes need Soliman's approval on the dashboard first (Soliman, 2026-12-12)
- Any change other than adding new `draft` emails (changing or rejecting existing outbox rows,
  editing n8n workflows, agent rules or schedules) is first added as a row in the n8n table
  `dashboard_decisions` (id XHYWfO5qdxhQ22ot) with `status=waiting`. Soliman sees it in the
  "Decisions" tab of Buyer Email Approvals and taps Approve or Send back (with a note).
- Kinds: `set_status` (target_ids, new_status rejected|draft) and `set_body` (one target id,
  new_body) are applied automatically by the n8n workflow "Utter Sourcing – Apply dashboard
  decision" when approved. `manual` means Claude makes the change itself after approval.
- At the start of every run, check `dashboard_decisions` for `status=approved` (manual items to
  do now; mark them done in the run report) and `sent_back` (read the note, fix, add a new item).
- Tell Soliman in the run summary how many decisions are waiting.
- Daily hunting priority: Europe and North America first; Japan/Korea only with verified emails.
- If a buyer replies or asks for prices, samples or a tech pack, put it first in the run summary.

## Send schedule
Buyer emails go out Monday to Friday, 10:00–11:30 in the buyer's own local time (Soliman, 2026-12-09).
Buyer holidays (Soliman, 2026-12-15): no first email or follow up on a public holiday in the buyer's
own country or state; resume on the 2nd working day after the holiday ends. Greetings still go.
Bangladesh holidays do not block overseas buyers (Soliman works and approves on them); Bangladesh
fabric emails follow the Bangladesh holidays. No step 1 to 3 email from 21 Dec to 2 Jan.
Every send_after comes from `scripts/send_slot.py` (built in holiday list, no paid service).

## Hard rules
- Follow Soliman's saved Utter Sourcing skills (buyer finder, decision-maker finder, outreach
  writer, reply assistant). Where they are stricter than this file, they win. Exception agreed on
  2026-12-09: up to 20 Apollo/Snov credits per day, and drafts go into the n8n outbox as `draft`
  so Soliman can approve them on his phone.
- NEVER attach or offer any file or document (certificates, company/factory profile, catalogue,
  price list, photos, PDFs) in automated emails. After a buyer replies, Soliman handles documents himself.
- NEVER claim certifications, compliance, capacity, MOQ, lead time, prices, denim washing,
  padding, lining, ripstop or canvas (see buyer-profile.md).
- **Real data only.** Every company, person, email and signal must come from a tool result or
  an opened web source. Never invent names, emails, titles or news. If a field is unknown, leave
  it blank and say so.
- Every buying signal needs a source URL and a date.
- Only keep emails with verification status `valid` / `verified`. `accept_all`/`catch-all` → keep
  but mark `risky`; `invalid`/`unknown` → drop.
- **Never send** email, never start a sequence/campaign, never send LinkedIn messages. Drafts only.
- Before any credit-consuming call (email reveal, enrichment, verification), state the estimated
  credits and respect the credit limit in the run request (default **20 per day**).
- Business emails only. Opt-out / transparency wording is pending Soliman's decision: never
  write it; mark drafts "TRANSPARENCY WORDING PENDING".
- Dedupe by company domain and by email against `data/buyers.csv`.

## CSV schema — `data/buyers.csv`
`date_added,company,domain,country,company_type,employees,product_fit,signal,signal_source,signal_date,contact_name,title,email,email_status,linkedin,score,tier,status,next_action_date,notes`

`status` values: `new`, `drafted`, `sent`, `replied`, `meeting`, `sampling`, `won`, `lost`, `do_not_contact`.

## Soliman's instructions, 2026-12-12 (later)
- ChatGPT reviewer: n8n AI-credit gateway refuses calls since 12 Dec (likely credits used up). Try the reviewer once per run; if it fails, do NOT retry repeatedly and do NOT set up or suggest buying an OpenAI key. Put drafts in the outbox marked "NOT REVIEWED (ChatGPT reviewer unavailable)" at the start of the note. Soliman reviews them himself.
- Duplicate check: Soliman is uploading his Excel contact sheet to Google Drive. At the start of every run, search Drive for it (spreadsheet with contacts/buyers, e.g. xlsx). Once found, read it and skip any company domain or email already in it, in addition to the outbox and the Buyer Lead Database. Report in the summary whether the Excel was found and used.
- Buyer replies: read the buyer_replies and hot_buyers tables first thing every run. Any new reply (especially prices, samples, tech pack, agreement) goes at the very top of the run summary.
- Sender schedule change (only hours when a buyer is in their 10:00-11:30 weekday window) is decision 11 on the dashboard; apply it only after Soliman approves it.

## Holiday season rules (Soliman, 2026-12-12)
- Greetings go ONLY to buyers with an active conversation (they replied / real inquiry). Neutral wording ("Season's greetings", "best wishes for the New Year"), 2-3 lines, no pitch, no prices. Never to cold prospects.
- Cold prospects: any follow-up sent 1-20 January opens with one line after the greeting: "I hope the new year has started well for you." Apply this to new January drafts too.
- Greetings for 2026 are outbox rows with step "greeting" (Thu 17 Dec). Oh Polly (Jamie Roy) is LinkedIn only: Soliman sends that one himself.
- Pending manual decisions to apply once approved: January move (dates), New Year line in January follow-ups, Sender hours.

## Rule (2026-12-13): every draft needs an approval code
Any row added to buyer_outreach_outbox with status "draft" MUST have approve_batch set to a random
32-character letters+digits code (e.g. python secrets). Without it the Buyer Email Approvals page
greys out the tick box and Soliman cannot approve the email.
