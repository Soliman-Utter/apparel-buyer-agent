# Phase 12. n8n isolated test copy: technical plan (planning only, nothing created)

## A. Porting the Python gate to JavaScript
- **Scope to port:** `load_policy`, `norm_email`, `norm_domain`, `company_key`, `dup_key`, `content_hash`, `domain_in_scope`, `Suppression.check`, `ApprovalStore.as_context`, `evaluate`, `route`, `plan_run`, `overdue_rows`. Claim and lock logic is handled differently (section C).
- **Single file:** one n8n Code node named `Sender gate (JS)`. It takes items in, returns a plan. It has no network call and no credential.
- **Policy:** embed `config/sender_policy.json` as a constant in the code. A policy hash is written to the audit log so a changed policy is visible.
- **Content hash:** SHA-256 must match Python's `hashlib.sha256` on the same UTF-8 bytes. Risk: the Code node may not allow `require('crypto')` on this instance. **NOT VERIFIED.** Fallback: a pure-JS SHA-256 implementation, tested against published test vectors and the Python output.
- **Timezone:** use `Intl.DateTimeFormat` with IANA zone names. Cross-check the offset for a fixed table of instants (including March/April and October/November DST boundaries, and Vancouver and Winnipeg fixed offsets) against Python `zoneinfo`. Any mismatch fails the build.
- **Holidays:** the holiday table is data, not code. Load the same table JSON into both versions. An unsupported year fails closed.

## B. Testing the JS port against the Python reference
1. **Golden fixtures:** export from Python a JSON file of about 60 synthetic cases: input rows, policy, history, approvals, suppression, and the expected `route` and `reasons`. Cases cover all 24 Phase 10 scenarios.
2. **Differential run:** run the same fixtures through the JS function (locally with Node, offline) and through the n8n copy. Compare route and reasons exactly. Any difference fails.
3. **Property tests:** random synthetic rows, checking that the JS and Python results match.
4. **Fail-closed tests:** missing field, unknown step label, unknown country, missing zone, unsupported holiday year, malformed date. Each must return BLOCKED or REVIEW_REQUIRED in both.
5. **Acceptance:** zero differences on all fixtures. Any difference blocks promotion of the JS port.

## C. Concurrency and locking in n8n
- The Python `flock` claim does not exist in n8n. The n8n copy needs its own claim.
- **Proposed claim (needs schema approval, test copy only first):** add `claim_token` and `claimed_at` to the test outbox. Step 1: update the row where `id = X` and `status = approved`, setting `status = sending` and `claim_token = <random>`. Step 2: read the row back and proceed only if `claim_token` matches.
- **Known race:** if run A reads back before run B writes, both could proceed. The read-back check does not fully close this.
- **Stronger option (preferred to test):** rely on the atomic filtered update. Only one UPDATE matching `status = approved` can succeed. The node must return the number of matched rows. **NOT VERIFIED** whether the n8n data-table update returns matched rows. Test it. If it does, only the run that gets count = 1 sends.
- **Concurrency test:** trigger 3 manual executions at the same moment against the same test row. Record the execution IDs and the `test_outbox` result. Exactly one `sent_test` row must exist per test ID.
- **Test-harness limit:** whether n8n runs manual executions concurrently is **NOT VERIFIED** on this instance. The test records what it observes.
- **Emergency pause:** a single row in `test_control` (`paused = true`) that the gate reads first. The same check is required in production.
- **Idempotency:** a send is recorded before and after the SMTP step. Real SMTP cannot be made idempotent here. Production risk noted.

## D. Excluding production credentials and tables
- The copy is created in a **separate n8n project**, with no credentials shared into it.
- Export check before activation: zero `credentials` keys in the copy JSON.
- Table check: zero references to production table IDs `waD5iDdAgl3YInSQ`, `XHYWfO5qdxhQ22ot`, `pH8E8lFHum9QeZpW`, `63ZwwamqJiNcyWG2`, `njIfZPcC74rD3TbS` (review log), `YwwH9yqXJdy6HlBE` (apply), `uLPdONRdfjhGGHhw` (reviewer), `KG7ZC840xwmmQ0C1` (Sender). Only `test_*` tables may appear.
- Webhook check: zero webhook nodes (no production URLs can call the copy).
- Trigger check: manual trigger only, no schedule.

## E. Proving no real buyer email or production write is possible
1. **Static:** the copy JSON has no `emailSend`, `gmail`, `microsoftOutlook`, `httpRequest`, Snov, Apollo, LinkedIn or Slack node. The "Record only" node replaces the send.
2. **Runtime:** before and after each test run, record a row count and hash of `buyer_outreach_outbox`, `dashboard_decisions`, `buyer_replies`, `hot_buyers` and the review log. All must be identical.
3. **Recipients:** all test recipients use reserved `.test` domains, which cannot receive mail.
4. **Execution log:** the execution must show no node named send and only `test_*` writes.
5. **Teardown:** deleting the copy and test tables is a separate approved step.

## F. Blockers and approvals needed before creation
- Creating a project, tables, a workflow and any execution each need your written approval.
- The JS port is a development task (allowed now), but deploying it anywhere needs approval.
- Two NOT VERIFIED items: crypto availability in the Code node, and whether the data-table update returns matched rows.

## G. Not done
No project, table, workflow or execution was created. Production Sender stays inactive and unpublished.
