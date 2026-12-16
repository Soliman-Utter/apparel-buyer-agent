# Phase 14. Reviewer connectivity test: exact request (NOT RUN; needs your approval)

## Route and schema
- Tool: `mcp__ChatGPT_Reviewer__chatgpt_reviewer` (the connector Claude uses). Parameters: `task` (string, required), `draft` (string, required). Documented as: "Send a draft written by Claude to ChatGPT (gpt-5-mini) for a second-opinion review... Does not send emails or contact anyone."
- Behind it: `POST https://soliman-utter.app.n8n.cloud/webhook/chatgpt-review`, with header `x-review-key` supplied by the connector and n8n credential. The key is not included in this request and is not printed.

## Exact input (single call)
```
task:
PHASE 14 CONNECTIVITY TEST ONLY. Do not review any buyer content. Reply in the required format: VERDICT, ISSUES, CORRECTED VERSION.

draft:
Connectivity test for the Utter Sourcing review workflow. This text is not for sending and contains no buyer information.
```
The test contains no buyer names, companies, emails or prices.

## Expected result
- Returns a verdict (`APPROVE` or `NEEDS CHANGES`) with issues and a corrected version, or a short error.
- Writes one row to the ChatGPT Review Log with status `success` (or `failed`), `source` `claude-mcp`, and `task` beginning "PHASE 14 CONNECTIVITY TEST".
- The `draft` and `task` text are stored in that log row, so no real buyer text may be used.

## Cost estimate
- About $0.0001 (the Phase 13 precedent, a connection test, cost $0.000084).
- The log's `model` and cost fields are unreliable: the node uses `gpt-6.1-terra`, and the log hardcodes `gpt-5-mini`.

## What the test cannot do (verified from the workflow's node list, Phase 13)
- **No buyer communication:** the workflow has no email, LinkedIn, WhatsApp or messaging node.
- **No production outbox or dashboard update:** no node reads or writes `buyer_outreach_outbox` or `dashboard_decisions`.
- **Only the review log is written:** one `Save to Review Log` (or `Save Failed Review`) node writes to ChatGPT Review Log `njIfZPcC74rD3TbS`.
- **No key exposure:** the request does not contain the key. The workflow's failure path returns an error message (not the key). The log does not record headers.

## Stop conditions
- If the response is HTTP 502 and no log row appears, stop. Report to the connector provider. Do not retry.
- If the response returns a verdict, log the row ID and verdict in the report. Do not repeat the test.
- Do not use the test as an approval for any buyer draft.

## Not done
Not run. **Explicit written approval required.**
