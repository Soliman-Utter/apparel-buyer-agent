# Phase 11. Decision pack and safe test-copy plan (16 Dec 2026)

## Summary
- **Nothing changed live.** The Sender is still `active: false`, `not_published`. No row, decision, table, workflow, permission, connector, credential or credit was touched. Nothing was sent.
- **Janie and Jack rows 121, 132, 173, 200:** `rejected` is appropriate in principle. The only supported route is a dashboard decision that needs your approval. **Rows 121 and 200 are not on the Sender's skip list**, so they are safe only while the Sender is paused.
- **Kiabi:** final record unchanged from Phase 10 (`kiabiasia.com` plus `.kiabiasia.com` subdomains; kiabi.com and ITFAS excluded). Not written.
- **Dashboard decisions:** 6, 10, 11 and 12 are still `approved` and manual, so a future run can act on them. Decision 4 has already changed row 27 and conflicts with your hold.
- **n8n test copy:** plan only. Not created.
- **ChatGPT Reviewer 502:** cause NOT VERIFIED (most likely credit or gateway). Still blocked. Not bypassed.

## 1. Janie and Jack (rows 121, 132, 173, 200)
- Is `rejected` appropriate? **Yes.** No approval code, never approved, and the Sender only sends `approved` rows. `rejected` is the documented retirement status (decision 17 precedent).
- Supported route to update an existing row: **one**, a dashboard decision of kind `set_status` (rejected), applied by the existing "Apply dashboard decision" workflow after your approval. No production workflow change is needed.
- No tool can update or delete an existing row directly. No workaround was used.
- Row 27: unchanged and on hold. Approval code present; Tamika unverified.
- Detail: `PHASE11_JANIE_JACK_ROUTE_AND_SKIPLIST.md`.

## 2. Kiabi suppression (proposed, not written)
- Table and record: as in `PHASE10_KIABI_SUPPRESSION_DESIGN.md`.
- Final record: `scope_domain = kiabiasia.com`, `include_subdomains = true`, `reason_code = BUYER_DECLINED`, `domain_status = NOT VERIFIED`, `evidence_refs = buyer_replies#4; outbox#11,70,169`, effective from 2026-12-15T05:31:16Z, no expiry.
- Boundary logic: exact match, or the recipient domain ends with `.kiabiasia.com`. No substring match.
- Tests: 8 pass (exact, subdomain, kiabi.com not matched, lookalikes, ITFAS and related domains, case and www, empty domain, end-to-end block).
- Excluded: kiabi.com, ITFAS, parent entities.

## 3. Dashboard decisions 6 and 10
- Current records and effects: `PHASE11_DASHBOARD_DECISIONS_6_10_11_12.md`.
- Documented status vocabulary: decisions use `waiting`, `approved`, `done`, `sent_back`, `test`. Outbox uses `rejected` for retirement. `withdrawn` does not exist.
- Withdrawal without touching unrelated decisions: **yes, via Soliman's "Send back" on decisions 6 and 10 (recommended; needs his UI action, NOT VERIFIED whether the UI allows it on an approved item).** A new withdrawal row is the alternative. Changing the daily-run prompt is the strongest protection but needs approval.
- Not applied.

## 4. n8n test copy
- Full plan: `PHASE11_N8N_TEST_COPY_PLAN.md`.
- Proofs: static scan of the copy JSON (no send, credential or production IDs), production table snapshots before and after, execution-log check, reserved `.test` recipients, teardown.
- Blockers: the gate is Python, not JS; n8n concurrency untested.

## 5. ChatGPT Reviewer 502
- `PHASE11_CHATGPT_REVIEWER_502_INVESTIGATION.md`. Cause NOT VERIFIED. Not called this phase.

## 6. Remaining blockers
1. Janie and Jack rows 121, 132, 173, 200: not retired.
2. Row 27 body changed by decision 4; decision 4 conflicts with your hold.
3. Decisions 6, 10, 11, 12 still approved and actionable by a run.
4. Sender skip list omits rows 121 and 200.
5. Kiabi record not written; domain NOT VERIFIED.
6. Gate not connected; no JS port; no test copy.
7. ChatGPT Reviewer down; no independent reviewer.
8. Buyer timezones unverified; both buyer tasks still send-capable.
9. 77 unreconciled rows and 21 deferred merges remain.

## 7. Decisions required from you
1. **Janie and Jack:** approve a dashboard decision that sets rows 121, 132, 173, 200 to `rejected` (adding that decision row is a write, so approve it first). Or name another status.
2. **Decisions 6 and 10:** send back on the dashboard yourself, or approve adding a withdrawal decision, or approve changing the daily-run prompt.
3. **Decisions 11 and 12:** confirm they stay prerequisites only and are not to be acted on.
4. **Decision 4:** approve recording a conflict note against decision 4 (a new decision, needs approval).
5. **Test copy:** approve, or decline, the plan. Each creation step needs separate approval.
6. **ChatGPT Reviewer:** check the n8n AI-credit balance and restore, or name an approved independent reviewer.
7. **Sender:** keep paused and unpublished until you give separate written authorisation.
