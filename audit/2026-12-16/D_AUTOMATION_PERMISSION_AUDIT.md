# D. Automation permission audit

Date: 16 Dec 2026 · Source: `list_triggers` (read-only), n8n workflow list (read-only), task prompts

## 1. Scheduled tasks (all 8 are enabled, none paused)

| Task | Schedule (Dhaka) | Connectors granted | Can write outbox | Can send | Verdict |
|---|---|---|---|---|---|
| Apparel buyer daily run | Mon–Fri 09:43 | Apollo, Snov, n8n, Google Drive, ChatGPT reviewer, Supermetrics | Yes (drafts, `approved` prohibited) | Not directly. Apollo and Snov expose send tools, see §2 | **Over-permissioned** and writes to `main` |
| Utter Sourcing – Buyer hunting daily run | Sun–Thu 08:47 | Claude Docs, ChatGPT reviewer, Microsoft 365, Google Drive, Google Sheets, Claude Code Remote, Snov, Apollo, n8n | **Yes.** Prompt has an `approved` path | **Yes, via connectors** (Microsoft 365 send mail, Snov LinkedIn and campaigns, Apollo emailer) | **Critical.** Research task holds write and send-capable access. Duplicates the daily run. Undocumented in repo |
| Claude check before email approval | Daily 10:24 | n8n (plus reviewer log) | Writes dashboard decisions only (prompt forbids `approved`) | No | Acceptable with caveat: it edits draft wording via decisions that need Soliman's approval |
| Buyer reply watch | Daily 16:42 | No connector list stored (prompt reads Soliman's Gmail) | No | No (prompt forbids replies) | Acceptable. Auto-stops after 14 days with no reply |
| Fabric customer replies and visit plan | Saturdays 17:55 | Gmail (read), posts to chat | No | No | Acceptable. Not buyer hunting. Contains an MOQ and lead-time claim to confirm |
| DXL merger check | One-shot 23 Dec 10:00 | Web, read only | No | No | Acceptable |
| Morning brief | Daily 08:27 | No connector list stored | No | No | Acceptable |
| Heartbeat | 01:57, 07:57, 13:57 | No connector list stored | No | No | Acceptable |

## 2. Every route by which a buyer email or LinkedIn message could be sent

Restricting the n8n Sender does not disable these routes. They exist in connectors that scheduled tasks can reach:

| Route | Connector and tool family | Gated by n8n? |
|---|---|---|
| SMTP from company mailbox | n8n Sender workflow | Gated by status `approved` only |
| Gmail send | Gmail (`send_message`, `reply`, `forward`) | **No** |
| Outlook send | Microsoft 365 (`outlook_send_mail`, `outlook_send_draft`, `outlook_forward_mail`) | **No** |
| Apollo emailer | Apollo (`emailer_messages_send_now`, `emailer_campaigns_approve`, `emailer_campaigns_add_contact_ids`) | **No** |
| Snov campaigns and LinkedIn | Snov (`campaign_*`, `campaign_set_state`, `li_send_message`, `li_send_inline_message_realtime`, `li_in_mail`, `unibox_reply`) | **No** |
| Apollo and Snov sequences | Apollo `sequences_*`, Snov `campaign_create` | **No** |

**Finding:** the Buyer hunting run has Microsoft 365 and Snov LinkedIn/campaign reach. Its prompt forbids sending, but that rule is text only. The permission is not removed.

## 3. Required permission set (least privilege, PROPOSED)

| Role | Allowed | Not allowed |
|---|---|---|
| Research | Web search, free Apollo people search, Snov read-only database search, Drive read | Any send, any write to n8n, any credit spend, any Microsoft or Gmail send |
| Drafting | Write `status=draft` rows only, through a validator | Set `approved`, edit other rows, add rows without an approval code |
| Review | Read outbox, write dashboard decisions with `status=waiting` | Set `approved`, any send |
| Approval | Soliman only, on the dashboard | Any automation |
| Sending | n8n Sender only, after its own checks | Any other route |

## 4. Required actions (all need Soliman's approval — none taken)
1. Pause or narrow "Buyer hunting daily run", or remove its write and send connectors.
2. Remove write access from the daily run to `main`, and point it to the dev branch or to a review branch.
3. Remove Microsoft 365 and Snov send tools from any buyer-hunting task.
4. Document the Claude check task and its scope in the repo.
