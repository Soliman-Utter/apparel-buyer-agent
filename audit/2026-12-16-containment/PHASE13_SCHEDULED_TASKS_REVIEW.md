# Phase 13 A. Scheduled task review: CLAUDE.md, approved decisions, push to main (read-only; nothing changed)

## Apparel buyer daily run (`trig_01EN5mahSZQggC7XTPm68Fvv`)
- **Schedule:** Mon–Fri 09:43 Dhaka. Next 17 Dec 03:44 UTC. Enabled.
- **Reads CLAUDE.md:** **yes**, explicitly in step 2 ("Read CLAUDE.md, buyer-profile.md and daily-run.md").
- **Approved decisions:** its prompt does not mention decisions. CLAUDE.md does, saying to check `dashboard_decisions` for `status=approved` manual items and do them. Since the run reads CLAUDE.md, it can act on decisions 6, 10, 11, 12. **Risk: yes (instruction-level).**
- **Pushes to main:** **yes**, step 6: "Commit the changes to data/, drafts/ and reports/ and push to main."
- **Outbox writes:** writes `draft` rows only (step 5 and the hard limits). Also says "AFTER APPROVAL" rows are not in this prompt.
- **Connectors:** Apollo, Snov, n8n, ChatGPT-Reviewer, Google Drive, Supermetrics. Permitted-tool lists are empty, so tool access is NOT VERIFIED and not inferred.
- **Notifications:** push on.

## Buyer hunting daily run (`trig_01J74jzPU38RXfeq8b65AwbH`)
- **Schedule:** Sun–Thu 08:47 Dhaka. Next 17 Dec 02:51 UTC. Enabled. Permission mode: auto.
- **Reads CLAUDE.md:** **no**, per its prompt. "READ FIRST" names Drive PROJECT_STATUS.md and memory files. Whether those reference CLAUDE.md is NOT VERIFIED.
- **Approved decisions:** not mentioned in its prompt. **Risk: low, but not zero** if PROJECT_STATUS.md or memory points to CLAUDE.md.
- **Pushes to main:** **no** step in its prompt. Output goes to a Drive report.
- **Outbox writes:** prompt forbids them during the automatic run. It has an "AFTER APPROVAL" path that adds one `approved` row only when Soliman approves a specific prospect and its final wording in-session. That path is a risk if a session misreads approval.
- **Connectors:** Microsoft 365 (send-capable), Apollo, Snov, n8n, ChatGPT_Reviewer, Google Drive, Google Sheets, Claude Docs, Claude Code Remote. Permitted-tool lists empty; NOT VERIFIED.
- **Hard limits in prompt:** no email or LinkedIn send, no Apollo or Snov credits, no workflow changes.

## Summary of exposure
| Item | Apparel | Buyer hunting |
|---|---|---|
| Reads CLAUDE.md | yes | no (per prompt) |
| Could act on approved decisions | yes (via CLAUDE.md) | low |
| Pushes to main | yes | no |
| Can send email (connector) | no tool named, but Microsoft 365 is absent; n8n present | Microsoft 365 present |
| Can add approved rows | no | only with in-session approval |

## Not changed
No prompt, schedule, permission, connector or enablement was changed. Any change needs your separate approval.
