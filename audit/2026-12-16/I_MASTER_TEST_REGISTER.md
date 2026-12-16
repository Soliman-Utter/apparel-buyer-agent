# I. Master test register

Date: 16 Dec 2026. Only tests that were actually run are marked PASS. Everything else is BLOCKED, NOT VERIFIED or FAILED, with the evidence or reason.

## Executed tests (`python3 -I -m unittest discover -s tests`: 19 of 19 PASS)

| ID | Test | Expected | Actual | Result | Evidence |
|---|---|---|---|---|---|
| U-01 | Easter 2026 date | 5 Apr 2026 | 5 Apr 2026 | PASS | test_easter_2026 |
| U-02 | US New Year observed, then 2nd working day | Mon 4 Jan blocked, Tue 5 Jan allowed | As expected | PASS | test_us_new_year_observed_then_second_working_day_rule |
| U-03 | Bavaria 6 Jan, following working days | 6 and 7 Jan blocked, 8 Jan allowed | As expected | PASS | test_bavaria_holiday_and_following_working_days |
| U-04 | Berlin does not observe 6 Jan | Not blocked | Not blocked | PASS | test_bavaria_holiday_not_applied_to_other_states |
| U-05 | Year-end break | 22 Dec blocked | Blocked | PASS | test_year_end_break |
| U-06 | Weekend | Blocked | "weekend" | PASS | test_weekend_blocked |
| U-07 | Greeting not moved off holiday | Keeps holiday date | Keeps date | PASS | test_greeting_is_never_blocked_by_next_slot |
| U-08 | Step label normalisation | `Email 2`→`2`, `greeting`, unknown → None | As expected | PASS | test_normalise |
| U-09 | Good row passes | No problems | No problems | PASS | test_good_row_passes |
| U-10 | `Email 2` label is checked | Window problem reported | Reported | PASS | test_email_two_label_is_checked_not_skipped |
| U-11 | Time outside 10:00–11:29 flagged | Flagged | Flagged | PASS | test_outside_window_is_flagged |
| U-12 | Window edges 10:00 and 11:29 pass, 11:30 flagged | As expected | As expected | PASS | test_window_edges |
| U-13 | Unknown step flagged | Flagged | Flagged | PASS | test_unknown_step_is_flagged |
| U-14 | Missing time zone flagged | Flagged | Flagged | PASS | test_missing_timezone_is_flagged |
| U-15 | Holiday row flagged | Flagged | Flagged | PASS | test_holiday_is_flagged |
| U-16 | KR missing lunar year does not crash | Flagged, no crash | Flagged | PASS | test_kr_missing_year_does_not_crash |
| U-17 | Unknown country flagged | Flagged | Flagged | PASS | test_unknown_country_is_flagged |
| U-18 | CLI exit codes | 0 good, 1 bad | As expected | PASS | test_cli_exit_codes |
| U-19 | CLI `next` output | JSON with buyer local time | As expected | PASS | test_cli_next_prints_json_in_window |

Before the fix (CH-002), U-10, U-11 (no window check), U-16 and U-13 would fail. This was confirmed by running the original script: `Email 2` rows were skipped, a 09:00 local row was not flagged, and KR 2029 raised an uncaught SystemExit.

## Required test register (brief section 12)

| # | Test | Expected | Actual | Result | Evidence / reason |
|---|---|---|---|---|---|
| R-01 | New qualified buyer | Drafted with verified contact, dedupe passed | Daily run drafted 6 contacts on 15 Dec | PARTIAL | Run report; not re-run |
| R-02 | Duplicate company | Blocked | 29 duplicate pairs exist, blocked only by skip list | FAILED | DUP-01 |
| R-03 | Duplicate contact | Blocked | Same contact in several approved rows | FAILED | DUP-01 |
| R-04 | Previously contacted buyer | Blocked | Excel check exists; not automated | PARTIAL | F |
| R-05 | Buyer reply received | Follow-ups cancelled | Reply Watcher active; not tested live | BLOCKED | Live test not allowed |
| R-06 | Opt-out received | Suppressed everywhere | No suppression table | FAILED | E C-01 |
| R-07 | Four-email limit reached | Blocked | Not enforced in Sender | FAILED | G |
| R-08 | Seven-day spacing violation | Blocked | Not enforced in Sender; `send_slot` does not check spacing | FAILED | G |
| R-09 | Missing contact history | UNRECONCILED, blocked | Not implemented | FAILED | F |
| R-10 | Unverified email | Not drafted | Daily run drops invalid; not enforced in Sender | PARTIAL | |
| R-11 | Outdated buying signal | Penalised | Judged by researcher; no date rule in code | PARTIAL | |
| R-12 | Unsupported product capability | Blocked | Review by reviewer (down); one draft has an unlisted capability claim | FAILED | E C-04 |
| R-13 | Conflicting factory compliance evidence | Flagged | Not tested | NOT VERIFIED | No factory docs in repo |
| R-14 | Changed message after approval | Approval invalidated | No hash | FAILED | H |
| R-15 | Approval by unauthorised person | Rejected | Not tested | BLOCKED | Live test not allowed |
| R-16 | Duplicate sending attempt | Second send blocked | Skip list only | PARTIAL | G |
| R-17 | Sender failure | Row marked failed, no resend | Marks failed; retry behaviour not tested | PARTIAL | G |
| R-18 | Concurrent workflow execution | No double send | No lock | FAILED | G |
| R-19 | Emergency pause | Sending stops | No pause in live path | FAILED | G |
| R-20 | Unavailable data source | Stop, report | Reviewer 502 handled by marking NOT REVIEWED (VERIFIED in notes) | PARTIAL | |
| R-21 | Paid-credit approval missing | No spend | Not tested. Research task has no spend rule enforced in code | NOT VERIFIED | |

## Corrective action summary
Every FAILED item has a corrective action in `G_OUTBOX_AND_SENDER_SAFETY_AUDIT.md` §5 or `H_APPROVAL_DASHBOARD_TEST_REPORT.md`. None is applied to live systems without approval.
