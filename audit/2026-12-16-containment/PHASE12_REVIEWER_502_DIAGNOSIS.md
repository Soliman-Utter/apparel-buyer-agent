# Phase 12. ChatGPT Reviewer 502: diagnosis (evidence-based; no call made; no self-approval)

## Evidence (read-only)
1. **Workflow state:** `ChatGPT Reviewer for Claude` (uLPdONRdfjhGGHhw) is `active: true`, published, webhook `/webhook/chatgpt-review`. Last updated 15 Dec 2026 15:48:14 UTC.
2. **Review log** (ChatGPT Review Log njIfZPcC74rD3TbS, 181 rows, read and parsed):
   - 9 successful reviews on 15 Dec, the latest at **16:50:01 UTC**, model gpt-5-mini, est. cost about $0.001–0.005 each.
   - 17 failures on 15 Dec, 8 on 14 Dec and 6 on 13 Dec, all with the error "The resource you are requesting could not be found". The last failure was at **13:02:31 UTC on 15 Dec**.
   - **No row in the log contains "502".** No failure row records a credit or quota error.
3. **Timeline:** failures "not found" until 13:02 UTC on 15 Dec, the workflow update at 15:48, and successes from 16:22 onward. The fix appears to be the 15 Dec workflow update.
4. **Soliman's note in the Claude check task (15 Dec):** "the old ChatGPT review step in n8n no longer works". This matches the failure period but was written before the post-15:48 successes.
5. **The 502 itself:** the 502 reports in my earlier phases were not recorded by the workflow. A 502 that reaches the connector or gateway before the workflow runs would leave no log row.

## Diagnosis
- **The AI-credit hypothesis is not supported.** The log shows successful gpt-5-mini calls after the reported 502s. Credit problems would appear as failed rows, and none do.
- **The workflow-level errors (13–15 Dec) were "resource not found"** and stopped after the 15 Dec update. Most likely cause: a changed or missing webhook or sub-resource during editing. Not verified against the execution history.
- **The 502 reported in this session most likely comes from the connector or gateway layer**, before n8n. Consistent with: no log row for 502 events, and a live, active workflow. **NOT VERIFIED.**

## Recovery plan (no bypass, no self-approval)
1. Confirm the `ChatGPT_Reviewer` connector status in the Claude connector settings (read-only check). Reconnect it only if Soliman approves.
2. One approved test call with a benign synthetic draft, which writes one log row. Soliman approves that call. Expected: success row with a verdict. Cost about $0.001.
3. If the test returns 502 and writes **no** log row, the fault is outside n8n. Report it to the connector provider; do not retry in a loop.
4. If the test succeeds, the reviewer is restored for the buyer-hunting and approval flows.
5. **Open governance question:** the Claude check task (15 Dec) now reviews drafts. It is a Claude check, not an independent one. Does Soliman accept it as independent review, or restore the ChatGPT reviewer? CLAUDE.md requires independent review. This needs your decision.

## Status
**BLOCKED.** Cause NOT VERIFIED. No retries have been made in this phase. Drafts stay NOT REVIEWED.
