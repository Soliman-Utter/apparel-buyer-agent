# J. Implementation and rollback plan (PROPOSED)

Every phase needs Soliman's written approval before it starts. Phase 0 is done.

## Phase 0 — dev branch, done (16 Dec)
- Audit package, `send_slot.py` fixes, 19 unit tests, `.gitignore`.
- Rollback: `git revert` the commits on `claude/dreamy-ramanujan-ouzdoo`. Nothing outside the repo changed.

## Phase 1 — stop the bleeding (needs approval)
1. Pause or narrow "Buyer hunting daily run" (remove write and send connectors).
2. Stop the daily run pushing to `main`.
3. Soliman reviews the 146 approved rows (or at least the 100 read plus the remaining 46) and retires any he does not want, by dashboard decision.
4. Decide DXL rows 223 and 233 (held or send 17 Dec).
- Rollback: re-enable the task with `update_trigger`; restore status with a dashboard decision.

## Phase 2 — Sender controls (needs approval, change control)
1. Replace the ID skip list with status-based holds. Copy the workflow to a TEST version first.
2. Add holiday, window, approval-code, suppression and cap checks.
3. Add global pause and idempotency.
- Test: TEST workflow with TEST tables, the U-series checks, and a dry run that returns rows without sending.
- Rollback: `get_workflow_history` then `restore_workflow_version`; or unpublish the new version.

## Phase 3 — compliance (needs Soliman and legal review)
1. Opt-out wording decision; add to every automated email.
2. Live suppression table; Sender reads it.
3. LEGAL REVIEW REQUIRED items answered (Canada, UK, EU, US).
4. Retention rule applied.

## Phase 4 — skills and rules
1. Read the 15 Dec skill-update batch and reconcile the skill set (Skill 04 gap).
2. Adopt one rulebook (B) and retire the duplicates in CLAUDE.md and task prompts, with Soliman's approval.

## Phase 5 — dashboard
1. Decide which spec is authoritative (V7.17 or V7.22).
2. Live tests on TEST tables only, with Soliman's approval.
3. Publish only after approval.

## Monitoring during any phase
- Check the Sender run log every 30 minutes for a week after each change.
- Count approved rows that are skipped or not sendable each morning.

## Global rollback
Stop: pause the Sender workflow (unpublish) and the buyer-hunting tasks. Revert repo commits on the dev branch. No destructive action is needed to roll back; rows are changed only by status.
