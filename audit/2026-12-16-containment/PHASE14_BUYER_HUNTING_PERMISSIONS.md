# Phase 14. Buyer hunting task (`trig_01J74jzPU38RXfeq8b65AwbH`): permission findings and restriction PROPOSAL (nothing changed)

## Task facts (read 16 Dec 2026)
- Schedule: Sun–Thu 08:47 Dhaka. Next run 17 Dec 02:51 UTC. Enabled. Permission mode: auto.
- Prompt limits: no email or LinkedIn sends, no outbox edits during the automatic run, no n8n workflow changes, no paid credits, no contact with suppliers.
- Prompt "AFTER APPROVAL" path: adds one `approved` outbox row when Soliman approves a specific prospect and wording in-session.

## Connectors (all `permitted_tools` empty; effective permissions NOT VERIFIED)
| Connector | Write or send capability (from the tool list) | Needed for research? | Proposal |
|---|---|---|---|
| **Microsoft_365** | outlook_send_mail, outlook_send_draft, outlook_forward_mail, outlook_create_draft, outlook_update_draft, outlook_delete_draft, outlook_create_reply_draft, outlook_create_reply_all_draft, outlook_trash_thread, outlook_batch_delete_messages, sharepoint_upload_file, sharepoint_delete_item, sharepoint_move_item, outlook_create_event, outlook_respond_to_event | No | **Remove the connector.** The prompt needs no mail or calendar. |
| **Apollo_io** | Paid reveal, enrichment and emailer tools (emailer_*, people_match, organizations_enrich, contacts_create, sequences_create, tasks, calls) | Free people and company search only | Keep **search** tools only. Deny all emailer, sequence, contacts-write, enrichment, match and call tools. |
| **snov_io** | Campaign, LinkedIn (li_send_*, li_in_mail), unibox_reply, CRM write, senders, domain and email finders and verifiers (credit cost) | No | Deny all except free search. Deny campaign, li_, unibox_, senders_, crm_write, app_find_email and app_verify_email. |
| **Google_Drive** | create_file, update_file, share_file, trash_file | Create one report file | Allow **create_file** only, into the report folder. Deny update, share, trash, move. Read tools allowed. |
| **Google_Sheets** | append_values, update_values, batch_clear_values, update_spreadsheet, insert_dimension | Read only | Allow read tools only (get_spreadsheet, get_values). |
| **Claude_Docs** | create, delete, export | Not needed | Deny all except read. |
| **Claude_Code_Remote** | Can create sessions and send messages to other sessions | No | **Remove the connector.** |
| **n8n** | add_data_table_rows, update_workflow, publish_workflow, unpublish_workflow, execute_workflow, test_workflow, create_data_table, delete_data_table_column, rename tables | Read only | Allow read and search tools only (get_*, search_*). Deny every add, update, publish, unpublish, execute, test and delete. |
| **ChatGPT_Reviewer** | chatgpt_reviewer | Yes (review prospect messages) | Keep. Review is not approval. |

## Findings
1. Microsoft 365 is the only connector with send capability, and the research task does not need it.
2. Apollo and Snov expose paid reveal, enrichment and campaign tools. The prompt forbids credit spend, but the tools are reachable. Prompt rules are not a technical block.
3. n8n exposes write, publish and execute tools. The prompt forbids workflow changes, but the tools are reachable.
4. Claude Code Remote can create sessions, which is a route around the prompt.
5. The "AFTER APPROVAL" path lets an in-session approval add an outbox row. Remove it from the revised prompt.

## Proposed changes (NOT APPLIED; each needs approval)
1. Remove Microsoft_365, Claude_Code_Remote.
2. Restrict Apollo, Snov, n8n, Google_Drive, Google_Sheets and Claude_Docs to the tool allowlists above.
3. Replace the prompt with a research-and-report version (no AFTER APPROVAL path, no outbox writes, no send, no workflow changes), using the same rules as the Apparel proposal in `PHASE14_APPAREL_CONTAINMENT.md`.

## Unknowns
- Whether the task platform lets you restrict tools per connector. The task record shows empty `permitted_tools` and `tool_policy_overrides`. The update tool does not document connector changes, so the path is NOT VERIFIED.
- Whether the Microsoft 365 connector's tools are reachable from this task's runtime. NOT VERIFIED.

## Not changed
No connector, permission, prompt or schedule was changed. Each change needs your separate approval.
