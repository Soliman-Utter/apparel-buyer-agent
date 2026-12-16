# Phase 5. Kiabi: suppression proposal and sent-record investigation (16 Dec 2026)

Status: PROPOSED. **No suppression record has been written.** No live record was changed.
Scope requested: `kiabiasia.com` only. `kiabi.com` and the parent purchasing entity are excluded until verified.

## 1. Verified outreach history (live outbox, read-only)

| Outbox row | Step | Status | sent_at (UTC) | approve_batch | Source checked |
|---|---|---|---|---|---|
| 11 | Email 1 | replied | 2026-11-30 04:30:01 | none | outbox; Gmail thread confirms send from the business mailbox |
| 70 | Email 2 (follow-up) | replied | 2026-12-15 05:00:04 | none | outbox; Gmail thread shows message 1 at 05:00Z |
| 169 | reply-not-interested | sent | 2026-12-15 07:30:01 | none | outbox; Gmail thread shows message 2 at 07:30Z |

Buyer reply: `buyer_replies` row 4, received 2026-12-15 05:31:16 UTC, category NOT_INTERESTED, text "we do not need additional sourcing support". The reply came from the Bangladesh office country leader named in the Lead Database.

## 2. Investigation of the reply-not-interested record (row 169)

- **What was sent:** a follow-up to the buyer's decline, sent 13:30 Dhaka time on 15 Dec.
- **Who sent it:** the outbox Sender sent it from the business mailbox. The approval was given in chat, not through the approval gate.
- **Approval evidence:** the row note says "approved by Soliman 15 Dec 2026 07:21 UTC (option 2: send through outbox like the Brax reply)". This is a chat approval. `approve_batch` is empty. No content hash is recorded. **Not a valid recorded approval under the Phase 5 rule.**
- **Content problem (compliance breach):** the body states that Utter is "working on setting up our own garment production in Bangladesh", "you can count us as a direct manufacturer", and that a partner in China "runs a corduroy and denim fabric mill" and can work "as a direct mill". These are ownership and capability claims. CLAUDE.md prohibits both: Utter does not own partner factories, and capability claims are not allowed.
- **Completeness:** the outbox row is complete for body and timestamp. It is not complete for approval evidence. There is no record of who approved the content text beyond the note.

## 3. The "missing" 15 Dec follow-up

- The Lead Database listed the next follow-up as 7 Dec, and marked it "NOT an approved or scheduled email". That entry was stale.
- The 15 Dec follow-up **was sent**: row 70 (sent 05:00:04Z, Dhaka 11:00). The earlier query filtered on `status=sent` and missed it because its status is `replied`.
- Row 70 has no `approve_batch`. Its note cites "Approved by Soliman 13 Dec 2026 15:05 Dhaka (decision 6)". **Dashboard decision 6 is the Sender-fix decision and is unrelated.** The citation is wrong.
- Row 70 was sent after the buyer had already been emailed once, with no recorded approval code. It is a compliance and approval-evidence failure.

## 4. Corporate and purchasing relationship (as recorded; NOT independently verified)

| Item | Source | Status |
|---|---|---|
| Purchasing entity recorded as ITFAS (Hong Kong) | Lead Database Sheet1, Kiabi entry | Lead DB claim |
| Bangladesh office recorded as Kiabi International Supply Services Ltd, country leader named in the Lead DB | Lead DB Sheet1 | Lead DB claim |
| Buying offices listed: China, Bangladesh, India, Turkey; HQ France | Lead DB Sheet1; Kiabi DPEF 2024 (cited in Lead DB) | Lead DB claim; PDF not re-read in this phase |
| Accord status | Lead DB: "NOT CONFIRMED" | Lead DB's own admission |
| Email verification | Apollo verified, not catch-all, 28 Nov (1 credit, owner authorisation) | Recorded; not re-verified in this phase |

Conclusion: the link between `kiabiasia.com`, the Bangladesh office and ITFAS (Hong Kong) is **recorded but not verified**. The relationship between `kiabiasia.com` and `kiabi.com` is **not verified**. Neither is in scope.

## 5. Proposed suppression record (for review only; NOT written)

```
record_type:        company_domain
scope:              kiabiasia.com (exact domain match; subdomains included)
campaigns:          all campaigns and workflows (Sender, follow-ups, greetings, January copies)
reason_code:        BUYER_DECLINED
reason_text:        Buyer declined further sourcing support (reply 15 Dec 2026, 05:31 UTC).
evidence:           buyer_replies row 4; outbox rows 11, 70, 169; Gmail thread for 15 Dec (message 1 05:00Z, message 2 07:30Z)
effective_from:     2026-12-15T05:31:16Z
expiry:             none (until Soliman lifts it)
applied_by:         Soliman (approval required)
approval_ref:       PENDING - Soliman decision
excludes:           kiabi.com, parent purchasing entity, ITFAS (Hong Kong), any other Kiabi domain
```

Open questions for Soliman before this is written:
1. Confirm that `kiabiasia.com` is the domain the Bangladesh office uses. The outbox to-domain and the reply domain should be compared once more before writing.
2. Confirm that suppression should also cover the other Kiabi rows (outbox rows 11 and 70 are "replied"; no other Kiabi row is active).

## 6. Actions outside this phase (flagged)

- Row 169: its body contains ownership and capability claims. This should be reviewed and recorded as a compliance incident. Do not send any further message to this buyer.
- Row 70: approval citation is wrong. Correct the audit record; do not alter the outbox row without approval.
- Gmail check: the 15 Dec sends are confirmed. The approval citations are not.

Evidence references: outbox rows 11, 70, 169; `buyer_replies` row 4; Gmail threads for 30 Nov and 15 Dec (ids only); Lead Database Sheet1 (Kiabi entry).
