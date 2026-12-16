# Phase 7. Kiabi suppression: exact-domain proposal (16 Dec 2026)

Status: PROPOSED. **Not written** to any live suppression table. Domain ownership NOT VERIFIED.

## Scope (exact domain only)
- **In scope:** kiabiasia.com (exact match).
- **Out of scope:** kiabi.com, ITFAS (Hong Kong), the parent purchasing entity, and any other domain.

## Verification
- Domain: recorded in the outbox only (rows 11, 70, 169). Public search did not confirm it. **NOT VERIFIED.**
- Decline: buyer_replies row 4, received 2026-12-15 05:31:16 UTC, category NOT_INTERESTED.

## Proposed record

```
record_type:     company_domain
scope:           kiabiasia.com (exact domain)
campaigns:       all campaigns and workflows
reason_code:     BUYER_DECLINED
reason_text:     Buyer declined further sourcing support (reply 15 Dec 2026, 05:31 UTC).
evidence:        buyer_replies row 4; outbox rows 11, 70, 169
effective_from:  2026-12-15T05:31:16Z
expiry:          none until lifted by Soliman
domain_status:   NOT VERIFIED
approval_ref:    PENDING - Soliman
```

## Not covered by this record
- Row 169 (already sent). Not recalled.
- Any correction to the buyer (see the drafts for review).

## Decision
1. Approve writing this exact-domain record.
2. Confirm or supply a source for kiabiasia.com.
