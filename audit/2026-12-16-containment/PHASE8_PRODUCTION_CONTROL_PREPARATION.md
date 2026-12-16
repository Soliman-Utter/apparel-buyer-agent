# Phase 8. Production control preparation (offline, 16 Dec 2026)

Status: preparation only. Nothing here is live. Test counts are from the offline suite (`python3 -I -m unittest discover -s tests`: 96 tests, 1 skipped, all passing on 16 Dec 2026). No new code was written in this phase.

## 1. Approval enforcement and content-hash verification
- **Required:** a row is sendable only with a valid approve code, an approver on the allowlist (soliman@ business mailbox only), and a content hash matching the approved text.
- **Existing offline coverage:** gate unit tests for approval and invalidation (tests/test_sender_gate.py, tests/test_sender_controls.py).
- **Gap:** the live Sender does not check the code (106 rows have none). The gate is not integrated.
- **Acceptance test:** row without code blocked; approved row with edited body blocked; approver not on list blocked.

## 2. Suppression and opt-out controls
- **Required:** one central suppression table covering email, contact and company domain across all campaigns and workflows.
- **Current:** do-not-contact file empty; no live table. Kiabi record proposed (kiabiasia.com only).
- **Acceptance test:** suppressed domain blocked in every campaign; lift requires recorded approval.

## 3. Buyer-task permission reduction
- **Required:** research tasks cannot send, approve, deploy or push.
- **Current:** both tasks still list send-capable connectors and a push-to-main path (BUYER_TASK_PERMISSION_AUDIT_16DEC.md).
- **Acceptance test:** connector list of each task contains no send, campaign, approval or push capability.

## 4. Timezone validation
- **Required:** each buyer's zone comes from a verified source. Headquarters are not used.
- **Current:** IANA data verified (tests/test_timezone_data.py). No buyer zone verified.
- **Acceptance test:** rows without a verified zone are blocked.

## 5. Duplicate prevention and concurrency
- **Required:** duplicate by normalised email, domain and contact-and-step; one Sender execution at a time.
- **Existing offline coverage:** file lock and claim tests (ClaimStore, run_lock).
- **Gap:** n8n's own execution model is untested.
- **Acceptance test:** duplicate contact-and-step blocked; two concurrent claims allow one send.

## 6. Overdue-row review
- **Required:** overdue approved rows go to review_required, unchanged in date and text, never sent without fresh recorded approval.
- **Current:** specified and tested offline. The two live nodes remain until removal is approved.
- **Acceptance test:** overdue row routed to review_required; date unchanged; no send.

## 7. Sender gate integration and test plan
- **Required:** the gate sits in front of the live send step; test on a copy first.
- **Current:** not integrated. No copy exists.
- **Acceptance test:** on a copy, the gate's decision matches the expected result for all 146 rows.

## 8. ChatGPT Reviewer recovery and independent review
- **Required:** an independent review verdict for each drafted message. Claude does not approve its own messages.
- **Current:** reviewer returns 502. Drafts are marked NOT REVIEWED.
- **Rule:** no bypass. No retry loop.
- **Acceptance test:** a test draft returns a verdict; a 502 blocks the draft.

## Nothing in this document is live
