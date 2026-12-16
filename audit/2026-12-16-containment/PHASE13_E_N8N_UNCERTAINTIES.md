# Phase 13 E. Three n8n uncertainties: evidence and resolution (planning only)

## 1. Crypto availability in the Code node
- **Evidence:** community reports say n8n Cloud makes `crypto` available inside Code nodes, and that self-hosted instances need `NODE_FUNCTION_ALLOW_BUILTIN` (community: https://community.n8n.io/t/error-cannot-find-module-crypto-in-code-node/30742 ; docs: https://docs.n8n.io/hosting/configuration/configuration-examples/modules-in-code-node).
- **Status:** NOT VERIFIED on this instance. Community sources only.
- **Resolution (chosen):** do **not** depend on `crypto`. Implement SHA-256 in pure JavaScript inside the Code node, tested against published FIPS 180-4 test vectors and against Python `hashlib.sha256` output on the same fixtures. This removes the dependency entirely.
- **Test (in test copy, later):** a Code node that hashes three known strings and compares to expected digests. Pass/fail is recorded.

## 2. Data-table update response and matched-row verification
- **Evidence:** the apply workflow reports "Applied to N row(s)" using the planned count (`Plan change` length), not the update output. So that text does not prove any row matched. Decision 17 reported 20, and 20 rows were later confirmed `rejected` by reading them (Phase 13). That confirms the effect on this instance, not the node's count.
- **n8n docs:** the data-table docs do not state a matched-row count for the Update operation. The REST API returns a boolean by default, or an array of updated rows with `returnData=true` (sources: https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.datatable/rows ; https://docs.n8n.io/connect/n8n-api/data-table). That is the REST API, not the node.
- **Status:** NOT VERIFIED at node level.
- **Resolution (test in copy):** run one update with a filter that matches exactly one row, and one that matches zero rows. Read the node's output with the execution tool (`includeData: true`). Record whether the output contains the matched rows and their count. Only a run whose node output shows exactly one matched row may proceed.
- **Design consequence:** the send gate must not rely on a count the node may not return. Use a claim row that is re-read and compared to a unique token (see 3).

## 3. Whether manual executions can genuinely run concurrently
- **Evidence:** n8n docs state that concurrency control applies only to **production** executions (webhook or trigger starts). Manual, sub-workflow and error executions are not subject to it (https://docs.n8n.io/deploy/use-n8n-cloud/understand-concurrency ; https://docs.n8n.io/hosting/scaling/concurrency-control).
- **Consequence:** a manual test would not exercise the production path. Concurrency must be tested through production-mode triggers (a webhook in the copy, with a secret header, and no send node).
- **Sample of apply-workflow executions (16 Dec):** timestamps show no overlap (about 2 seconds each, sequential). That shows nothing about concurrency.
- **Status:** NOT VERIFIED. The docs say production runs are queued and capped by a global limit, not per workflow. Whether two runs of the same workflow overlap on this plan is NOT VERIFIED.
- **Resolution (test in copy):** send three simultaneous webhook calls to the copy's test webhook, each trying to claim the same test row. Record each execution ID's start and end times (overlap proves concurrency) and the number of `sent_test` records (must be exactly one).
- **Locking design to test:** an atomic filtered update (`status = approved` → `sending`, with a unique claim token), then re-read and compare the token. The read-back alone can race (two runs can both read after both writes), so the test must also check that a second claim returns zero rows.

## Summary
| Question | Status | How resolved |
|---|---|---|
| Crypto in Code node | NOT VERIFIED (community only) | Avoid it: pure-JS SHA-256 with vector and Python tests |
| Data-table matched rows | NOT VERIFIED | Test in copy, reading node output |
| Concurrency | NOT VERIFIED; manual runs don't count | Test with production-mode webhooks in copy |

No test copy was created or activated. Creating it needs your written approval.
