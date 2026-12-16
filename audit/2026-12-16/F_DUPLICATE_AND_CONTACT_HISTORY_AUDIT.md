# F. Duplicate and contact-history audit

Date: 16 Dec 2026 · Scope: 16 held rows, 100 of 146 approved rows, repo CSVs, Excel contact history (Drive)

## 1. The eight duplicate checks

| # | Check | Status | Evidence |
|---|---|---|---|
| 1 | Company name and domain | PARTIAL | Daily run normalises names; no automated check in the Sender |
| 2 | Contact name and business email | PARTIAL | Same person appears in several approved rows (see §2) |
| 3 | LinkedIn URL | PARTIAL | Recorded in notes; not checked automatically |
| 4 | Previous outreach (outbox) | PARTIAL | Daily run reads the outbox; no duplicate validator existed before this audit |
| 5 | Existing buyer relationships (`buyers.csv`) | VERIFIED present | 34 lines, status column |
| 6 | Suppression and do-not-contact | **FAILED** | `do-not-contact.csv` empty; no live table |
| 7 | Approved but unsent messages | **FAILED** | 68 of 100 approved rows are silently skipped by the Sender (see §2) |
| 8 | Previous replies and follow-ups | PARTIAL | `buyer_replies` table exists; Reply Watcher not tested live |

## 2. Findings

- **DUP-01 (Critical):** 29 (email, step) pairs have more than one approved row. The Sender skips the older copy by ID, so duplicate sends are prevented only by a hand-maintained list. Example: one contact has approved step-2 rows 22 and 161, and 161 is on the skip list. The sendable subset read has no duplicate pair, but 46 approved rows were not read.
- **DUP-02 (High):** Four contacts have 2–4 approved greeting rows each. Greetings are meant only for buyers with an active conversation. The conversation status for these contacts is not recorded.
- **DUP-03 (High):** Rows 223 and 233 (DXL) are new follow-ups that replace rows 80 and 201 on the skip list. Their notes say Soliman approved "Send on 17 Dec", yet the status is `held`. Conflict, unresolved.
- **DUP-04 (Medium):** `approve_batch` is shared across companies in the same batch (one code covers the whole day). Approving by batch approves all rows at once. Batch codes are not unique per email.
- **DUP-05 (Medium):** Held row 58 uses step label `Email 2`, which the Sender ignores. It is therefore not sendable even if approved. Label normalisation is in CH-002.
- **DUP-06 (Info):** The Excel contact history was found and used by the 15 Dec run (about 222 companies, 316 emails, 206 domains). The Excel itself was not reviewed here, and no personal data from it was copied.

## 3. UNRECONCILED items (block outreach, not cleared automatically)
- DXL (dxlg.com): held because of the merger vote (21 Dec); row notes conflict with status (DUP-03).
- Greeting-only contacts (DUP-02).
- 46 approved rows not read (DUP-01).
- Companies with an earlier contact in Drive but no outbox row: not checked in this pass.

## 4. Required next steps (PROPOSED)
1. Read all approved and held rows through a validator (the dev branch adds `check_rows` for timing and steps; a duplicate validator is still to be written).
2. Soliman decides which duplicate copies are retired, by dashboard decision.
3. Replace the ID skip list with status-based holds and retirements.
