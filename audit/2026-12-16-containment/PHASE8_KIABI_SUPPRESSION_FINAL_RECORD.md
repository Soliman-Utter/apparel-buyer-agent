# Phase 8. Kiabi suppression: final proposed record (16 Dec 2026)

Status: **PROPOSED. Not written to any live suppression table.** Implementation needs your separate written approval.

## Scope
- **In scope:** kiabiasia.com (exact domain).
- **Out of scope:** kiabi.com, ITFAS (Hong Kong), the parent purchasing entity, and any related domain.

## Domain status
- **Domain ownership and official status: NOT VERIFIED.** The domain is recorded only in the outbox (rows 11, 70, 169). Public search did not confirm it as the Bangladesh office's email domain.

## Evidence
| Evidence | Reference | Date (UTC) |
|---|---|---|
| Buyer declined further sourcing support | buyer_replies row 4 (NOT_INTERESTED) | 2026-12-15 05:31:16 |
| First email sent | outbox row 11 | 2026-11-30 04:30:01 |
| Follow-up sent | outbox row 70 | 2026-12-15 05:00:04 |
| Post-decline message sent | outbox row 169 (preserved verbatim) | 2026-12-15 07:30:01 |
| Gmail thread for 15 Dec | metadata only | 2026-12-15 |

## Final proposed record

```
record_type:     company_domain
scope:           kiabiasia.com (exact domain)
campaigns:       all campaigns and workflows (Sender, follow-ups, greetings, January copies)
reason_code:     BUYER_DECLINED
reason_text:     Buyer declined further sourcing support (reply 15 Dec 2026, 05:31 UTC).
evidence:        buyer_replies row 4; outbox rows 11, 70, 169
effective_from:  2026-12-15T05:31:16Z
expiry:          none until lifted by Soliman
domain_status:   NOT VERIFIED (ownership and official status)
approval_ref:    PENDING - Soliman written approval
excludes:        kiabi.com; ITFAS (Hong Kong); parent purchasing entity; any related domain
```

## Acceptance test before implementation
1. The record matches kiabiasia.com exactly and no other domain.
2. A test send attempt to kiabiasia.com (offline, against a copy) is blocked by the gate.
3. Lifting requires Soliman's recorded approval.

## Decisions required
1. Written approval to create the record.
2. Confirmation or a verified source for kiabiasia.com.
