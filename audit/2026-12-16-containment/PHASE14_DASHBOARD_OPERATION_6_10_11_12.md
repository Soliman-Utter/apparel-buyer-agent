# Phase 14. Dashboard decisions 6, 10, 11, 12: exact operation and verification (NO WRITE AUTHORISED)

## Scope
Only these four records in `dashboard_decisions` (data table XHYWfO5qdxhQ22ot, project ayigwNrdVGnX4jlF). Each is currently `approved`, kind `manual`, with no target IDs.

## Before (read 16 Dec 2026)
| id | title | kind | status | target_ids | decided_at | result |
|---|---|---|---|---|---|---|
| 6 | Fix the Sender so late emails never go out at night or on weekends | manual | approved | (empty) | 2026-12-12T08:13:21Z | Approved – Claude will make this change in its next session |
| 10 | Move Christmas-week follow-ups to early January | manual | approved | (empty) | 2026-12-12T09:49:12Z | Approved – Claude will make this change in its next session |
| 11 | Sender: run only in buyers' sending hours on weekdays | manual | approved | (empty) | 2026-12-12T09:47:58Z | Approved – Claude will make this change in its next session |
| 12 | Open January follow-ups with a short New Year wish | manual | approved | (empty) | 2026-12-12T09:46:52Z | Approved – Claude will make this change in its next session |

Full-table baseline (16 Dec): 19 rows. Statuses: `approved` 4 (6, 10, 11, 12), `done` 10 (2?, see list), `sent_back` 3, `waiting` 1 (16), `test` 1. Re-count immediately before any write.

## Who can perform the change
- **Claude:** no tool updates an existing decision row. Not possible.
- **Apply workflow** (`YwwH9yqXJdy6HlBE`): acts only on `waiting` decisions. Not a route.
- **Soliman, in the n8n data-table view:** edit `status` on these four rows from `approved` to `sent_back`. Only supported route. UI steps NOT VERIFIED from here.

## Exact operation (for approval)
```
Table:   dashboard_decisions (XHYWfO5qdxhQ22ot)
Rows:    id = 6, id = 10, id = 11, id = 12
Column:  status
From:    approved
To:      sent_back
Other columns: no change (title, kind, detail, target_ids, new_status, new_body, decided_at, answer_note, result)
Number of rows changed: exactly 4
```

## Pre-write checks (immediately before)
1. Re-read the four rows: each `approved`, kind `manual`.
2. Re-read the full table: 19 rows (or the same count as the baseline).
3. Record the list of IDs with status `approved` and `waiting`. Expect `approved` = {6, 10, 11, 12} and `waiting` = {16}.

## Post-write verification (read-only, by Claude, after your change)
1. Re-read ids 6, 10, 11, 12: each `sent_back`. No other column changed.
2. Re-read the full table: the `approved` set is now empty. `waiting` is still {16}. Decisions 2, 3, 4, 5, 7, 8, 9, 13–15, 17–19 unchanged.
3. Confirm no outbox row changed: count `approved` rows in buyer_outreach_outbox before and after (record both; expect no difference).
4. Confirm the Sender is still `active: false`.

## Reversibility
Reversible. Setting `status` back to `approved` restores the previous state. No decision was applied, so no outbox row changes.

## Effect on scheduled runs
After the change, a run that checks CLAUDE.md for `status=approved` finds no items for 6, 10, 11 or 12. Runs still follow CLAUDE.md in other ways, so the revised prompt (PHASE14_APPAREL_CONTAINMENT.md) is still needed.

## Not done
No write was made. **Explicit written approval required before any change.**
