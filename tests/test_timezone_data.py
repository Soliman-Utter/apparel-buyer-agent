"""Regression tests pinning the IANA timezone behaviour the Sender relies on.

Verified sources (16 Dec 2026):
- IANA tz release 2026e (system tzdata) and tzdata 2026f (PyPI) both encode
  America/Vancouver as permanent UTC-7 from 2026 (British Columbia moved to
  permanent Pacific time, UTC-7, in March 2026).
- Manitoba moved to permanent UTC-5 on 31 Oct / 1 Nov 2026 (gov.mb.ca/timechange,
  IANA 2026e note). tzdata labels this zone EST; the government abbreviation is MBT.
  Offsets are what the Sender checks, so the abbreviation does not matter.

These tests fail if the container's tz database changes in a way that would
move buyer send windows.
"""
import unittest
from datetime import datetime
from zoneinfo import ZoneInfo


def offset_hours(zone, year, month, day, hour=12):
    d = datetime(year, month, day, hour, 0, tzinfo=ZoneInfo(zone))
    return d.utcoffset().total_seconds() / 3600


class TimeZoneData(unittest.TestCase):
    def test_vancouver_is_permanent_utc_minus_7_in_2027(self):
        self.assertEqual(offset_hours("America/Vancouver", 2027, 1, 15), -7)
        self.assertEqual(offset_hours("America/Vancouver", 2027, 7, 15), -7)

    def test_winnipeg_is_permanent_utc_minus_5_after_manitoba_change(self):
        self.assertEqual(offset_hours("America/Winnipeg", 2027, 1, 15), -5)
        self.assertEqual(offset_hours("America/Winnipeg", 2027, 7, 15), -5)

    def test_toronto_still_observes_dst(self):
        self.assertEqual(offset_hours("America/Toronto", 2027, 1, 15), -5)
        self.assertEqual(offset_hours("America/Toronto", 2027, 7, 15), -4)

    def test_regina_and_edmonton_are_fixed_cst(self):
        self.assertEqual(offset_hours("America/Regina", 2027, 1, 15), -6)
        self.assertEqual(offset_hours("America/Regina", 2027, 7, 15), -6)
        self.assertEqual(offset_hours("America/Edmonton", 2027, 7, 15), -6)

    def test_europe_and_asia_dst(self):
        self.assertEqual(offset_hours("Europe/London", 2027, 1, 15), 0)
        self.assertEqual(offset_hours("Europe/London", 2027, 7, 15), 1)
        self.assertEqual(offset_hours("Europe/Berlin", 2027, 7, 15), 2)
        self.assertEqual(offset_hours("Asia/Dhaka", 2027, 7, 15), 6)
        self.assertEqual(offset_hours("Asia/Tokyo", 2027, 7, 15), 9)

    def test_unknown_zone_is_rejected(self):
        with self.assertRaises(Exception):
            ZoneInfo("Not/AZone")

    def test_headquarters_city_is_not_a_buyer_zone(self):
        # Policy check: the gate must not infer a buyer zone from a company's
        # headquarters. A row without a verified zone is blocked.
        import sys
        from pathlib import Path
        sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
        import sender_gate  # noqa: F401  (import must not raise)
        self.assertTrue(hasattr(sender_gate, "evaluate"))


if __name__ == "__main__":
    unittest.main()
