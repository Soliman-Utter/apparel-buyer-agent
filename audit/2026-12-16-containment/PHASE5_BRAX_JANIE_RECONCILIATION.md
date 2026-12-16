# Phase 5. Brax and Janie and Jack: reconciliation (16 Dec 2026)

Status: investigation only. No live row, status, dashboard decision or record was changed.
Rule applied: the outbox is the authoritative record of what was sent. Other sources are reconciled against it.

## A. Brax (brax.com)

### Live outbox state (read-only, 16 Dec 2026)

| Row | Step | Status | Send / sent_at (UTC) | approve_batch | Note |
|---|---|---|---|---|---|
| 31 | Email 1 "Raphaela trousers" | replied | sent 2026-12-14 10:00:02 | present | Sent to the buyer contact (Manfred Wienken) |
| 32 | Step 2 | **rejected** | not sent | present | Rejected by dashboard decision 17 |
| 33 | Step 3 | **rejected** | not sent | present | Rejected by dashboard decision 17 |
| 114 | January copy of 32 | cancelled_buyer_replied | not sent | none | Follow-ups cancelled after reply |
| 122 | January copy of 33 | cancelled_buyer_replied | not sent | none | Follow-ups cancelled after reply |
| 134 | reply-why-asking | sent | 2026-12-14 18:00:01 | none | Soliman's answer to the buyer |

**Correction to earlier notes:** there are **no outbox rows with `status=draft` for Brax**. The statement "Brax has 3 drafts in the outbox" is stale (buyers.csv). Rows 32 and 33 carry an approve code but are rejected, not drafts. Nothing can be approved for Brax as things stand.

### Thread timeline (Gmail metadata, read-only)

| Time (UTC) | Event | Evidence |
|---|---|---|
| 14 Dec 10:00:00 | Soliman's Email 1 to the buyer contact | outbox 31; Gmail thread |
| 14 Dec 17:09:47 | Buyer replies: "yes, it does. But why are you asking?" | Gmail; buyer_replies row 3 (17:10:50 recorded) |
| 14 Dec 17:55 | Soliman approves wording in chat (note on row 134) | row 134 note |
| 14 Dec 18:00:01 | Soliman's answer sent | outbox 134; Gmail 18:00Z |

### Message the buyer received and whether it was answered

- **Received:** Email 1 (outbox 31). It asks whether the technical work on trousers covers Raphaela as well as Brax.
- **Reply:** "yes, it does. But why are you asking?"
- **Answered:** yes, by row 134 at 18:00Z. The answer says Utter would like to be "considered as a full package supplier for Raphaela and Brax pants", describes producing woven trousers through partner factories, and offers to "make a sample of one of your current styles".

### Content issues in row 134 for Soliman's review (not changed)

- "Full package supplier" and "we produce woven trousers" may be read as capability and scope claims. CLAUDE.md requires that capability claims are not made without verification.
- The sample offer is a commercial commitment and is not in the approved product scope.
- Row 134 has no approve code. The note cites a chat approval only.

### Why the sources show different statuses

| Source | What it shows | Why it differs |
|---|---|---|
| Outbox | Replied, sent, rejected, cancelled | Authoritative and current (updated 14–15 Dec) |
| buyers.csv | "replied", "Soliman answered 14 Dec" in the status note, but also "3 drafts in n8n outbox" | Status updated, but the draft note was not removed. The draft note is stale. |
| Buyer Lead Database Sheet1 | "Draft proposed – NOT SENT" | Not updated after 14 Dec |
| Proposed Outreach tab | "PROPOSED – NOT SENT" for Email 1 dated 28 Nov | Not updated after 14 Dec |
| buyer_replies table | Reply stored at 17:10:50 | Correct; shows the reply but not the answer |

Conclusion: the Lead Database and Proposed Outreach are stale. buyers.csv recorded the answer but kept the draft note. Only the outbox is correct on sends.

### Brax decision required from Soliman
- Whether to answer Manfred personally. **All Brax drafts and follow-ups stay blocked** until Soliman decides the response.
- Whether to keep row 134's "full package" and sample wording on record, or to record a correction.

## B. Janie and Jack (janieandjack.com, row 18 / row 27)

### Verified: 10 Dec first email

- Outbox row 18, step 1, status sent, sent 2026-12-10 18:30:01 UTC, approve code present.
- Gmail thread (metadata) confirms the 18:30Z send from the business mailbox.

### Verified: Lily's out-of-office reply

- `buyer_replies` row 1, received 2026-12-10 19:29:13 UTC, category OUT_OF_OFFICE. States medical leave until 18 Dec and directs follow-ups to "Tamika".
- **Not verified in Gmail.** The raw auto-reply was not found. The only Gmail item at that time is a Reply Watcher alert sent to the mailbox at 19:29:13Z.

### Tamika: not verified

- No surname, email, title or contact record for Tamika exists in any source checked (outbox, buyer_replies, buyers.csv, Lead Database, Excel export).
- A public web search for a Janie and Jack buyer named Tamika found none.
- **Tamika is not an authorised buyer contact.** An automatic reply is not a source for a new contact.

### Contact verification gap for the buyer record

- buyers.csv lists lily_mui at the buyer's domain as "valid". Its title does not match the LinkedIn headline ("Production Manager" against "Manager, Global Sourcing and Production"). No independent verification record exists.

### Row 27 and the duplicate steps

| Row | Step | Status | Send (UTC) | approve code | Issue |
|---|---|---|---|---|---|
| 27 | reply-out_of_office | approved | 2026-12-22 18:14 | present | Status "approved" conflicts with the hold. Its body was set by dashboard decision 4. The approval that set the status is **not recorded (NOT VERIFIED)**. |
| 132 | Step 3 January copy | approved | 2027-01-18 18:29 | present | Duplicate contact and step |
| 173 | Step 3 "BUYER HOLIDAY MOVE" | approved | 2027-01-20 18:29 | present | Replaces 132; duplicate |
| 200 | Step 3 "WORDING FIX" | approved | 2027-01-20 18:29 | present | Replaces 173; duplicate |
| 121 | Step 2 January copy | approved | 2027-01-05 19:03 | present | Decision 10/12 copy |

Rows 132, 173 and 200 are three approved step-3 rows for the same contact. The earlier phase classification did not flag this as a collision. **This is a new finding.** All of them stay blocked.

### Row 27 status

- **Keep row 27 blocked.** Its status is approved, which conflicts with the hold instruction. Its approval has not been recorded. Its contact is not verified.
- Do not treat Tamika as a valid recipient.

Evidence: outbox rows 18, 27, 121, 132, 173, 200; `buyer_replies` row 1; Gmail thread for 10 Dec (ids only); buyers.csv (Janie record).
