# 7. Production change plan and rollback plan (NOT EXECUTED)

Nothing in this plan has been applied. Each step needs Soliman's written approval. Order matters.

## 7.1 Preconditions (all must be true before any step)
- P1: Sender stays paused (verified in this phase).
- P2: Soliman decides the 13 no-code rows scheduled for 17 Dec and the overdue rows in RECOVERY_REPORT_BY_RESUME_DATE.md.
- P3: Contact-history reconciliation is complete, or history stays blocked.
- P4: Limit values approved (document 5).

## 7.2 Steps
| # | Change | Live object | Who approves | Verification before next step |
|---|---|---|---|---|
| 1 | Record the effective tool list of both buyer tasks | read only | Soliman (none needed; read only) | list recorded |
| 2 | Remove send connectors from research task (document 2) | task trig_01J74jzPU38RXfeq8b65AwbH | Soliman | list_triggers shows the new connector set; one supervised cycle |
| 3 | Limit daily task connectors and remove AFTER APPROVAL and push-to-main | task trig_01EN5mahSZQggC7XTPm68Fvv | Soliman | one supervised cycle; no approved row created |
| 4 | Create data tables buyer_approvals and buyer_suppression (empty) | n8n data tables | Soliman | tables exist, empty |
| 5 | Import the gate as a read-only check node in a COPY of the Sender workflow, not the live one | test workflow copy | Soliman | copy run against a test table with known rows; output matches offline results |
| 6 | Replace the two too-late nodes (document 1) in the live Sender, keeping the workflow paused | live Sender | Soliman | pause still active; graph reviewed |
| 7 | Record approvals for rows Soliman chooses to keep | buyer_approvals | Soliman | each approval has the right hash |
| 8 | Resume the Sender with a 5-row cap, watched for one cycle | live Sender | Soliman (explicit resume) | each send matches a recorded approval |

## 7.3 Rollback
- Every step has a single undo:
  - Steps 2 and 3: re-add the removed connectors to the task (recorded list from step 1).
  - Step 4: delete the two empty tables (no data at risk).
  - Step 6: re-publish the pre-change version of the Sender (version id 34361996-469c-4f25-ae62-986a8a76aebc, the version the audit recorded). Keep the Sender paused while rolling back.
  - Step 8: pause the Sender again; the emergency pause is the workflow pause.
- Rows are never edited by these steps, so there is nothing to roll back in the outbox. The only row changes are the status to review_required in step 6 if overdue rows exist, which is reversed by setting them back to approved only on Soliman's instruction.

## 7.4 Stop conditions
- Any send without a recorded approval: pause the Sender at once, do not roll forward.
- Any row whose send time changed without Soliman's instruction: pause, report, do not roll forward.
