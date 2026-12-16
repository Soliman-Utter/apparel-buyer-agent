# Phase 11. ChatGPT Reviewer 502: investigation (no call made, no self-approval)

## What is known (evidence in the repo and session notes)
- The reviewer is an MCP server (`ChatGPT_Reviewer`, tool `chatgpt_reviewer`). Its tool is configured as "connected" in `config/buyer_task_permissions.json` (classification KEEP).
- Repeated 502 responses were recorded in earlier phases (drafts marked NOT REVIEWED).
- Earlier session note (CLAUDE.md, 12 Dec): the n8n AI-credit gateway refuses calls since 12 Dec, "likely credits used up". That is a hypothesis.
- No reviewer source code, gateway config or error log is in this repository. Repo search found only documentation and dashboard UI references.
- In this phase I did NOT call the reviewer, so I did not generate a fresh 502.

## Cause
**NOT VERIFIED.** Most likely: the upstream AI gateway has no remaining credit or refuses requests (502 from the gateway, not from ChatGPT). Other possibilities: an expired gateway key or a gateway-side outage. The repository cannot distinguish them.

## How to verify (read-only, by Soliman)
1. Check the n8n AI-credit gateway balance and its last error in the n8n admin area.
2. If credits are the cause, top-up is a paid action and needs your approval. Not done here.

## What must not happen
- No self-approval by Claude.
- No substitute reviewer that is not approved by you.
- No retry loop. A single check per run is the rule.

## Current status
**BLOCKED.** Independent review is mandatory. Until the reviewer is restored, or you name an approved alternative independent reviewer, no buyer draft can pass review.
