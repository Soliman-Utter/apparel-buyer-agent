# K. Executive summary for Soliman

Date: 16 Dec 2026

## Short answer
**The system is not safe to run unsupervised.** It is safe to run only with you checking each approved email before its send date, and with the research task paused. Nothing was sent, changed or paused today.

## What I found that needs your attention first
1. **146 emails are approved, but only 32 of the 100 I could read will really send.** 68 are on a hard-coded skip list in the Sender. They show as approved, but they will not go out. Please retire the ones you do not want, by dashboard decision, so the count is honest.
2. **Duplicate follow-ups.** 29 contact and step pairs have more than one approved copy. Only the skip list prevents double sends. Any edit to that list is risky.
3. **Two follow-ups for DXL (rows 223 and 233) are marked held, but their notes say you approved sending on 17 Dec.** Please confirm which is right.
4. **23 of the sendable approved emails have no approval code.** The rule is that every draft has one.
5. **The "Buyer hunting daily run" is a research task that can also write approved rows and has access to Microsoft 365 and Snov send tools.** I recommend pausing it or removing those permissions. I have not done either.
6. **No opt-out.** There is no unsubscribe line and no live suppression list, so an objection cannot be honoured reliably. Your decision on the wording is needed.
7. **Holidays are not checked by the live Sender.** The helper script does this for new drafts only. The too-late move also ignores holidays.

## What I changed (dev branch only, nothing live)
- The holiday helper now flags times outside 10:00–11:29, unknown step labels such as "Email 2", and missing time zones. It no longer crashes on unsupported years.
- 19 automated tests pass.
- The audit package is in `audit/2026-12-16/`.

## Decisions I need from you
1. Pause or narrow the buyer-hunting research task? (Recommended: yes.)
2. Which of the 146 approved emails should be retired?
3. DXL: send on 17 Dec, or keep held until the 23 Dec merger check?
4. Which project-status file and which dashboard spec (V7.17 or V7.22) is current?
5. Approve a Sender change to use status-based holds, holiday and approval-code checks, and a global pause? (Changes live workflow; I would test on a copy first.)
6. Opt-out wording, and whether a legal review is needed before sending to Canada and the UK.
7. The fabric emails quote MOQ and lead time. Are those confirmed?

## Sources of truth still unclear
- Project status (three files, none is marked current).
- Dashboard spec (V7.22 is only proposed).
- Review step (ChatGPT down, replaced by an automated check that the repo does not describe).

## Overall
Working: holiday logic, Excel duplicate check, sender cap and failure marking, reply watching.
Broken or missing: duplicate protection, opt-out, approval codes on every row, holiday check in the live send path, emergency pause, least-privilege permissions.
