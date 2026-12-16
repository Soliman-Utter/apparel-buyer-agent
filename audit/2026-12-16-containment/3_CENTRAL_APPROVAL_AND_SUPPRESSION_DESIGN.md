# 3. Central approval and suppression design (DEVELOPMENT)

Implemented offline in `scripts/sender_gate.py` (ApprovalStore, Suppression) and configured in `config/sender_policy.json`. Not connected to n8n.

## 3.1 Central approver allowlist
- One source: `config/sender_policy.json` key `approvers` (currently soliman@uttersourcing.com).
- Checked in two places: when an approval is recorded (refused, PermissionError) and when the gate checks a stored approval (refused, reason "APPROVER NOT ON ALLOWLIST").
- Test: an approval line forged outside the API is refused at routing (unauthorised_approver_in_store_is_not_accepted).

## 3.2 Approval code validation
- Format: 32 letters and digits (`approval_code_pattern`).
- Must match the code on the row AND the code recorded in the approval record. Mismatch: refused.
- Empty, short, hyphenated or None codes are refused (test: malformed_code_is_refused).

## 3.3 Message-content hash
- SHA-256 over to_email, subject, body_text and step (canonical JSON). The signature is added by the Sender and is excluded.
- Recorded with each approval.

## 3.4 Invalidation
- Any change to the hashed content after approval makes the approval invalid. Recorded as an `invalidate` event.
- An invalidated approval cannot be reused. The row must be re-approved.
- The invalidation survives restarts (test: invalidation_survives_restart).

## 3.5 Only recorded approval authorises sending
- The gate requires a current recorded approval for the exact content. Note text, chat text and status alone do not count (test: note_claiming_approval_is_not_approval).
- Approval records are append-only (JSONL). Production storage: a new n8n data table `buyer_approvals` (PROPOSED, not created).

## 3.6 Suppression (central)
Sources (each must be verified before use):
1. Opt-outs and "do not contact" requests (data/do-not-contact.csv is empty today, so this is NOT VERIFIED as complete).
2. Replies saying no interest (from buyer_replies; NOT VERIFIED as a list).
3. Bounces and invalid addresses (no source in place).
4. Company-level exclusions (company key).
5. Contact-level exclusions (email).

Matching:
- Email: exact, lower-cased.
- Domain: exact, after removing a leading www.
- Company: deterministic key (lower-cased, punctuation removed, legal suffixes removed, e.g. "Janie & Jack Inc." = "Janie and Jack").

Rules:
- A suppression hit on any key blocks every step for that contact, company or domain, in every campaign and workflow (tests: suppressed_email_domain_and_company_each_block, suppression_applies_across_steps_and_campaigns).
- If the suppression list is not verified, every row is blocked (fail closed; test: suppression_list_not_verified_blocks_everything).

## 3.7 What is missing
- No central suppression table exists. Proposed: `buyer_suppression` data table, one row per email, domain or company key, with reason, source and date. Not created.
- No opt-out wording has been written in this phase. (Legal review required before any opt-out or transparency wording; see the earlier compliance audit.)
