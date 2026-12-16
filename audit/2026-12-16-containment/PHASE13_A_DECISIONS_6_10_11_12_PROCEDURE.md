# Phase 13 A. Procedure to change decisions 6, 10, 11, 12 from approved to sent_back (NOT EXECUTED)

## 1. Re-read (16 Dec 2026, data table XHYWfO5qdxhQ22ot, project ayigwNrdVGnX4jlF)
| id | kind | status | target_ids | Intended effect (as recorded) |
|---|---|---|---|---|
| 6 | manual | approved | (none) | Claude changes the Sender's too-late branch so late emails move to the next weekday |
| 10 | manual | approved | (none; detail names outbox rows 19, 20, 23, 26, 29–51) | Claude moves send dates of listed rows |
| 11 | manual | approved | (none) | Claude changes the Sender's trigger to buyers' sending hours |
| 12 | manual | approved | (none) | Claude adds the New Year line to January bodies |

- No other decision was affected by reading. Decision 4 (`done`) and decision 16 (`waiting`) are not in scope.

## 2. Supported update operation
- **Claude:** no tool can update an existing `dashboard_decisions` row. The n8n data-table tools available here add, read and rename only. **Not possible for Claude.**
- **Apply workflow `YwwH9yqXJdy6HlBE`:** acts only on `waiting` decisions. It cannot change `approved` rows to `sent_back`. **Not a route.**
- **Owner UI edit (the only supported route):** Soliman edits the `status` cell of rows 6, 10, 11 and 12 in the n8n data-table view, from `approved` to `sent_back`. The UI steps are **NOT VERIFIED** here.

## 3. Exact change (for approval)
```
Table:       dashboard_decisions (XHYWfO5qdxhQ22ot)
Rows:        id 6, id 10, id 11, id 12   (only these four)
Column:      status
From:        approved
To:          sent_back
Other cells: unchanged (kind, detail, target_ids, decided_at, result)
```

## 4. Will other records be affected?
- No. The change touches four rows by ID. No outbox row, workflow, prompt or other decision is involved.

## 5. Reversibility
- **Reversible.** Set `status` back to `approved` restores the previous state. No decision was applied, so no outbox rows change.

## 6. Verification after the change (read-only, by Claude)
- Re-read the four rows: status `sent_back`.
- Re-read decisions 4, 16 and 17: unchanged.
- Re-read the Sender: still inactive.

## 7. Effect on the 17 Dec runs
- Both scheduled runs read CLAUDE.md, which asks them to act on `status=approved` manual items. After the change, the check finds none of these four.
- It does not change the prompts. Those runs still follow CLAUDE.md in other ways.

## 8. Approval
**STOP. Explicit approval required for the status change in section 3.** Nothing has been changed.
