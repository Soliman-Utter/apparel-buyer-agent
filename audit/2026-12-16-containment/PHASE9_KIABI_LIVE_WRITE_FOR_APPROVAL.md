# Phase 9. Kiabi suppression: operation for your approval (NOT executed)

Status: **Nothing written.** This is the exact operation for your separate confirmation.

## 1. Evidence re-read (16 Dec 2026, live)
- **Buyer reply:** `buyer_replies` row 4, received 2026-12-15 05:31:16 UTC, category NOT_INTERESTED. From the contact at kiabiasia.com. The reply's signature reads "Country Leader, ITFAS Bangladesh", with the kiabiasia.com mailbox.
- **Outbox evidence (kiabiasia.com):** row 11 (replied, sent 2026-11-30 04:30:01), row 70 (replied, sent 2026-12-15 05:00:04), row 169 (sent, 2026-12-15 07:30:01). All three have an empty approval code.
- **Domain status:** the mailbox domain is confirmed by the buyer's own signature and the outbox. Ownership and official status of kiabiasia.com as a Kiabi entity: **NOT VERIFIED**.

## 2. Exact domain field and suppression behaviour
- The record uses the **exact domain** field: `kiabiasia.com`.
- The gate compares the normalised recipient domain with the suppression domain set (equality). `sender_gate.py` `Suppression.check`.
- Subdomains are **not** matched (for example `mail.kiabiasia.com`). This is a known gap, covered by a test that records the current behaviour (`test_subdomain_of_suppressed_domain_is_a_known_gap`). **Decision needed:** whether to extend to subdomains.
- Company-level entries are separate and **not** part of this write. No company entry for "Kiabi" is created.

## 3. Confirmation that related domains are not affected
- **kiabi.com:** not matched. Covered by a test.
- **ITFAS or any other domain:** not matched, because the record is domain-keyed, not name-keyed. The name "ITFAS" appears only in the buyer's signature and is not a suppression key.
- **Parent purchasing entity:** not matched.

## 4. The live-write operation (exact)
Operation: insert one row into the suppression table (table not yet created; creation needs its own approval).

```
table:            buyer_suppression  (NOT YET CREATED - requires separate approval)
operation:        INSERT 1 row
record_type:      company_domain
scope_value:      kiabiasia.com
match_mode:       exact
campaigns:        all
reason_code:      BUYER_DECLINED
reason_text:      Buyer declined further sourcing support (reply 15 Dec 2026, 05:31 UTC).
evidence_refs:    buyer_replies row 4; outbox rows 11, 70, 169
effective_from:   2026-12-15T05:31:16Z
expiry:           NULL (until lifted by Soliman)
domain_status:    NOT VERIFIED
approved_by:      Soliman business mailbox (recorded at write time)
approval_ref:     PENDING
```

## 5. Expected effect
- Any row whose recipient domain is exactly `kiabiasia.com` becomes BLOCKED in the gate (rows 11, 70, 169 are already not sendable).
- No outbox row is changed. No date is changed. No message is sent or withdrawn.
- No effect on kiabi.com, ITFAS or any other domain.

## 6. Prerequisites before writing
1. Creation of the `buyer_suppression` table, separately approved.
2. Your written approval of this exact operation.
3. Confirmation of the domain as the Bangladesh office mailbox domain (already confirmed by the buyer's signature; ownership still NOT VERIFIED).

## Not done
- No table created. No row inserted. No Sender change.
