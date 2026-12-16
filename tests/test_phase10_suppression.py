"""Phase 10 suppression tests: exact domain and true subdomains only (DEVELOPMENT ONLY)."""
import os
import sys
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
import sender_gate as g  # noqa: E402

# The Kiabi record: exact domain plus subdomains of that exact domain only.
KIABI = g.Suppression(subdomain_domains=["kiabiasia.com"], verified=True)
EXACT_ONLY = g.Suppression(domains=["kiabiasia.com"], verified=True)


class DomainBoundary(unittest.TestCase):

    def test_exact_domain_matches(self):
        self.assertTrue(g.domain_in_scope("kiabiasia.com", "kiabiasia.com", False))
        self.assertTrue(KIABI.domain_hit("kiabiasia.com"))

    def test_true_subdomain_matches_only_with_subdomain_flag(self):
        self.assertTrue(KIABI.domain_hit("mail.kiabiasia.com"))
        self.assertTrue(KIABI.domain_hit("a.b.kiabiasia.com"))
        self.assertFalse(EXACT_ONLY.domain_hit("mail.kiabiasia.com"))

    def test_kiabi_com_is_not_matched(self):
        self.assertFalse(KIABI.domain_hit("kiabi.com"))
        self.assertFalse(KIABI.domain_hit("mail.kiabi.com"))
        self.assertFalse(EXACT_ONLY.domain_hit("kiabi.com"))

    def test_substring_lookalikes_are_not_matched(self):
        for d in ("evilkiabiasia.com", "kiabiasia.com.example.net", "kiabiasia.co",
                  "xkiabiasia.com", "kiabiasia-com.net", "kiabiasia.com-mail.net"):
            with self.subTest(domain=d):
                self.assertFalse(KIABI.domain_hit(d))

    def test_itfas_and_related_domains_are_not_matched(self):
        for d in ("itfas.com", "itfas.com.hk", "itfas-hk.com", "kiabi-group.com", "kiabigroup.fr"):
            with self.subTest(domain=d):
                self.assertFalse(KIABI.domain_hit(d))

    def test_case_and_www_are_normalised_but_not_widened(self):
        self.assertTrue(KIABI.domain_hit("KIABIASIA.COM"))
        self.assertTrue(KIABI.domain_hit("www.kiabiasia.com"))
        self.assertFalse(KIABI.domain_hit("www.kiabi.com"))

    def test_empty_or_missing_domain_never_matches(self):
        self.assertFalse(KIABI.domain_hit(""))
        self.assertFalse(KIABI.domain_hit(None))

    def test_row_to_subdomain_is_blocked_end_to_end(self):
        r = {"id": 9001, "company": "Synthetic Co", "to_email": "synthetic-buyer@mail.synthetic-kiabi-check.test", "step": "1",
             "status": "approved", "send_after": "2027-01-05T09:20:00Z", "tz": "Europe/Berlin",
             "tz_verified": True, "country": "DE", "approve_batch": "B" * 16 + "2" * 16, "body_text": "x"}
        _, reasons = g.route(r, {"paused": False, "history_complete": True, "history": [],
                                  "approved_rows": [r], "suppression_verified": True,
                                  "suppression": g.Suppression(subdomain_domains=["synthetic-kiabi-check.test"], verified=True), "approvals": {}}, __import__("datetime").datetime(
                                      2027, 1, 5, 9, 25, tzinfo=__import__("datetime").timezone.utc))
        self.assertIn("SUPPRESSED: domain", reasons)


if __name__ == "__main__":
    unittest.main()
