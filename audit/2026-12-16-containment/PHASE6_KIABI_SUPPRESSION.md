# Phase 6. Kiabi suppression: kiabiasia.com only (16 Dec 2026)

Status: PROPOSED. **Not written to any live suppression table.** Scope is kiabiasia.com only.

## Domain verification
- Outbox to-domain for the Bangladesh office contact: kiabiasia.com (rows 11, 70, 169).
- Public search for the Bangladesh office email domain: **NOT VERIFIED.** Public results confirm Kiabi International Supply Services Ltd (Dhaka liaison office) and a country leader by name, but no public source confirms kiabiasia.com as its email domain.
- Gmail: the 15 Dec thread shows the reply path. The receiving address is not independently confirmed beyond the outbox record.
- Conclusion: suppression is scoped to kiabiasia.com as recorded in the outbox. Its ownership is NOT VERIFIED.

## Evidence
- buyer_replies row 4: category NOT_INTERESTED, received 2026-12-15 05:31:16 UTC.
- Outbox rows 11 (30 Nov, replied), 70 (15 Dec 05:00, replied), 169 (15 Dec 07:30, sent).
- Gmail thread for 15 Dec (metadata only).

## Proposed record (not written)

```
record_type:     company_domain
scope:           kiabiasia.com (exact match; subdomains included)
campaigns:       all campaigns and workflows
reason_code:    BUYER_DECLINED
reason_text:     Buyer declined further sourcing support (reply 15 Dec 2026, 05:31 UTC).
evidence:        buyer_replies row 4; outbox rows 11, 70, 169; Gmail 15 Dec thread
effective_from:  2026-12-15T05:31:16Z
expiry:          none until Soliman lifts it
approval_ref:    PENDING - Soliman
excludes:        kiabi.com; parent purchasing entity; ITFAS (Hong Kong); any other Kiabi domain
domain_status:   kiabiasia.com = NOT VERIFIED as the Bangladesh office domain (outbox record only)
```

## Items not changed (for approval)
- Row 169 is sent. Its content is preserved (see the preserved records). It is not withdrawn by this suppression.
- Row 70 citation is wrong (see INC-002). Correction awaits approval.
- Kiabi rows 11 and 70 are `replied`. No other Kiabi row is active.

## Decisions required
1. Approve writing the kiabiasia.com suppression record.
2. Confirm that kiabiasia.com is the correct domain for the Bangladesh office, or supply a verified source.
3. Decide whether any correction is sent to the buyer about row 169.
