# Buyer-hunting tasks: permission audit (16 Dec 2026, read-only)

Source: `list_triggers` (enabled tasks), read-only. No task was changed.

## Task 1: "Utter Sourcing – Buyer hunting daily run" (trig_01J74jzPU38RXfeq8b65AwbH)
- Enabled. Cron Sun to Thu 08:47 Dhaka. Last fired 16 Dec 02:51 UTC. Next run 17 Dec 02:51 UTC.
- Connectors on the task: Claude_Docs, ChatGPT_Reviewer, **Microsoft_365**, Google_Drive, Google_Sheets, Claude_Code_Remote, **snov_io**, **Apollo_io**, **n8n**.
- `permitted_tools` and `tool_policy_overrides` are **empty** for every connector. Whether that means all tools are allowed is **NOT VERIFIED**; treat it as unrestricted until confirmed.
- Send-capable routes available through those connectors (from the tool catalogue in this session):
  - Microsoft_365: outlook_send_mail, outlook_send_draft, outlook_forward_mail
  - snov_io: li_send_message, li_send_inline_message_realtime, li_in_mail, campaign_set_state, campaign_recipients_manage
  - Apollo_io: emailer_messages_send_now, emailer_campaigns_approve, emailer_campaigns_add_contact_ids
  - n8n: add_data_table_rows / update rows (the task prompt has an "AFTER APPROVAL" path that adds an `approved` row to buyer_outreach_outbox)
- Prompt contradicts itself: the hard limits say no outbox writes and no email, but the "AFTER APPROVAL" path adds approved rows. The prompt is not a technical control.
- Prompt also reads the live Sender and Reply Watcher executions, and the Sender is now paused.
- Containment proposal (unchanged, awaiting approval): remove Microsoft_365, snov_io and Apollo_io; limit n8n to read.

## Task 2: "Apparel buyer daily run" (trig_01EN5mahSZQggC7XTPm68Fvv)
- Enabled. Cron Mon to Fri 09:43 Dhaka. Last fired 16 Dec 03:44 UTC, status SUCCEEDED. Next run 17 Dec 03:44 UTC.
- Connectors: **Apollo-io**, **snov-io**, **n8n**, ChatGPT-Reviewer, Google-Drive, Supermetrics-Marketing-Analytics. `permitted_tools` empty (same NOT VERIFIED note).
- Writes to live n8n: adds `draft` rows to buyer_outreach_outbox and an approval-code batch. The prompt says never `approved`, but its "AFTER APPROVAL" path adds one `approved` row when Soliman approves a named prospect in session.
- Spends Apollo and Snov credits (up to 20 per day, under the exception in CLAUDE.md).
- Prompt says to commit and **push to main**. This conflicts with the dev-branch rule and with the instruction not to merge to main. Not changed here.
- Its "HELD OUTBOX PROTECTION" is text only.

## Related active tasks (not in the two above)
- "Claude check before email approval" (trig_01CQcU4oYFA7Z4k481qP5eJH), 10:24 Dhaka daily, last run succeeded 16 Dec. Reads and writes n8n dashboard_decisions and the ChatGPT Review Log. Sends nothing.
- "DXL merger check before Monica's email" (trig_01VL9Vm8vDAF9Qsd4DzgGVLr), one run 23 Dec 04:00 UTC. Its prompt says the DXL email "would go Tue 5 Jan". The table says rows 223 and 233 are dated 12 Jan and 26 Jan. The two disagree.
- "Buyer reply watch", "Fabric customer replies", "Morning brief", "Heartbeat": no send permission in the recorded connector list. The Buyer reply watch prompt has Gmail access to read mail only.

## What this means
- Neither buyer-hunting task has a technical block on sending. Both rely on prompt rules.
- "Apparel buyer daily run" can write `approved` rows, and that path is the main route to a new automatic send.
- Changes are for your approval only: remove send-capable connectors, remove the AFTER APPROVAL path, and stop the push-to-main step.
