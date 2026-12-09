# Utter Sourcing – Buyer Email Approval & Follow-up Dashboard (Phase 1)

A private, phone-first dashboard where Soliman approves every buyer email and tracks follow-ups.
Built from `BuyerCRMDashboard_ClaudeCodeInstructions_2026-12-09_V2.md`.
The look is borrowed from a reference reel: a dark-green sidebar, soft cards, kanban columns, an inbox-style split view and confirmation pop-ups.

**Phase 1 uses invented demo data only.** A yellow DEMO DATA badge is always visible.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
```

It runs locally for free. It is **not deployed**. Hosting is Soliman's decision for Phase 3.

## Screens

| Screen | What it does |
|---|---|
| **Today** | Greeting and 5 counters: waiting for approval, needs correction, approved and ready to send, follow-ups due, new replies. Also a "Due today" strip, an "emails marked sent" mini chart, and the email-flow kanban (draft ready → ChatGPT reviewed → awaiting approval → approved to send → sent → replied). |
| **Approvals** | A list with search and filters (All / First email / Follow-up / Buyer reply / Needs correction / Approved – to send). The right panel shows the buyer, the full email exactly as it will be sent with the signature, the ChatGPT review, the contact history with an "emails sent: x of 4" count, the suggested send window in the buyer's local time and in Dhaka time, and the version history. Buttons: **Approve / Needs correction / Reject / Check with ChatGPT** (off by default), and after approval **Copy email / Mark as sent**. |
| **Follow-ups** | Every contacted buyer, with the next follow-up date coloured green, amber, red or grey. **Prepare follow-up drafts** only adds drafts to Approvals. |
| **Buyers** | Search plus filters for country, category, stage and fit score. Each buyer opens a profile drawer with the full email timeline. |
| **History** | Every decision in Dhaka time. Can be filtered and exported to CSV (downloaded in the browser). |
| **Settings** | Follow-up interval (a **placeholder of 7 days until Soliman confirms it**), send-window advice (10:30–11:30), the ChatGPT review switch (off), dark mode and a demo reset. |

## Rules the code follows

- **Approval is tied to one exact version.** Approving records the item's `content_fingerprint` (a hash of recipient, subject, body and version) and its `version`. "Mark as sent" only works while both still match.
- **Needs correction** requires a note and creates the next version (V+1). Any earlier approval is cleared.
- **Follow-up drafts stop** when the buyer has replied, after 2 follow-ups, or at 4 emails in total (earlier outreach counts). Buyers with no verified email, or with a draft already open, are skipped. The pop-up says how many were skipped and why.
- **Every decision asks for confirmation once.** The confirm button locks after the first tap, so a double tap cannot record twice. This was tested.

## Safety rules (from the instructions)

1. **Manual sending only.** Nothing here sends, schedules, queues or forwards an email or LinkedIn message. Approve only records a decision. Soliman sends from soliman@uttersourcing.com himself, then presses **Mark as sent**.
2. **No live systems are touched.** No n8n workflow, data table, Buyer Lead Database sheet or mailbox is read or changed.
3. **No paid usage.** There are no ChatGPT, OpenAI, n8n Gateway, Apollo or Snov.io calls. "Check with ChatGPT" is disabled ("Review budget not approved") until it is switched on in Settings. Even when it is on, Phase 1 only shows a notice.
4. **Phase 1 uses synthetic demo data.** Every company and person name is invented and ends in "(Demo)", and every email address uses the reserved `.example` domain.
5. Demo email text contains no pricing, MOQ, capacity, lead time, certification claims or factory contact details.
6. All machine-readable keys and statuses are lowercase snake_case (see `src/types.ts`).
7. There are no credentials in the code. `.env.example` only holds placeholders, and Phase 1 reads no environment variables.

### Send/network check (Definition of done)

`grep -rniF` over `src/`, run on 2026-12-09:

| Pattern | Matches |
|---|---|
| `smtp` | 0 |
| `sendMail` | 0 |
| `nodemailer` | 0 |
| `fetch(` | 0 |
| `XMLHttpRequest`, `axios`, `WebSocket`, `sendBeacon`, `EventSource` | 0 |
| `send` (whole word) | 21 lines. All are labels, comments or the status name `approved_to_send`. None is code that sends anything. |

Decisions are stored in this browser only (`localStorage`, key `utter_buyer_dashboard_demo_v1`).

## Folder structure

```
src/
  types.ts              data model (buyer, approval_item, decision_log, …)
  store.tsx             state, decision rules (approve / correction / reject / mark sent / prepare follow-ups)
  nav.ts                screen navigation types
  data/demo.ts          synthetic demo data
  data/source.ts        DataSource interface (Phase 2 can add a read-only source here)
  lib/followup.ts       follow-up timing and stop rules
  lib/time.ts           Dhaka time, buyer time zones, send-window advice
  lib/utils.ts          fingerprint hash, labels, helpers
  components/           layout (sidebar, bottom tabs, top bar), chips, toast, ui/ (button, dialog, cards)
  screens/              Today, Approvals, FollowUps, Buyers, History, Settings
screenshots/            Phase 1 screenshots at 1440px and 390px
```

## Phases

- **Phase 1 (this build):** full UI with demo data.
- **Phase 2, only after Soliman approves:** read-only data from the existing n8n tables, through a read-only webhook or a CSV export. Decisions still stay local, with no write-back.
- **Phase 3, only after separate approval:** login protection, decision write-back and hosting.

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, lucide-react, Recharts and Radix Dialog. The UI components are written in the shadcn/ui pattern (cva + Tailwind) in `src/components/ui/`; the shadcn CLI was not used.
