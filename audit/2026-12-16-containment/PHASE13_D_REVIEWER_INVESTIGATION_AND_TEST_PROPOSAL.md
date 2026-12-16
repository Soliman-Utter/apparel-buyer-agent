# Phase 13 D. Reviewer: endpoint, logs, external actions, and a PROPOSED test (not executed)

## 1. Exact endpoint and workflow
- Workflow: `ChatGPT Reviewer for Claude` (uLPdONRdfjhGGHhw), active, published, version `4ec82597`, last updated 15 Dec 15:48:14 UTC.
- Endpoint: `POST https://soliman-utter.app.n8n.cloud/webhook/chatgpt-review`
- Auth: header `x-review-key` (value held in n8n; not written here). Missing or empty key returns 401 with no log row.

## 2. Nodes (read from the workflow)
1. Receive Draft from Claude (webhook)
2. Check Access Key (IF)
3. ChatGPT Reviewer (AI agent; model node `gpt-6.1-terra`; no built-in tools)
4. Prepare Log Row (Code): sets model text `gpt-5-mini` **hardcoded**, and estimates tokens and cost
5. Save to Review Log (data table `njIfZPcC74rD3TbS`, write)
6. Return Review to Claude (HTTP 200)
- Failure path: Prepare Failed Log → Save Failed Review (write) → Return Error (**HTTP 502 by design**) → Mark Run as Failed.

## 3. External actions it can take
- One call to the model provider per request.
- Writes to the ChatGPT Review Log table, and nothing else.
- **Cannot** send email, LinkedIn, WhatsApp or Snov/Apollo messages. It has no mail or outbox node.
- **Cannot** change outbox rows, decisions, workflows or credentials. No such node exists.

## 4. Logs (ChatGPT Review Log, 181 rows, parsed 16 Dec)
| Date (UTC) | Success | Failure | Error text |
|---|---|---|---|
| 13 Dec | 0 | 6 | "The resource you are requesting could not be found" |
| 14 Dec | 0 | 8 | same |
| 15 Dec | 9 (latest 16:50) | 17 (latest 13:02) | failures: same; successes after 16:22 |
- No log row contains "502". The workflow's own failure path writes its error text to the log, so a true workflow failure would appear here.
- n8n execution history is **not stored** for this workflow (save settings are `none`). Execution search returns 0. The log is the only record.

## 5. Diagnosis (evidence-based)
- The failures from 13 Dec to 13:02 on 15 Dec are model-call errors ("resource not found" is typical of a model or resource name that the key cannot reach).
- The workflow was updated at 15:48 UTC on 15 Dec. Successes followed from 16:22 UTC, so the current version works when called.
- **The 502 reported in this session has no log row.** The workflow writes a log row before returning 502, so that 502 did not come from this workflow's failure path. Most likely it failed before n8n (connector or gateway). **NOT VERIFIED.**
- **The model mismatch** (`gpt-6.1-terra` in the node, `gpt-5-mini` in the log) means the log's model and cost fields cannot be trusted. Which model served the 15 Dec successes is NOT VERIFIED.
- The AI-credit explanation is not supported by the log.

## 6. Proposed controlled test (NOT EXECUTED; needs your approval)
- **Route:** the ChatGPT_Reviewer connector tool used by Claude (its parameters are to be confirmed when the tool is loaded), or a single authenticated POST to the endpoint.
- **Exact input:**
```
task:   CONNECTION TEST ONLY. No review of buyer content. Reply in the required format.
draft:  Connectivity test for Utter Sourcing review workflow. Not for sending.
source: phase13-connectivity-test
```
- **Expected result:** a success row in the review log with source `phase13-connectivity-test`, verdict, and a small cost (precedent: row 173 cost about $0.0001).
- **Side effects:** one row written to the ChatGPT Review Log. No outbox, decision, workflow, or buyer effect.
- **Limit:** one call only. If it returns 502 and writes no row, stop and report to the provider. No retry loop.

## 7. Independent-review status
The reviewer is independent of Claude. The **Claude check before email approval** task is **not** an independent reviewer: it is Claude checking Claude's drafts. Soliman must decide whether that counts.

## 8. Not done
No test was run. No credentials were read or written. No workflow was changed. **STOP. Explicit approval required for the test call.**
