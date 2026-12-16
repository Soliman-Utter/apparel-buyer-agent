"""Phase 9 offline tests for the Sender gate (DEVELOPMENT ONLY, NOT DEPLOYED).

Covers: terminal statuses, exact-domain suppression, company and contact limits,
follow-up spacing, reply stop, verified time zones, Janie-style collisions, retry.
Run from the repository root:  python3 -I -m unittest discover -s tests -v
"""
import datetime as dt
import os
import sys
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
import sender_gate as g  # noqa: E402

CODE = "B" * 16 + "2" * 16
NOW = dt.datetime(2027, 1, 5, 9, 25, tzinfo=dt.timezone.utc)  # Tue 10:25 Berlin


def row(**kw):
    base = {"id": 10, "company": "Test Co", "to_email": "buyer@example.de", "step": "1",
            "status": "approved", "send_after": "2027-01-05T09:20:00Z", "tz": "Europe/Berlin",
            "tz_verified": True, "country": "DE", "region": "", "approve_batch": CODE,
            "subject": "Hi", "body_text": "Body", "sent_at": None}
    base.update(kw)
    return base


def ctx(rows, history=(), suppression=None, **kw):
    c = {"paused": False, "history_complete": True, "history": list(history), "approved_rows": rows,
         "suppression_verified": True,
         "suppression": suppression or g.Suppression(verified=True),
         "approvals": {r["id"]: {"approver": "soliman@uttersourcing.com", "code": r["approve_batch"],
                                 "hash": g.content_hash(r)} for r in rows}}
    c.update(kw)
    return c


def sent(email="buyer@example.de", step="1", at="2026-12-20T09:00:00Z", company="Test Co",
         domain="example.de", status="sent"):
    return {"email": email, "step": step, "sent_at": at, "company": company, "domain": domain,
            "status": status}


class TerminalStatuses(unittest.TestCase):

    def test_replied_cancelled_rejected_sent_are_never_sendable(self):
        for st in ("replied", "cancelled_buyer_replied", "cancelled", "rejected", "sent", "draft"):
            with self.subTest(status=st):
                r = row(status=st)
                state, reasons = g.route(r, ctx([r]), NOW)
                self.assertEqual(state, "BLOCKED", reasons)

    def test_failed_send_goes_to_review_never_auto_retried(self):
        r = row(status="failed")
        state, reasons = g.route(r, ctx([r]), NOW)
        self.assertEqual(state, "REVIEW_REQUIRED")
        self.assertIn("FAILED SEND: retry only after review", reasons)


class TimeZoneVerification(unittest.TestCase):

    def test_unverified_zone_blocks(self):
        r = row(tz_verified=False)
        state, reasons = g.route(r, ctx([r]), NOW)
        self.assertEqual(state, "BLOCKED")
        self.assertTrue(any("NOT VERIFIED" in x for x in reasons))

    def test_zone_inferred_from_company_headquarters_blocks(self):
        r = row(tz_verified="inferred_from_company_hq")
        state, _ = g.route(r, ctx([r]), NOW)
        self.assertEqual(state, "BLOCKED")

    def test_missing_verification_flag_blocks(self):
        r = row()
        del r["tz_verified"]
        state, _ = g.route(r, ctx([r]), NOW)
        self.assertEqual(state, "BLOCKED")


class ExactDomainSuppression(unittest.TestCase):

    def test_kiabiasia_domain_blocks_that_domain_only(self):
        sup = g.Suppression(domains=["kiabiasia.com"], verified=True)
        r = row(company="Kiabi (Bangladesh office)", to_email="arif@kiabiasia.com", step="2",
                tz="Asia/Dhaka", country="BD", send_after="2027-01-05T09:20:00Z")
        state, reasons = g.route(r, ctx([r], history=[sent(email="arif@kiabiasia.com", step="1")],
                                        suppression=sup), NOW)
        self.assertEqual(state, "BLOCKED")
        self.assertIn("SUPPRESSED: domain", reasons)

    def test_kiabi_com_and_other_domains_are_not_blocked(self):
        sup = g.Suppression(domains=["kiabiasia.com"], verified=True)
        for addr in ("someone@kiabi.com", "someone@itfas.com.hk"):
            with self.subTest(addr=addr):
                r = row(company="Other Co", to_email=addr, domain=None)
                _, reasons = g.route(r, ctx([r], history=[sent(email=addr, domain=addr.split('@')[1])],
                                            suppression=sup), NOW)
                self.assertNotIn("SUPPRESSED: domain", reasons)

    def test_subdomain_of_suppressed_domain_is_a_known_gap(self):
        # Exact-domain approval: a subdomain is NOT blocked by this record. Recorded as a decision point.
        sup = g.Suppression(domains=["kiabiasia.com"], verified=True)
        r = row(company="Other Co", to_email="x@mail.kiabiasia.com")
        _, reasons = g.route(r, ctx([r], history=[sent(email="x@mail.kiabiasia.com")], suppression=sup), NOW)
        self.assertNotIn("SUPPRESSED: domain", reasons)


class ContactAndCompanyLimits(unittest.TestCase):

    def test_company_two_per_rolling_seven_days_blocks_third(self):
        hist = [sent(email="a@example.de", at="2027-01-02T09:00:00Z", company="Test Co"),
                sent(email="b@example.de", at="2027-01-03T09:00:00Z", company="Test Co")]
        r = row(to_email="c@example.de", company="Test Co", step="1")
        state, reasons = g.route(r, ctx([r], history=hist), NOW)
        self.assertEqual(state, "BLOCKED")
        self.assertIn("COMPANY LIMIT REACHED (rolling 7 days)", reasons)

    def test_company_limit_window_is_rolling_seven_days(self):
        hist = [sent(email="a@example.de", at="2026-12-20T09:00:00Z", company="Test Co"),
                sent(email="b@example.de", at="2026-12-21T09:00:00Z", company="Test Co")]
        r = row(to_email="c@example.de", company="Test Co", step="1")
        _, reasons = g.route(r, ctx([r], history=hist), NOW)
        self.assertNotIn("COMPANY LIMIT REACHED (rolling 7 days)", reasons)

    def test_contact_three_total_blocks_fourth(self):
        hist = [sent(email="buyer@example.de", step="1", at="2026-11-01T09:00:00Z"),
                sent(email="buyer@example.de", step="2", at="2026-11-15T09:00:00Z"),
                sent(email="buyer@example.de", step="3", at="2026-12-01T09:00:00Z")]
        r = row(step="greeting", active_conversation=True)
        _, reasons = g.route(r, ctx([r], history=hist), NOW)
        self.assertIn("CONTACT LIMIT REACHED", reasons)

    def test_cold_followup_inside_five_days_is_blocked(self):
        hist = [sent(email="buyer@example.de", step="1", at="2027-01-02T09:00:00Z")]
        r = row(step="2", send_after="2027-01-05T09:20:00Z")
        _, reasons = g.route(r, ctx([r], history=hist), NOW)
        self.assertTrue(any("FOLLOW-UP TOO EARLY" in x for x in reasons), reasons)

    def test_greeting_is_exempt_from_cold_spacing(self):
        hist = [sent(email="buyer@example.de", step="1", at="2027-01-04T09:00:00Z")]
        r = row(step="greeting", active_conversation=True)
        _, reasons = g.route(r, ctx([r], history=hist), NOW)
        self.assertFalse(any("FOLLOW-UP TOO EARLY" in x for x in reasons), reasons)


class ReplyStop(unittest.TestCase):

    def test_contact_who_replied_gets_no_further_cold_steps(self):
        hist = [sent(email="buyer@example.de", step="1", at="2026-12-20T09:00:00Z", status="replied")]
        r = row(step="2", send_after="2027-01-05T09:20:00Z")
        state, reasons = g.route(r, ctx([r], history=hist), NOW)
        self.assertEqual(state, "BLOCKED")
        self.assertTrue(any("CONTACT HAS REPLIED" in x for x in reasons), reasons)


class DuplicateCollision(unittest.TestCase):

    def test_janie_style_step3_chain_blocks_every_copy(self):
        a = row(id=132, to_email="lily@example.com", step="3", approve_batch="", send_after="2027-01-18T18:29:00Z")
        b = row(id=173, to_email="lily@example.com", step="3", approve_batch="", send_after="2027-01-20T18:29:00Z")
        c = row(id=200, to_email="lily@example.com", step="3", approve_batch="", send_after="2027-01-20T18:29:00Z")
        plan, decisions = g.plan_run([a, b, c], ctx([a, b, c], history=[sent(email="lily@example.com", step="2")]),
                                     dt.datetime(2027, 1, 20, 18, 0, tzinfo=dt.timezone.utc))
        self.assertEqual(plan, [])
        for d in decisions:
            self.assertEqual(d["state"], "BLOCKED")


if __name__ == "__main__":
    unittest.main()
