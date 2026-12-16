# Phase 9. Dashboard decisions 6 and 10: withdrawal records (NOT applied)

Status: **prepared only.** No live `dashboard_decisions` record, workflow or outbox row changed.

## Decision 6 withdrawal record (proposed)
```
decision_id:      6
current_status:   approved (manual)
proposed_status:  withdrawn
proposed_note:    WITHDRAWN. Superseded by the review_required spec. Overdue rows are never
                  moved, rescheduled or sent without a fresh recorded approval.
live_effect:      none on outbox rows or workflows
requires:         your approval of this exact change
```

## Decision 10 withdrawal record (proposed)
```
decision_id:      10
current_status:   approved (manual)
proposed_status:  withdrawn
proposed_note:    WITHDRAWN. Not reapplied. Existing January copies are under review
                  (Janie and Jack cancellation pre-check; Brax hold; nine unverified January rows blocked).
live_effect:      none on outbox rows or workflows
duplicate_effects_documented: rejected originals (decision 17) and January copies
                  (Janie 121, 132, 173, 200; Brax 114, 122) - see PHASE7_DECISION_CONFLICT_REGISTER.md
requires:         your approval of this exact change
```

## Decision 11
- Prerequisite only. No record change proposed in this phase.

## Decision 12
- Nine unverified January rows remain blocked. No change proposed.

## Not done
- Nothing applied. Waiting for your separate approval.
