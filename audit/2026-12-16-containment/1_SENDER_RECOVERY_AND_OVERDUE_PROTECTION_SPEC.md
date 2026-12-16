# 1. Sender recovery and overdue protection specification (DEVELOPMENT, NOT DEPLOYED)

Status: the Sender (KG7ZC840xwmmQ0C1) is PAUSED. It stays paused until Soliman explicitly authorises resumption. No live change was made.

## 1.1 What is being replaced
| Live node | Problem (verified from the workflow definition) |
|---|---|
| "Get approved emails that are too late" | No row cap. No approval check. Selects every older approved row not on the skip list. |
| "Next weekday in buyer time" (JavaScript) | Moves rows to the next Mon to Fri in buyer time. Uses Sat/Sun for every buyer. No holiday or 21 Dec to 2 Jan check. |
| "Move to new time" | Writes a new send_after and keeps status approved. The due branch then sends the row at its new time with no review. |

Replacement: both nodes are removed. In their place, one node "Route overdue to review" (specified below). It never writes a send time.

## 1.2 Target behaviour
- An approved row whose planned time is more than 60 minutes past is OVERDUE.
- OVERDUE rows are routed to status `review_required`. This value is not `approved`, so the due branch (which selects only `approved`) can never send it.
- The node writes ONLY `status` and a note. It never writes `send_after`, `approve_batch`, subject or body.
- A `review_required` row can become sendable only through a person: Soliman changes the planned time and records a fresh approval (ApprovalStore), and the row is then re-checked by the gate. Nothing automatic.
- A `failed` row is never retried automatically. It goes to `review_required`.
- A row already `sent` is never touched.

## 1.3 Routing states (scripts/sender_gate.py, route())
| State | Meaning | Automatic action |
|---|---|---|
| SEND | All controls pass, with a current recorded approval | Eligible for the due branch (not in this spec's scope to enable) |
| WAIT | Planned time is in the future and no other control fails | None |
| REVIEW_REQUIRED | Overdue, failed, or already in review | Status set to review_required; note added. No date change. |
| BLOCKED | Any other control fails (fail closed) | None. Reasons logged. |

## 1.4 Emergency pause
- Live: pause the workflow (in place now).
- Gate: a pause flag file stops every route to SEND (tested).

## 1.5 Evidence the design holds (offline)
- Overdue route is REVIEW_REQUIRED and the row object is unchanged (test: overdue_row_routes_to_review_and_is_not_changed).
- Overdue row with valid approval still never sends (test: overdue_row_never_enters_send_list_even_with_valid_approval).
- Rescheduled row sends only with a fresh recorded approval (test: person_rescheduled_row_with_fresh_approval_can_send).
- Failed rows never auto-retry (test: failed_send_is_never_auto_retried).

## 1.6 Changes needed to the live workflow (for approval, not executed)
1. Delete the two nodes "Next weekday in buyer time" and "Move to new time" (or disable both).
2. Replace "Get approved emails that are too late" with a read-only selection of overdue rows, feeding a node that sets status `review_required` and appends a note with the reason. This node must not write send_after.
3. Add a rule to the due branch: select only rows with status `approved` (already true) and, once the central approval table exists, a matching recorded approval (see document 3).

## 1.7 Open decisions
- D1: approve deletion of the two move nodes.
- D2: approve the status value `review_required` (new value in the outbox table).
- D3: approve who records re-dated approvals (proposed: Soliman only, through the dashboard).
