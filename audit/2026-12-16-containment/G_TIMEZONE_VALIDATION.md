# G. Timezone validation (16 Dec 2026)

Status: VERIFIED for the zones checked below. NOT VERIFIED for any buyer's own zone.

## Correction of the earlier claim
An earlier session said the container showed Vancouver as MST in January and that this was wrong. **That claim is withdrawn.** British Columbia moved to permanent Pacific time, UTC-7 (labelled MST), in March 2026. The container data is correct.

## Authoritative sources
- IANA tz release 2026e (system tzdata 2026e in the container). Also tzdata 2026f from PyPI, checked in a scratch venv: same results.
- Manitoba: government page https://gov.mb.ca/timechange: Manitoba Standard Time (MBT), UTC-5, year-round from 31 Oct / 1 Nov 2026. IANA 2026e note: the zone is modelled as permanent -05 with the abbreviation EST.
- Microsoft DST blog on Manitoba's permanent time (interim guidance): calendars and OS updates need the change; some calendar imports may still use old rules.

## Results (Python zoneinfo, container tz database)
| Zone | Jan 2027 | Jul 2027 | Result |
|---|---|---|---|
| America/Vancouver | UTC-07 (MST) | UTC-07 (MST) | Correct |
| America/Winnipeg | UTC-05 (EST) | UTC-05 (EST) | Correct offset; label is EST, government calls it MBT |
| America/Toronto | UTC-05 | UTC-04 | Correct (DST) |
| America/Regina / Edmonton | UTC-06 | UTC-06 | Correct (fixed CST) |
| America/New_York / Los_Angeles | DST rules | DST rules | Correct |
| Europe/London, Berlin | DST rules | DST rules | Correct |
| Asia/Dhaka, Tokyo, Seoul | UTC+06 / +09 / +09 | same | Correct |

These are locked by `tests/test_timezone_data.py` (passing, 96 tests in the suite).

## What remains unverified
- **Buyer zones.** The approved rows have no country or timezone column. A zone must come from a verified buyer address or the buyer's own statement, not from company HQ. None is verified yet, so every row without a verified zone stays blocked by the gate (fail closed).
- **Calendar software.** The Sender does not use calendars, so the Manitoba calendar caveat does not apply to it.
- **Holiday calendars.** Holiday rules in `scripts/send_slot.py` are separate and not re-verified in this step.

## Decision for Soliman
Approve a method for recording a buyer's verified zone (source URL plus date), for example a `buyer_zone` column in a new approvals or history record. Until then, no row can pass the window check.
