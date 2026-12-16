# E. Compliance and privacy audit

Date: 16 Dec 2026
**Not legal advice.** Items marked LEGAL REVIEW REQUIRED need professional confirmation. Nothing here is a finding that any email is unlawful.

## 1. Controls checked

| Requirement | Evidence | Status |
|---|---|---|
| Unsubscribe or opt-out in every marketing email | No unsubscribe line in any draft read; opt-out wording "pending Soliman's decision" | **FAILED** (missing) |
| Opt-out honoured within deadline (CAN-SPAM: 10 business days) | No live suppression table; `do-not-contact.csv` has no entries | **FAILED** (missing) |
| Suppression check before every send | Sender has no suppression check | **FAILED** |
| Physical postal address in commercial email (CAN-SPAM) | Sender signature includes Dhaka address | VERIFIED |
| Sender identity (no misleading headers) | Sender sets "Md Soliman Hossin <soliman@…>" | VERIFIED |
| Lawful basis documented (GDPR legitimate interest assessment) | None in repo or Drive reviewed | **NOT VERIFIED** → LEGAL REVIEW REQUIRED |
| Source documentation for contact data (Apollo, Snov, web) | `sources` recorded per row in notes; no retention rule | PARTIAL |
| Data minimisation | Repo stores personal names, emails and LinkedIn URLs in `data/buyers.csv` and `drafts/` | PARTIAL |
| Data retention | No retention period written anywhere | **NOT VERIFIED** → LEGAL REVIEW REQUIRED |
| Personal data in a git repo | Repo contains personal data; visibility of the GitHub repo not checked | **NOT VERIFIED** |
| Canadian messages (CASL) | Several contacts are in Canada (for example DUER, Simons) | LEGAL REVIEW REQUIRED. Consent or business-relationship basis must be established before cold messages |
| UK (PECR and UK GDPR) | UK corporate contacts receive cold email | LEGAL REVIEW REQUIRED. Corporate subscribers can be emailed with opt-out; the opt-out is missing |
| EU (GDPR, e-Privacy) | EU corporate contacts receive cold email | LEGAL REVIEW REQUIRED. Same basis and opt-out issues |
| USA (CAN-SPAM) | US contacts receive cold email | LEGAL REVIEW REQUIRED. Opt-out mechanism missing |
| Previous interaction is not permission | Not stated in policy; contact history is checked | PARTIAL |

## 2. Specific risks

- **C-01 (High):** No opt-out and no suppression means a buyer who objects cannot be removed reliably. Fix needs Soliman's decision on the wording (already pending) plus a live suppression table.
- **C-02 (High):** Cold emails to Canadian and UK contacts without an established basis. LEGAL REVIEW REQUIRED before the next send to these markets.
- **C-03 (Medium):** Emails sometimes cite news and product details from public sources. Each citation should be real and dated. Spot checks found dated sources, but several were search snippets only (WebFetch blocked). Recorded as PARTIAL.
- **C-04 (Medium):** Some first emails contain product-capability claims that buyer-profile.md does not list (for example "we can work to match the cord you use now"). Needs Soliman's confirmation.
- **C-05 (Medium):** Greetings to contacts who do not have an active conversation would breach CLAUDE.md. See F-04 in the duplicate audit.

## 3. Required before the next cold send (PROPOSED)
1. Soliman decides the opt-out wording and adds it to every automated email.
2. Live suppression table created and checked by the Sender.
3. LEGAL REVIEW REQUIRED items answered by a professional, in particular Canada and the UK.
4. Retention period set and applied to `data/buyers.csv` and `drafts/`.
