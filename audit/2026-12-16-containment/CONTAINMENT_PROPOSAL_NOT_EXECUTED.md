# Containment proposal (16 Dec 2026): NOT EXECUTED

No task, connector, workflow, row or schedule was changed. Each item below needs Soliman's explicit approval.

## A. Most urgent: approved rows that will send automatically 16 to 18 Dec
The live Sender (workflow KG7ZC840xwmmQ0C1, every 30 min) sends any row where `status=approved`, `send_after` is within the last 60 min, and the row is not on its hard-coded skip list. **It does not check `approve_batch`.** Nineteen unskipped rows fall due 16 to 18 Dec. Thirteen of them have **no approval code** (classified MISSING APPROVAL EVIDENCE):

| id | due (UTC) | step | code | company |
|---|---|---|---|---|
| 183 | 17 Dec 04:15 | greeting | no | Mayoral |
| 64 | 17 Dec 04:55 | greeting | yes | SDV Partners |
| 217 | 17 Dec 09:14 | 1 | **no** | Lager 157 |
| 103 | 17 Dec 09:20 | greeting | **no** | Molis & Co |
| 236 | 17 Dec 09:37 | 1 | **no** | PME Legend |
| 67 | 17 Dec 09:50 | greeting | yes | Quelton |
| 220 | 17 Dec 09:52 | 1 | **no** | MR MARVIS |
| 219 | 17 Dec 10:03 | 1 | **no** | MAC Jeans |
| 221 | 17 Dec 10:24 | 1 | **no** | Nudie Jeans |
| 222 | 17 Dec 10:31 | 1 | **no** | FatFace |
| 22 | 17 Dec 10:52 | 2 | yes | JoJo Maman Bébé |
| 25 | 17 Dec 15:08 | 2 | yes | Deux par Deux |
| 210 | 17 Dec 15:20 | 2 | **no** | Paul Fredrick |
| 216 | 17 Dec 15:33 | 1 | **no** | J.Jill |
| 212 | 17 Dec 15:41 | 1 | **no** | Faherty |
| 215 | 17 Dec 15:52 | 1 | **no** | Vineyard Vines |
| 214 | 17 Dec 16:09 | 1 | **no** | GALLS |
| 213 | 17 Dec 16:13 | 1 | **no** | Simons |
| 211 | 17 Dec 18:17 | 1 | **no** | DUER |

Notes:
- Rows 210 to 222 and 236 are "CLAUDE CORRECTED" or "DOMAIN FIX" first emails. Their notes claim Soliman approved them in chat. A chat claim is not a recorded approval.
- Greetings 183, 103, 64, 67 go to Mayoral, Molis & Co, SDV Partners and Quelton. The holiday rules allow greetings only to buyers with an active conversation. The table has no conversation field, so this is NOT VERIFIED.
- **Decision required (before 17 Dec 04:15 UTC, the first due time):** either confirm each row for sending, or stop these rows. Options that need approval, each with its own effect:
  1. Set the 13 no-code rows to `held` (live row edit, by Soliman or on approval).
  2. Pause the live Sender workflow KG7ZC840xwmmQ0C1 until the safeguards are tested. Effect: stops all sends, including the 6 coded rows. This is the only global stop available.
  3. Add the 13 ids to the Sender's skip list. Effect: a workflow edit, the same weak control as today.

## B. Research task trig_01J74jzPU38RXfeq8b65AwbH "Utter Sourcing – Buyer hunting daily run"
- Schedule (from list_triggers, session 1; NOT re-verified in this pass): Sun to Thu 08:47 Dhaka, enabled.
- Connectors recorded in session 1: Claude_Docs, ChatGPT_Reviewer, Microsoft_365, Google_Drive, Google_Sheets, Claude_Code_Remote, snov_io, Apollo_io, n8n.
- Send-capable routes in the connectors that were listed (names from the MCP tool catalogue available in this session; not verified against the task's own tool list):
  - Microsoft_365: outlook_send_mail, outlook_send_draft, outlook_forward_mail
  - snov_io: li_send_message, li_send_inline_message_realtime, li_in_mail, campaign_set_state, campaign_recipients_manage
  - Apollo_io: emailer_messages_send_now, emailer_campaigns_approve, emailer_campaigns_add_contact_ids
  - n8n: add_data_table_rows (the task's prompt has an "AFTER APPROVAL" path that writes `approved` rows)
- Minimum change to make it research-only: remove Microsoft_365, snov_io and Apollo_io from the task; limit n8n to read-only (or remove it, since the task can then no longer write approved rows).
- Is pausing needed to stop immediate risk? Pausing the task stops new approved rows being added. It does not stop the Sender from sending rows already in the table, so pausing alone does not address section A.
- Effect on other tasks: removing connectors from this task does not change the Sender (n8n runs on its own schedule). The other buyer-hunting task "Apparel buyer daily run" (trig_01EN5mahSZQggC7XTPm68Fvv) also holds Apollo, Snov and n8n connectors and its prompt says to commit to main. It needs the same review and is not covered here.

## C. Items deliberately NOT done
- No pause, disable, reconfigure or connector change for either task.
- No row was edited, approved, rejected or retired.
- No Sender, n8n workflow or dashboard change.
- No email, LinkedIn or WhatsApp sent. No paid Apollo or Snov credit used.
