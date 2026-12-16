# Phase 6. Incident records (16 Dec 2026)

Status: records only. No live row, status, decision or suppression was changed. Each record quotes its source. Original content is in PHASE6_PRESERVED_SENT_RECORDS.md.

## INC-001: Kiabi row 169 sent without approval code, with prohibited claims

- **Type:** approval-evidence failure and content compliance breach.
- **Sent:** 2026-12-15 07:30:01 UTC, from the business mailbox, through the outbox Sender.
- **Recipient:** Kiabi Bangladesh office contact (company domain kiabiasia.com). Buyer had declined on 15 Dec 05:31 UTC.
- **Missing approval code:** `approve_batch` empty. The only approval is a chat note at 07:21 UTC.
- **Prohibited claims (CLAUDE.md, buyer-profile):**
  1. "We are working on setting up our own garment production in Bangladesh" — implies Utter owns production. Utter does not own partner factories.
  2. "once it is ready you can count us as a direct manufacturer" — claims manufacturer status.
  3. "My partner in China also runs a corduroy and denim fabric mill ... work with us as a direct mill" — claims mill ownership and fabric capability. Capability claims are prohibited.
- **Also:** the buyer had declined. A further message after a decline is outside the stated approach.
- **Impact:** the buyer now holds a false statement about Utter's capacity and status. The company has the send, and it cannot be recalled.
- **Required actions (for approval, not done):**
  1. Record the incident. Done here.
  2. Decide whether a correction is needed, and who sends it. Recommended: Soliman decides personally.
  3. Suppress kiabiasia.com (see Kiabi report).
  4. Add a gate rule that blocks outbound text containing ownership or capability claims.
- **Original record:** preserved, not altered or deleted.

## INC-002: Kiabi row 70 cites the wrong approval

- **Sent:** 2026-12-15 05:00:04 UTC. Status `replied`. `approve_batch` empty.
- **Citation in note:** "Approved by Soliman 13 Dec 2026 15:05 Dhaka (decision 6)."
- **Finding:** dashboard decision 6 is the Sender-fix decision and does not approve this email. The approval citation is wrong and no valid approval is on record.
- **Original record:** preserved.

## INC-003: Brax row 134 sent without approval code, with scope and sample claims

- **Sent:** 2026-12-14 18:00:01 UTC. Status `sent`. `approve_batch` empty.
- **Approval:** chat note "approved by Soliman 14 Dec 2026 17:55 UTC: queue for now, no wait". Not a recorded approval.
- **Claims to review:**
  1. "We produce woven trousers through our partner factories" — capability claim. The partner factory structure is correct but the product claim is not confirmed.
  2. "full package supplier for Raphaela and Brax pants" — scope commitment not in buyer-profile.
  3. "we can make a sample of one of your current styles" — a commercial commitment. Samples and costing belong to Soliman.
- **Do not reuse this wording.** The Brax response draft in PHASE6_BRAX_RECONCILIATION_AND_RESPONSE_DRAFT.md does not repeat these claims.
- **Original record:** preserved.

## INC-004: Janie and Jack approved rows without approval codes

- **Rows:** 121, 132, 173, 200 approved; `approve_batch` empty on each.
- **Duplicate collision:** 132, 173 and 200 are three approved step-3 rows for the same contact. Earlier notes say 173 replaces 132 and 200 replaces 173. The Sender skip logic has not been tested against this chain.
- **Correction:** earlier reports said these rows carried codes. They do not.
- **Original records:** preserved.

## INC-005: Sent or approved rows without approval code (broader pattern)

From the earlier reconciliation: the live Sender sends rows without `approve_batch`. Sent rows with no code include: 1, 2, 3, 4, 5, 11, 12, 13, 14, 15, 16, 52, 53, 54, 68, 69, 70, 71, 72, 104, 105, 106, 107, 134, 169. Each is a sent message with no recorded approval code.
- **Impact:** the approval-code rule in CLAUDE.md is not enforced by the live Sender. This is the main control failure.
- **Required action:** the gate must enforce `approve_batch` before any further send (development spec already exists; not deployed).

## Sender status
- Verified live at 16 Dec 2026: workflow KG7ZC840xwmmQ0C1 `active: false`, `publicationStatus: not_published`, updated 2026-12-16 03:19:12 UTC.
