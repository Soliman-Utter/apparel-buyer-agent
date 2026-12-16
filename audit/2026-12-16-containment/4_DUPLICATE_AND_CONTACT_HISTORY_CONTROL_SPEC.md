# 4. Duplicate and contact history control specification (DEVELOPMENT)

## 4.1 What was removed
- Hard-coded row-ID exclusions (the 130-ID skip list) are no longer a control. The gate does not read them (test: no_hard_coded_id_exclusion_remains_in_control_logic).
- The skip list is kept only as an audit reference. Its rows are evaluated like any other row.

## 4.2 Deterministic keys
| Key | Definition |
|---|---|
| Contact key | normalised email (trim, lower case) |
| Contact+step key | (contact key, normalised step). Step labels normalised by send_slot.normalise_step |
| Company key | lower-cased name, punctuation removed, legal suffixes removed. Falls back to the domain when the name is empty |
| Domain key | lower-cased domain, without www. |

## 4.3 Duplicate rules
1. Two sendable rows with the same contact+step key: BOTH blocked (no "first wins"). Test: same_contact_and_step_both_blocked_not_first_wins.
2. A row whose contact+step was already sent: blocked. Test: repeated_step_already_sent_blocks.
3. Same contact, different step: not a collision (test: different_step_same_contact_is_not_a_collision).
4. Case-only difference in email is the same contact.

## 4.4 Contact history rules
- Missing or unreconciled history blocks every row (fail closed; test: history_not_reconciled_fails_closed).
- A follow-up (step 2 or 3) with no sent history for that contact is blocked (test: missing_contact_history_blocks_outreach).
- Greetings need a confirmed active conversation (test: greeting_needs_confirmed_active_conversation).

## 4.5 What the live data shows (verified from the live table, read-only)
- 146 approved rows; 77 on the old skip list.
- No two of the 69 unskipped rows share a contact+step key. 67 of the 146 rows share a key with an unskipped row, mostly skip-listed rows whose replacement is sendable. Under the new rule these 67 are blocked (gate run, 16 Dec).
- Sabine Caspers (PME Legend) has six approved rows across two domains (pme-legend.com and justbrands.nl), so the company key matters. Her rows 236 to 238 use the justbrands.nl domain (a change made by a DOMAIN FIX note, with no approval record).

## 4.6 What is not verified
- The contact history source for the 146 rows: the Excel contact history was found in session 1 but not fully reconciled. Until it is, history_complete is false and every row is blocked.
- Sent history: 36 real sends are in the table. Failed, held, rejected and draft rows were not fetched in this phase.
