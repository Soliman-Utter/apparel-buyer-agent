# A. Master system audit — Utter Sourcing buyer acquisition

Date: 16 Dec 2026 · Mode: read-only inventory, then safe changes on the dev branch only
Branch: `claude/dreamy-ramanujan-ouzdoo` (no changes to `main`, no changes to live systems)

## 1. What was checked and how

| Source | How checked | Result |
|---|---|---|
| Repo `CLAUDE.md`, `buyer-profile.md`, `README.md` | Read in full | VERIFIED present |
| Repo `.claude/agents/*` (3 subagents) and `.claude/commands/*` (4) | Read in full | VERIFIED |
| Repo `scripts/send_slot.py` | Read in full, ran it | VERIFIED; gaps found (see §4) |
| Repo `data/buyers.csv`, `data/do-not-contact.csv` | Read | `do-not-contact.csv` is header only (no entries) |
| Repo `reports/`, `drafts/` | Listed; latest run report read | VERIFIED |
| Repo `PROJECT_STATUS.md` | Searched repo and git history | **Not in repo.** Lives in Google Drive (see §3) |
| Skills 01–08 | Compared against the skill list | Only 7 of 8 found by name; **Skill 04 not found**. Skill file contents not reviewed in this pass |
| Scheduled tasks | `list_triggers` (read-only) | 8 enabled, 0 paused (see D) |
| n8n workflows | `search_workflows` (33) | 7 active (Sender, Reply Watcher, Buyer Email Approval, Apply dashboard decision, and 3 ChatGPT Reviewer workflows); the rest are TEST or inactive |
| n8n Sender workflow | `get_workflow_details` (read) | Read in full (see G) |
| n8n `buyer_outreach_outbox` | `get_data_table_rows` filtered to `approved` and `held` | 16 held rows read. Approved queue: **146 rows, 100 read** (the rest exceed the tool limit) |
| Google Drive | `search_files` (read-only) | Excel contact history found; project status and dashboard spec versions listed |
| Live approval page and Reply Watcher | Not exercised | Not tested (live tests would change live data, which is prohibited) |

No email was sent. No outbox row was changed. No task, schedule, workflow, credential or credit was touched. No Apollo or Snov call was made. ChatGPT Reviewer was not called (it has returned 502 errors since 12 Dec, and the rule is not to retry).

## 2. Current system (as found)

1. **Research and drafting**: two scheduled runs. The "Apparel buyer daily run" (weekdays 09:43 Dhaka) writes drafts into the n8n outbox. The "Buyer hunting daily run" (Sun–Thu 08:47 Dhaka) is described as research only, but also has a path that writes `approved` rows. The repo documents only the first one.
2. **Review**: an automated "Claude check before email approval" task runs 10:24 Dhaka and writes dashboard decisions. It replaces the ChatGPT review step, which is down. It is not documented in the repo.
3. **Human approval**: Soliman approves on the "Buyer Email Approvals" page or in the 11:07 Dhaka email. Dashboard decisions (`dashboard_decisions`) are applied by an n8n workflow.
4. **Sending**: the n8n "Buyer Outreach Sender" runs every 30 minutes, sends up to 5 `approved` rows, and adds the signature and BCC.
5. **Replies**: the n8n Reply Watcher (IMAP) alerts Soliman and cancels follow-ups. A separate Gmail-based "Buyer reply watch" also runs daily.
6. **Holiday timing**: `scripts/send_slot.py` computes `send_after` for new drafts. It is **not** used by the live Sender.

## 3. Authoritative-version conflicts (not silently resolved)

| Item | Version A | Version B | Status |
|---|---|---|---|
| Project status | `PROJECT_STATUS_2026-12-03_V12.md` (project folder, modified 8 Dec) | `PROJECT_STATUS_2026-12-08_V13_DRAFT-for-review.md` (root folder, DRAFT) | **Conflict, unresolved.** The daily run says "newest file without a date suffix is current", but every file has a date suffix. Soliman to name the current version |
| Approval dashboard spec | `ApprovalDashboard_BuildSpec_2026-12-08_V7.17.md` | `ApprovalDashboard_BuildSpec_2026-12-13_V7.22_PROPOSED.md` | **Conflict.** V7.22 is marked PROPOSED. The audit asks for versions after V7.22; none is adopted |
| Review step | CLAUDE.md: ChatGPT reviewer, otherwise flag `NOT REVIEWED` | Scheduled "Claude check" replaces it (15 Dec) | **Conflict.** The repo does not document the replacement |
| Send window | CLAUDE.md and `send_slot.py`: 10:00–11:29 buyer local | Buyer hunting run prompt: 10:35–11:00 | **Conflict.** Sender decision 11 (hours) is still pending |
| Credit limit | CLAUDE.md: 20 per day | Buyer hunting run: 0 credits | **Conflict between two live tasks** |
| Catch-all emails | CLAUDE.md: keep and mark `risky` | Contact-finder: keep as `catch-all`, do not email | Wording differs; behaviour is compatible |
| Step labels | `send_slot.py`: `1`, `2`, `3` | Outbox: `Email 2`, `Email 3`, `followup`, `reply-out_of_office`, `greeting` | **Conflict.** Labels are not normalised (fixed in the dev branch, see CH-002) |
| Commit target | Repo rule: dev branch only | Daily run prompt: "push to main" | **Conflict.** An automated run writes to the production branch |
| MOQ and lead time | Buyer profile: never claim without documents | Fabric sales task: "MOQ 3000 yards, lead time 7–15 days" | Different business line, but the figures need Soliman's confirmation |
| Greetings | CLAUDE.md: only to buyers with an active conversation | Outbox: 2–4 greeting rows per contact for several contacts | **Unverified.** Needs a per-contact check (see F) |
| Opt-out list | CLAUDE.md: never contact `do-not-contact` | File has no entries; no live suppression table | **Gap** (see E) |

## 4. Verified findings (priority order)

| ID | Severity | Finding | Evidence |
|---|---|---|---|
| F-01 | **Critical** | 68 of the 100 approved rows read are on the Sender's hard-coded ID skip list. They will never be sent, yet the dashboard still shows them as `approved`. The skip list is the only thing stopping duplicate sends for 29 (email, step) pairs | Sender workflow `neq id` filters; outbox analysis |
| F-02 | **Critical** | Research task "Buyer hunting daily run" is active and has write and send-capable connectors, including n8n, Microsoft 365 (incl. send mail), Snov (incl. LinkedIn send and campaigns) and Apollo. Its prompt contains a path that adds `approved` rows | `list_triggers`; prompt text. Violates the least-privilege rule |
| F-03 | **High** | Sender has no holiday check, no reply or opt-out check, no cap per contact, no approval-code check, no content hash, no pause switch, and no lock. Its "too late" branch moves rows only past weekends, not past holidays | Full workflow read (G) |
| F-04 | **High** | Approved rows without an approval code: 60 of 100 read (23 of the sendable ones). CLAUDE.md (13 Dec) requires a code on every draft | Outbox read |
| F-05 | **High** | Rows 223 and 233 (DXL follow-ups, status `held`) have no approval code. Their notes say Soliman approved "Send on 17 Dec", but the row is `held` and the DXL merger check is scheduled for 23 Dec | Outbox read |
| F-06 | **High** | Opt-out and suppression: no live suppression table (only `test_suppression_list` in a TEST project); `do-not-contact.csv` empty. No unsubscribe line in any email | Data table list; repo file |
| F-07 | **High** | Automated runs can push to `main` (Apparel daily run prompt step 6) | Prompt text |
| F-08 | Medium | `send_slot.py check` (before fix) did not enforce 10:00–11:29, silently skipped step labels such as `Email 2`, and crashed on KR years without a lunar table | Ran the script; fixed in dev branch (CH-002) |
| F-09 | Medium | Repo tracked a `__pycache__` `.pyc` file | git status; fixed (CH-001) |
| F-10 | Medium | 46 of 146 approved rows were not read; full duplicate and holiday checks cannot be completed | Tool limit |
| F-11 | Medium | Sender workflow last updated 16 Dec 03:19 UTC; no change record in the repo | Workflow metadata |
| F-12 | Low | Skill 04 (Buyer Opening Analysis) not found in the skill list | Skill list |

## 5. What was already working (verified)

- The Sender sends only `status=approved` rows whose planned time is within the last 60 minutes, at most 5 per run, and adds the signature and BCC. Failures are marked `failed`, not retried blindly.
- Sent rows are marked `sent` with a timestamp.
- Holiday logic in `send_slot.py` is correct on the cases tested (see test register), including the "second working day after a holiday" rule and the 21 Dec–2 Jan break.
- Excel contact history (`GlobalBuyerAcquisition_ContactHistoryExcel_2026-12-14_V1.xlsx`) was found in Drive and used by the daily run.
- Held rows are not sent by the Sender (they are not `approved`).
- No approved row in the 100 read has a step 1–3 send date inside 21 Dec–2 Jan, and no double-send pair exists among the sendable rows read.

## 6. Overall verdict

**Not safe for unsupervised operation.** Safe for supervised operation only, with Soliman checking every approved row before its send date and the research task paused. See K for the decisions required.
