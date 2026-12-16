# Phase 9. Sender gate development report (DEVELOPMENT ONLY, NOT DEPLOYED)

Scope: isolated development on branch `claude/dreamy-ramanujan-ouzdoo`. Not connected to n8n. Not deployed. Not merged to main.

## Changes made in this phase
1. `scripts/sender_gate.py`: **timezone verification** is now required. A row without `tz_verified: true` is blocked ("TIME ZONE NOT VERIFIED ... company HQ is not a source").
2. `scripts/sender_gate.py`: **reply stop**. A contact with a `replied` history row is blocked from cold steps 1–3 ("CONTACT HAS REPLIED"). Replied history now counts toward duplicate and contact-limit checks.
3. Fixtures in `tests/test_sender_controls.py` and `tests/test_sender_gate.py` now declare `tz_verified: True`.
4. New tests in `tests/test_phase9_gate.py` (15 tests).

## Test evidence
- Full offline suite: `python3 -I -m unittest discover -s tests` → **111 tests, 1 skipped, OK.**
- Before the reply-stop change, the reply-stop test failed (the only failure). After the change, all pass.
- Phase 9 coverage by requirement:

| Requirement | Test(s) | Result |
|---|---|---|
| Approval code and approver | existing approval tests (allowlist, format, note-is-not-approval) | PASS |
| Content hash and invalidation after edits | existing invalidation tests | PASS |
| Exact-domain suppression | test_kiabiasia_domain_blocks_that_domain_only; test_kiabi_com_and_other_domains_are_not_blocked | PASS |
| Subdomain of suppressed domain | test_subdomain_of_suppressed_domain_is_a_known_gap | **Known gap: not blocked by design (decision needed)** |
| Contact suppression | existing suppression tests | PASS |
| Duplicate prevention | existing + test_janie_style_step3_chain_blocks_every_copy | PASS |
| Company limit (2 per rolling 7 days) | test_company_two_per_rolling_seven_days_blocks_third; test_company_limit_window_is_rolling_seven_days | PASS |
| Contact limit (3 total) | test_contact_three_total_blocks_fourth | PASS |
| Cold spacing (5 days) and greeting exemption | test_cold_followup_inside_five_days_is_blocked; test_greeting_is_exempt_from_cold_spacing | PASS |
| Verified timezone and window | test_unverified_zone_blocks; test_zone_inferred_from_company_headquarters_blocks; test_missing_verification_flag_blocks; existing window tests | PASS |
| Overdue routed to review, never rescheduled | existing overdue tests | PASS |
| Retry and concurrency | existing claim and lock tests; test_failed_send_goes_to_review_never_auto_retried | PASS |
| Emergency pause | existing pause tests | PASS |
| Failed, rejected, cancelled, replied, sent | test_replied_cancelled_rejected_sent_are_never_sendable; test_failed_send_goes_to_review_never_auto_retried | PASS |
| Reply stop | test_contact_who_replied_gets_no_further_cold_steps | PASS (after fix) |
| Fail closed on missing evidence | existing history, holiday-year and missing-zone tests | PASS |

## Known gaps (not closed in this phase)
1. **Subdomains** are not blocked by an exact-domain record. Decision needed.
2. **Limits are proposals** (2/7d, 3 total, 5-day spacing). Provisional, per your earlier approval.
3. **Greetings**: the gate allows a greeting only with `active_conversation`. The source of that flag is not built.
4. **n8n integration and test copy**: not done. The gate does not run inside n8n.
5. **Overdue node replacement**: specified and tested offline; the live nodes remain until removal is approved.
6. **Legacy classes** in the 146-row file are superseded but not yet signed off.

## Development-ready vs production-ready
- **Development-ready:** the gate logic and its offline tests (111 passing), subject to the gaps above.
- **Not production-ready:** no integration with the live Sender, no approval table, no suppression table, no test copy, no independent review, reviewer down (502), and the live Sender still has the unsafe overdue nodes and no approval-code check.
