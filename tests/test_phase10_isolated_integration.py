"""Phase 10 isolated integration test (DEVELOPMENT ONLY, NON-PRODUCTION).

Environment: a temporary directory, synthetic buyers on reserved '.test' domains, no
network, no mail, no LinkedIn, no n8n, no production outbox or tables. The module under
test must not import any networking or mail library. Run from the repository root.
"""
import ast
import datetime as dt
import json
import os
import sys
import tempfile
import threading
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPTS = os.path.join(ROOT, "scripts")
sys.path.insert(0, SCRIPTS)
import sender_gate as g  # noqa: E402

CODE = "C" * 16 + "7" * 16
APPROVER = "soliman@uttersourcing.com"
NOW = dt.datetime(2027, 1, 5, 9, 25, tzinfo=dt.timezone.utc)  # Tue 10:25 Berlin (synthetic)
FORBIDDEN_IMPORTS = {"smtplib", "socket", "urllib", "http", "requests", "httpx", "ssl", "email",
                     "imaplib", "poplib", "ftplib", "subprocess", "ctypes"}


def synthetic_row(rid, email="buyer@synthetic-a.test", step="1", status="approved", **kw):
    base = {"id": rid, "company": "Synthetic Buyer A", "to_email": email, "step": step, "status": status,
            "send_after": "2027-01-05T09:20:00Z", "tz": "Europe/Berlin", "tz_verified": True,
            "country": "DE", "region": "", "approve_batch": CODE, "subject": "Synthetic",
            "body_text": "Synthetic body", "sent_at": None}
    base.update(kw)
    return base


class Environment(unittest.TestCase):
    """Proves the test environment is isolated and cannot send."""

    def test_gate_modules_import_no_network_or_mail_libraries(self):
        for name in ("sender_gate.py", "send_slot.py"):
            with self.subTest(module=name):
                with open(os.path.join(SCRIPTS, name), encoding="utf-8") as fh:
                    tree = ast.parse(fh.read())
                imported = set()
                for node in ast.walk(tree):
                    if isinstance(node, ast.Import):
                        imported |= {a.name.split(".")[0] for a in node.names}
                    elif isinstance(node, ast.ImportFrom) and node.module:
                        imported.add(node.module.split(".")[0])
                self.assertFalse(imported & FORBIDDEN_IMPORTS, imported & FORBIDDEN_IMPORTS)

    def test_gate_has_no_send_function(self):
        names = {n for n in dir(g) if callable(getattr(g, n, None))}
        self.assertFalse({n for n in names if n.lower().startswith("send")}, "gate must not send")

    def test_synthetic_data_uses_only_reserved_test_domains(self):
        for rid in (9001, 9002):
            self.assertTrue(synthetic_row(rid)["to_email"].endswith(".test"))


class Integration(unittest.TestCase):

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.dir = self.tmp.name
        self.approvals = g.ApprovalStore(os.path.join(self.dir, "approvals.jsonl"))
        self.claims = g.ClaimStore(os.path.join(self.dir, "claims.json"))
        self.audit = os.path.join(self.dir, "audit.jsonl")
        self.pause = os.path.join(self.dir, "PAUSE")

    def tearDown(self):
        self.tmp.cleanup()

    def ctx(self, rows, history=(), suppression=None, paused=False):
        return {"paused": paused or g.pause_active(self.pause), "history_complete": True,
                "history": list(history), "approved_rows": rows, "suppression_verified": True,
                "suppression": suppression or g.Suppression(verified=True),
                "approvals": self.approvals.as_context(rows)}

    def record_approval(self, row, approver=APPROVER, code=CODE):
        self.approvals.record(row, approver, code, NOW)

    def test_approved_clean_row_sends_only_with_recorded_approval(self):
        r = synthetic_row(9001)
        plan, _ = g.plan_run([r], self.ctx([r]), NOW)
        self.assertEqual(plan, [], "no recorded approval: must not send")
        self.record_approval(r)
        plan, _ = g.plan_run([r], self.ctx([r]), NOW)
        self.assertEqual(plan, [9001])

    def test_hash_change_after_approval_invalidates_it(self):
        r = synthetic_row(9001)
        self.record_approval(r)
        edited = dict(r, body_text="Edited synthetic body")
        plan, decisions = g.plan_run([edited], self.ctx([edited]), NOW)
        self.assertEqual(plan, [])
        self.assertTrue(any(("CONTENT CHANGED" in x) or ("NO CURRENT RECORDED APPROVAL" in x)
                            for x in decisions[0]["reasons"]), decisions[0]["reasons"])

    def test_unauthorised_approver_is_refused(self):
        r = synthetic_row(9001)
        with self.assertRaises(PermissionError):
            self.approvals.record(r, "someone@synthetic.test", CODE, NOW)

    def test_missing_code_blocks_even_with_recorded_approval(self):
        r = synthetic_row(9001, approve_batch="")
        self.record_approval(synthetic_row(9001))
        plan, decisions = g.plan_run([r], self.ctx([r]), NOW)
        self.assertEqual(plan, [])

    def test_replied_contact_gets_no_cold_follow_up(self):
        hist = [{"email": "buyer@synthetic-a.test", "step": "1", "status": "replied",
                 "sent_at": "2026-12-20T09:00:00Z", "company": "Synthetic Buyer A", "domain": "synthetic-a.test"}]
        r = synthetic_row(9002, step="2", send_after="2027-01-05T09:20:00Z")
        self.record_approval(r)
        plan, decisions = g.plan_run([r], self.ctx([r], history=hist), NOW)
        self.assertEqual(plan, [])
        self.assertTrue(any("CONTACT HAS REPLIED" in x for x in decisions[0]["reasons"]))

    def test_duplicate_contact_and_step_blocks_both_rows(self):
        a = synthetic_row(9001)
        b = synthetic_row(9002)
        self.record_approval(a)
        self.record_approval(b)
        plan, decisions = g.plan_run([a, b], self.ctx([a, b]), NOW)
        self.assertEqual(plan, [])
        for d in decisions:
            self.assertEqual(d["state"], "BLOCKED")

    def test_suppression_subdomain_and_lookalike(self):
        sup = g.Suppression(subdomain_domains=["synthetic-a.test"], verified=True)
        sub = synthetic_row(9001, email="buyer@mail.synthetic-a.test")
        look = synthetic_row(9002, email="buyer@evilsynthetic-a.test")
        self.record_approval(sub)
        self.record_approval(look)
        plan, decisions = g.plan_run([sub, look], self.ctx([sub, look], suppression=sup), NOW)
        self.assertEqual(plan, [9002], "lookalike domain is not suppressed")

    def test_company_limit_two_per_rolling_seven_days(self):
        hist = [{"email": "x@synthetic-a.test", "step": "1", "status": "sent",
                 "sent_at": "2027-01-02T09:00:00Z", "company": "Synthetic Buyer A", "domain": "synthetic-a.test"},
                {"email": "y@synthetic-a.test", "step": "1", "status": "sent",
                 "sent_at": "2027-01-03T09:00:00Z", "company": "Synthetic Buyer A", "domain": "synthetic-a.test"}]
        r = synthetic_row(9003, email="z@synthetic-a.test")
        self.record_approval(r)
        plan, decisions = g.plan_run([r], self.ctx([r], history=hist), NOW)
        self.assertEqual(plan, [])
        self.assertIn("COMPANY LIMIT REACHED (rolling 7 days)", decisions[0]["reasons"])

    def test_overdue_row_is_routed_to_review_and_not_rescheduled(self):
        r = synthetic_row(9004, send_after="2027-01-05T06:00:00Z")
        self.record_approval(r)
        before = json.dumps(r, sort_keys=True)
        plan, decisions = g.plan_run([r], self.ctx([r]), NOW)
        self.assertEqual(plan, [])
        self.assertEqual(decisions[0]["state"], "REVIEW_REQUIRED")
        self.assertEqual(json.dumps(r, sort_keys=True), before, "row must not be changed")

    def test_unverified_timezone_is_blocked(self):
        r = synthetic_row(9005, tz_verified=False)
        self.record_approval(r)
        plan, _ = g.plan_run([r], self.ctx([r]), NOW)
        self.assertEqual(plan, [])

    def test_failed_row_goes_to_review_and_is_never_auto_retried(self):
        r = synthetic_row(9006, status="failed")
        self.record_approval(synthetic_row(9006))
        plan, decisions = g.plan_run([r], self.ctx([r]), NOW)
        self.assertEqual(plan, [])
        self.assertEqual(decisions[0]["state"], "REVIEW_REQUIRED")

    def test_claim_store_lets_only_one_concurrent_claim_win(self):
        results = []
        barrier = threading.Barrier(8)

        def worker(i):
            barrier.wait()
            results.append(self.claims.claim(9001, f"run-{i}"))

        threads = [threading.Thread(target=worker, args=(i,)) for i in range(8)]
        for t in threads:
            t.start()
        for t in threads:
            t.join()
        self.assertEqual(results.count(True), 1)

    def test_second_concurrent_run_cannot_take_the_lock(self):
        lock = os.path.join(self.dir, "run.lock")
        with g.run_lock(lock):
            with self.assertRaises(RuntimeError):
                with g.run_lock(lock):
                    pass

    def test_emergency_pause_blocks_every_row(self):
        open(self.pause, "w").close()
        rows = [synthetic_row(9001), synthetic_row(9007, email="other@synthetic-b.test")]
        for r in rows:
            self.record_approval(r)
        plan, decisions = g.plan_run(rows, self.ctx(rows), NOW)
        self.assertEqual(plan, [])
        for d in decisions:
            self.assertIn("GLOBAL PAUSE ACTIVE", d["reasons"])

    def test_audit_log_records_every_decision(self):
        r = synthetic_row(9008)
        plan, decisions = g.plan_run([r], self.ctx([r]), NOW)
        g.write_audit(self.audit, "run-test", NOW, decisions)
        with open(self.audit, encoding="utf-8") as fh:
            lines = [json.loads(x) for x in fh if x.strip()]
        self.assertEqual(len(lines), len(decisions))
        self.assertEqual(lines[0]["run"], "run-test")


if __name__ == "__main__":
    unittest.main()
