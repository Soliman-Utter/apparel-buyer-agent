# Phase 10. Kiabi suppression design (NOT WRITTEN)

Status: design and tests only. **The table is not created and no record is written.**

## 1. Scope
- **Included:** kiabiasia.com (exact) and true subdomains ending in `.kiabiasia.com`.
- **Excluded:** kiabi.com, parent entities, ITFAS domains, and any other related company or domain.
- Domain ownership and official status remain **NOT VERIFIED**.

## 2. Table schema (proposed, not created)
```
table: buyer_suppression
  id                  string    PK, unique, generated (UUID)
  scope_type          string    'domain' (only value used here)
  scope_domain        string    normalised, lower case, no 'www.', no trailing dot
  include_subdomains  boolean   false = exact only; true = exact + '.<scope_domain>' suffix
  scope_email         string    empty for this record
  scope_company       string    empty for this record
  reason_code         string    BUYER_DECLINED | OPT_OUT | BOUNCE | LEGAL | OTHER
  reason_text         string    one line, factual
  evidence_refs       string    ids only, e.g. buyer_replies#4; outbox#11,70,169
  effective_from      date      UTC
  expiry              date      empty = until lifted
  domain_status       string    NOT VERIFIED | VERIFIED
  approved_by         string    approver mailbox, recorded at write
  approval_ref        string    approval reference
  status              string    active | lifted
  created_at          date
  lifted_at           date      empty
  lifted_by           string    empty
  change_history      string    append-only JSON lines of every change
```
Rules: `scope_domain` is unique among `active` rows. `lifted` rows are kept (never deleted).

## 3. Exact proposed record
```
id:                 (generated at write)
scope_type:         domain
scope_domain:       kiabiasia.com
include_subdomains: true
scope_email:        (empty)
scope_company:      (empty)
reason_code:        BUYER_DECLINED
reason_text:        Buyer declined further sourcing support (reply 15 Dec 2026, 05:31 UTC).
evidence_refs:      buyer_replies#4; outbox#11,70,169
effective_from:     2026-12-15T05:31:16Z
expiry:             (empty)
domain_status:      NOT VERIFIED
approved_by:        (recorded at write)
approval_ref:       (pending)
status:             active
```
Note: `include_subdomains` is `true` here only so that `.kiabiasia.com` subdomains are covered, as you requested. The exact domain is always covered.

## 4. Matching logic
```
normalise(d): lower-case, strip whitespace, strip leading 'www.'
match(recipient_domain, scope):
  r = normalise(recipient_domain); s = normalise(scope_domain)
  if r == s:                     -> MATCH (exact)
  if include_subdomains and r.endswith('.' + s) -> MATCH (true subdomain)
  otherwise                      -> NO MATCH
```
- The dot in `'.' + s` is the domain boundary. It stops lookalikes such as `evilkiabiasia.com`.
- No substring test. No regex. No wildcard.
- Implemented in `scripts/sender_gate.py` as `domain_in_scope()` and `Suppression.domain_hit()`.

## 5. Test evidence (offline; `tests/test_phase10_suppression.py`, 8 tests, all pass)
| Test | Shows |
|---|---|
| test_exact_domain_matches | kiabiasia.com is matched |
| test_true_subdomain_matches_only_with_subdomain_flag | mail.kiabiasia.com matched with the flag; not matched without it |
| test_kiabi_com_is_not_matched | kiabi.com and mail.kiabi.com are NOT matched |
| test_substring_lookalikes_are_not_matched | evilkiabiasia.com, kiabiasia.com.example.net, kiabiasia.co, xkiabiasia.com, kiabiasia-com.net, kiabiasia.com-mail.net are NOT matched |
| test_itfas_and_related_domains_are_not_matched | itfas.com, itfas.com.hk, itfas-hk.com, kiabi-group.com, kiabigroup.fr are NOT matched |
| test_case_and_www_are_normalised_but_not_widened | case and www handled; www.kiabi.com still not matched |
| test_empty_or_missing_domain_never_matches | empty or missing domain never matches |
| test_row_to_subdomain_is_blocked_end_to_end | a row to a subdomain is blocked by the gate with "SUPPRESSED: domain" |

## 6. Effect on live rows (when written, after approval)
- Rows 11, 70, 169 (kiabiasia.com) are already not sendable. No change to outbox rows.
- No row to kiabi.com, ITFAS or any other domain is affected.

## 7. Decisions needed
1. Approve the table creation (separately).
2. Approve writing the record above.
3. Confirm `include_subdomains = true`, as you requested.
