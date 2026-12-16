# 2. Buyer task permission reduction plan (NOT EXECUTED)

Target spec: `config/buyer_task_permissions.json` (development). Live tasks are unchanged. Current live state is taken from list_triggers on 16 Dec 2026 (read-only).

## 2.1 Task trig_01J74jzPU38RXfeq8b65AwbH, "Utter Sourcing – Buyer hunting daily run" (research role)
| Connector | Current | Target | Exact change | Reason |
|---|---|---|---|---|
| Microsoft_365 | connected, unrestricted | REMOVE | Remove connector from task | Has outlook_send_mail, outlook_send_draft, outlook_forward_mail |
| snov_io | connected, unrestricted | REMOVE | Remove connector | Has li_send_message, li_send_inline_message_realtime, li_in_mail, campaign_set_state |
| Apollo_io | connected, unrestricted | REMOVE | Remove connector | Has emailer_messages_send_now, emailer_campaigns_approve, emailer_campaigns_add_contact_ids |
| Claude_Code_Remote | connected | REMOVE | Remove connector | Not needed for research; can start sessions |
| n8n | connected, unrestricted | KEEP, READ ONLY | Allow only: get_data_table_rows, search_data_tables, get_workflow_details, search_workflow_executions | Prompt reads Sender and Reply Watcher executions |
| Google_Drive | connected | KEEP, READ ONLY | search_files, read_file_content, get_file_metadata | Prompt reads the contact-history file |
| Google_Sheets | connected | KEEP, READ ONLY | get_values, get_spreadsheet | Lead Database is read only |
| Claude_Docs | connected | KEEP, READ ONLY | read, query | Reads project docs |
| ChatGPT_Reviewer | connected | KEEP | chatgpt_reviewer | Review is an allowed read-like call; the reviewer is currently unavailable (502) |

Result: no task connector has any email, LinkedIn, campaign, approval or deployment tool.

## 2.2 Task trig_01EN5mahSZQggC7XTPm68Fvv, "Apparel buyer daily run" (research, draft writes)
| Connector | Current | Target | Exact change |
|---|---|---|---|
| Apollo-io | connected, unrestricted | KEEP, LIMITED | Allow only: apollo_mixed_companies_search, apollo_mixed_people_api_search, apollo_organizations_enrich. Removing emailer tools. Credit spend stays capped at 20 per day by prompt rule, which is text only: NOT technically enforced. |
| snov-io | connected, unrestricted | KEEP, LIMITED | Allow only: app_database_search_companies, app_domain_search_company_data. Remove all LinkedIn, campaign and CRM write tools. |
| n8n | connected, unrestricted | KEEP, LIMITED | Allow get_data_table_rows, search_data_tables, add_data_table_rows. No update, no delete, no workflow tools. Prompt forbids approved status; that is text only. |
| Google-Drive | connected | KEEP, READ ONLY | search_files, read_file_content, get_file_metadata |
| ChatGPT-Reviewer | connected | KEEP | chatgpt_reviewer |
| Supermetrics | connected | REMOVE | Not used by buyer research |
| Prompt | "AFTER APPROVAL" path adds approved rows | REMOVE PATH | Approval must happen only on the dashboard, never inside the research run |
| Git | push to main | REMOVE | Push only to claude/* branches |

## 2.3 Limits of this plan (verified)
- The current connector API does not show per-tool allow lists. Empty permitted_tools means NOT VERIFIED whether all tools are allowed. Step 1 of the production plan is to read the effective tool list of each task.
- A connector-level change removes the tool for the task only. It does not affect the Sender, the other tasks, or the dashboard.
- Prompt text is not a control. Only connector and tool removal, plus the n8n data table permissions, are technical controls.

## 2.4 Steps (for approval)
1. Record the effective tool list of both tasks (read-only).
2. Approve the connector removals in sections 2.1 and 2.2.
3. Apply to the research task first and run one supervised cycle (read only).
4. Apply to the daily task and run one supervised cycle, checking that no outbox row is added with approved status.
5. Remove the "AFTER APPROVAL" and push-to-main instructions from the daily task prompt.

## 2.5 Other tasks to review (not in scope)
- "Claude check before email approval" (writes dashboard_decisions). Keep as is; it writes decisions only.
- "DXL merger check" (23 Dec). Its prompt says 5 Jan; the outbox says 12 Jan and 26 Jan. Needs correction before it runs.
