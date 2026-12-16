# D and E. Effective permissions and implementation plan for both buyer tasks (16 Dec 2026)

Status: D PARTIALLY VERIFIED (configuration read; effective tool list NOT VERIFIED). E PROPOSED. Nothing changed in production.

## D. What was read (read-only, `get_trigger`)

### Task 1: "Utter Sourcing – Buyer hunting daily run" (trig_01J74jzPU38RXfeq8b65AwbH)
- Enabled. Schedule `CRON_TZ=Asia/Dhaka 47 8 * * 0-4`. Next run 17 Dec 02:51 UTC. Last fired 16 Dec 02:51 UTC.
- Connectors attached: Claude_Docs, ChatGPT_Reviewer, Microsoft_365, Google_Drive, Google_Sheets, Claude_Code_Remote, snov_io, Apollo_io, n8n.
- `permitted_tools`: empty on every connector. `tool_policy_overrides`: empty on every connector.
- `derived_state.permission_mode`: **auto**. Documentation says Auto runs most tool calls without asking.
- Prompt (stored, read in full): says research only, no sends, no outbox writes, no workflow changes. It also contains a path ("AFTER APPROVAL") that adds an `approved` outbox row when Soliman approves a specific prospect in-session. Under auto mode this is text only, not a technical block.

### Task 2: "Apparel buyer daily run" (trig_01EN5mahSZQggC7XTPm68Fvv)
- Enabled. Schedule `CRON_TZ=Asia/Dhaka 43 9 * * 1-5`. Next run 17 Dec 03:44 UTC. Last run succeeded 16 Dec 03:47 UTC.
- Connectors attached: Apollo-io, snov-io, n8n, ChatGPT-Reviewer, Google-Drive, Supermetrics-Marketing-Analytics.
- `permitted_tools`: empty; `tool_policy_overrides`: empty.
- `derived_state.permission_mode`: not reported (no mode field present).
- Prompt (stored, read in full): says drafts only in the outbox (`draft`), with one `approved` row possible under "AFTER APPROVAL". It also says **"Commit the changes to data/, drafts/ and reports/ and push to main."** That conflicts with the development-branch rule and the no-merge instruction.

### Not verified
- The **actual tool list** each run receives. The configuration shows no tool allow-list, so the effective set is presumed to be every tool on each connector. This is **NOT VERIFIED**. The earlier audit noted that empty fields should not be read as "no restriction", and this step agrees.
- Whether `Microsoft_365`, `snov_io`, `Apollo_io` send tools are callable. Not tested, and must not be tested live.
- Whether Supermetrics can send ads or campaigns. Not checked.

## E. Implementation plan (development only; production changes need separate approval)

### Task 1 (research only)
1. Remove `Microsoft_365`, `snov_io`, `Apollo_io` (credit and campaign tools), and `Claude_Code_Remote` from the connector list. Keep read tools only for Claude_Docs, Google_Drive, Google_Sheets, ChatGPT_Reviewer, n8n.
2. n8n: read-only tools only (`get_data_table_rows`, `search_data_tables`, `get_workflow_details`). No `add_data_table_rows`, `publish_workflow`, `unpublish_workflow`, `update_workflow`, `execute_workflow`, `test_workflow`.
3. Remove the "AFTER APPROVAL" path from the prompt.
4. Change the permission mode from auto to a mode that asks (requires separate approval).

### Task 2 (daily drafts)
1. Apollo and snov: limit to search and enrich tools with an explicit credit-approval step. Remove credit-spending tools (reveal, verify, campaign).
2. n8n: keep `get_data_table_rows`, `search_data_tables`, `add_data_table_rows` (draft rows only). Remove any update or delete tool.
3. Remove the push-to-main step. Output goes to a branch named `claude/*` only, or to a report file.
4. Remove the "AFTER APPROVAL" path that adds `approved` rows.
5. Remove Supermetrics (no need for ads data in buyer research).

### Test before any production change
- Test the reduced tool list in a copy of the task, not the live one.
- Check that every forbidden tool name is absent from the list (the test in `tests/test_sender_controls.py::BuyerTaskPermissionBoundaries` covers the target spec in `config/buyer_task_permissions.json`).

## Decisions required from Soliman
1. Approve the connector removals for both tasks.
2. Approve changing the research task permission mode from auto.
3. Approve removing the "AFTER APPROVAL" path from both prompts.
4. Approve removing the push-to-main step from the daily task.
