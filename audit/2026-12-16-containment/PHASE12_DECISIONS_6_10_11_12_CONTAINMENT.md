# Phase 12. Decisions 6, 10, 11, 12: executable effects and containment (read-only analysis, nothing changed)

## 1. Live state (dashboard_decisions XHYWfO5qdxhQ22ot, re-read 16 Dec)
| id | Kind | Status | Stated effect | Still pending |
|---|---|---|---|---|
| 6 | manual | approved | Claude changes the Sender's too-late branch so late emails move to the next weekday (the behaviour you rejected) | Yes |
| 10 | manual | approved | Claude moves send dates of listed rows (January copies, last notes) | Yes |
| 11 | manual | approved | Claude changes the Sender's schedule to buyers' sending hours | Yes (prerequisite only) |
| 12 | manual | approved | Claude adds the New Year line to January bodies | Yes (prerequisite only) |

## 2. Can the apply workflow execute them? NO (verified by reading YwwH9yqXJdy6HlBE)
- `Plan change` only accepts a decision with `status = waiting`. Approved decisions return route `none` and do nothing.
- `kind = manual` is handled only as "mark approved" for the session to do later.
- So the workflow cannot run 6, 10, 11 or 12, and a "Send back" tap on them does nothing either. Send back does not work on approved items.

## 3. Real execution path: an agent reading CLAUDE.md (the risk)
- CLAUDE.md says every run must check `dashboard_decisions` for `status=approved` and "do manual items to do now".
- The scheduled runs read CLAUDE.md: **Apparel buyer daily run** (next run 17 Dec 03:44 UTC) and **Buyer hunting daily run** (next 17 Dec 02:51 UTC) both read it.
- The Apparel run has no explicit ban on decisions or on n8n workflow edits, and it pushes to main. The Buyer hunting run bans outbox and workflow edits in its text, but its text does not mention decisions.
- The "Claude check before email approval" run reads decisions but acts only on `kind = correction`, so it is not a risk for 6–12.
- Verdict: **a scheduled run or an interactive session following CLAUDE.md could act on 6–12.** This is an instruction-level control only, not a technical block.

## 4. What each decision would do if an agent executed it (exact)
- **6:** edits the Sender workflow (production). Blocked while the Sender stays paused; a real change if the Sender is later resumed.
- **10:** changes `send_after` on approved January copies. Example: row 121 is a January copy of row 19, already set to 5 Jan. Re-applying would move it again. Its target rows 19, 20, 23, 26, 29, 30 and others were already rejected by decision 17, so the moves would hit rejected rows.
- **11:** edits the Sender's trigger schedule (production workflow). Blocked while paused.
- **12:** edits approved bodies. January copies such as row 121 already include the New Year line, so applying 12 would duplicate it.

## 5. Recommended containment (not applied; each needs your action or approval)
1. **Best, immediate, by you:** in the n8n data table `dashboard_decisions`, change the status of rows 6, 10, 11 and 12 from `approved` to `sent_back` (or `done` with note "withdrawn, superseded"). This is an owner edit in n8n, not a Claude write. CLAUDE.md's `status=approved` check then no longer finds them. It touches no other decision. I cannot verify the exact UI steps here: NOT VERIFIED that the n8n data-table UI allows editing a row's status cell. If it does, this is the cleanest route.
2. **Before the 17 Dec 02:51 UTC and 03:44 UTC runs:** the same change should be made first, because those runs read CLAUDE.md and the decisions.
3. **Later, with approval:** amend CLAUDE.md so approved manual items are reported and never executed without a fresh approval. This is a repo change and must go through the production merge process. A dev-branch change does not affect the scheduled runs, which use the main branch.
4. **Not recommended:** adding a withdrawal decision. It adds a row that Claude may act on, and it leaves 6–12 approved.

## 6. Decisions 11 and 12: prerequisites only
- Neither should be executed on its own. Decision 11 is a prerequisite for any Sender resume. Decision 12 depends on 10.
- Risk: a run could apply 12 (duplicate New Year line) or 11 (schedule edit) during a window when the approvals page still shows them as approved.
- Proposed correction: the same owner status change as in section 5, step 1, for 11 and 12, plus a note in the decision record that they are prerequisites, not instructions.

## 7. Not changed
No decision row, prompt, workflow, outbox row or connector was changed in this phase.
