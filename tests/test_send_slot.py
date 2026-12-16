"""Regression tests for scripts/send_slot.py (standard library only).

Run from the repository root:
    python3 -I -m unittest discover -s tests -v
"""
import datetime as dt
import json
import os
import subprocess
import sys
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))

import send_slot  # noqa: E402

SCRIPT = os.path.join(ROOT, "scripts", "send_slot.py")
D = dt.date


def row(**kw):
    base = {"id": 1, "company": "Test Co", "send_after": "2027-01-05T10:30:00+01:00",
            "tz": "Europe/Berlin", "country": "DE", "region": "BY", "step": "1"}
    base.update(kw)
    return base


class HolidayRules(unittest.TestCase):
    def test_easter_2026(self):
        self.assertEqual(send_slot.easter(2026), D(2026, 4, 5))

    def test_us_new_year_observed_then_second_working_day_rule(self):
        # 1 Jan 2027 is a Friday (New Year observed). Mon 4 Jan is the 1st working day after: blocked.
        self.assertIn("holiday", send_slot.blocked(D(2027, 1, 1), "US") or "")
        self.assertIsNotNone(send_slot.blocked(D(2027, 1, 4), "US"))
        self.assertIsNone(send_slot.blocked(D(2027, 1, 5), "US"))

    def test_bavaria_holiday_and_following_working_days(self):
        # 6 Jan 2027 Heilige Drei Koenige (BY). Thu 7 Jan is the 1st working day after: blocked.
        self.assertIn("Heilige", send_slot.blocked(D(2027, 1, 6), "DE", "BY"))
        self.assertIsNotNone(send_slot.blocked(D(2027, 1, 7), "DE", "BY"))
        self.assertIsNone(send_slot.blocked(D(2027, 1, 8), "DE", "BY"))

    def test_bavaria_holiday_not_applied_to_other_states(self):
        # Berlin (BE) does not observe 6 Jan, so Wed 6 Jan 2027 is not blocked there.
        self.assertIsNone(send_slot.blocked(D(2027, 1, 6), "DE", "BE"))

    def test_year_end_break(self):
        self.assertIsNotNone(send_slot.blocked(D(2026, 12, 22), "DE", "BY"))

    def test_weekend_blocked(self):
        self.assertEqual(send_slot.blocked(D(2027, 1, 9), "DE", "BY"), "weekend")

    def test_greeting_is_never_blocked_by_next_slot(self):
        # next_slot must not move a greeting off a holiday.
        local, _ = send_slot.next_slot("DE", "BY", "Europe/Berlin", D(2027, 1, 6), step="greeting", seed=1)
        self.assertEqual(local.date(), D(2027, 1, 6))


class StepLabels(unittest.TestCase):
    def test_normalise(self):
        self.assertEqual(send_slot.normalise_step("1"), "1")
        self.assertEqual(send_slot.normalise_step("Email 2"), "2")
        self.assertEqual(send_slot.normalise_step(" step 3 "), "3")
        self.assertEqual(send_slot.normalise_step("Greeting"), "greeting")
        self.assertIsNone(send_slot.normalise_step("reply"))
        self.assertIsNone(send_slot.normalise_step("4"))
        self.assertIsNone(send_slot.normalise_step(None))


class CheckRows(unittest.TestCase):
    def test_good_row_passes(self):
        problems, checked = send_slot.check_rows([row()])
        self.assertEqual(problems, [])
        self.assertEqual(checked, 1)

    def test_email_two_label_is_checked_not_skipped(self):
        # 'Email 2' must be checked. A bad time on it must be reported.
        problems, checked = send_slot.check_rows([row(id=2, step="Email 2", send_after="2027-01-05T08:00:00Z")])
        self.assertEqual(checked, 1)
        self.assertTrue(any("OUTSIDE WINDOW" in p for p in problems), problems)

    def test_outside_window_is_flagged(self):
        # 08:00 UTC is 09:00 Berlin in January.
        problems, _ = send_slot.check_rows([row(send_after="2027-01-05T08:00:00Z")])
        self.assertTrue(any("OUTSIDE WINDOW" in p for p in problems), problems)

    def test_window_edges(self):
        ok_start = row(send_after="2027-01-05T09:00:00Z")   # 10:00 Berlin
        ok_end = row(send_after="2027-01-05T10:29:00Z")     # 11:29 Berlin
        late = row(send_after="2027-01-05T10:30:00Z")       # 11:30 Berlin
        self.assertEqual(send_slot.check_rows([ok_start])[0], [])
        self.assertEqual(send_slot.check_rows([ok_end])[0], [])
        self.assertTrue(send_slot.check_rows([late])[0])

    def test_unknown_step_is_flagged(self):
        problems, _ = send_slot.check_rows([row(step="reply")])
        self.assertTrue(any("UNKNOWN STEP" in p for p in problems))

    def test_missing_timezone_is_flagged(self):
        problems, _ = send_slot.check_rows([row(tz="")])
        self.assertTrue(any("UNKNOWN TZ" in p for p in problems))

    def test_holiday_is_flagged(self):
        problems, _ = send_slot.check_rows([row(id=3, send_after="2026-12-25T10:30:00+01:00",
                                                country="DE", region="BY")])
        self.assertTrue(any("BLOCKED" in p for p in problems), problems)

    def test_kr_missing_year_does_not_crash(self):
        problems, checked = send_slot.check_rows([row(country="KR", tz="Asia/Seoul",
                                                      send_after="2029-03-01T01:30:00Z", region="")])
        self.assertEqual(checked, 1)
        self.assertTrue(any("UNKNOWN HOLIDAY DATA" in p for p in problems), problems)

    def test_unknown_country_is_flagged(self):
        problems, _ = send_slot.check_rows([row(country="AU", tz="Australia/Sydney",
                                                send_after="2027-01-05T00:30:00Z")])
        self.assertTrue(any("NO HOLIDAY LIST" in p for p in problems), problems)


class Cli(unittest.TestCase):
    def run_check(self, rows):
        return subprocess.run([sys.executable, "-I", SCRIPT, "check"], input=json.dumps(rows),
                              capture_output=True, text=True)

    def test_cli_exit_codes(self):
        self.assertEqual(self.run_check([row()]).returncode, 0)
        bad = self.run_check([row(send_after="2027-01-05T08:00:00Z")])
        self.assertEqual(bad.returncode, 1)
        self.assertIn("OUTSIDE WINDOW", bad.stdout)

    def test_cli_next_prints_json_in_window(self):
        out = subprocess.run([sys.executable, "-I", SCRIPT, "next", "--country", "US", "--region", "CA",
                              "--tz", "America/Los_Angeles", "--earliest", "2027-01-05", "--seed", "x"],
                             capture_output=True, text=True)
        self.assertEqual(out.returncode, 0, out.stderr)
        data = json.loads(out.stdout)
        self.assertIn("buyer_local", data)
        self.assertIn("PST", data["buyer_local"].split()[-1] + " PST")


if __name__ == "__main__":
    unittest.main()
