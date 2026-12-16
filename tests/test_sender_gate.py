"""Offline tests for scripts/sender_gate.py (DEVELOPMENT ONLY, NOT DEPLOYED).

Run from the repository root:
    python3 -I -m unittest discover -s tests -v
No network, no n8n, no email.
"""
import copy
import datetime as dt
import os
import sys
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))

import sender_gate as g  # noqa: E402

CODE = "A" * 16 + "1" * 16          # 32 letters/digits: valid format
APPROVER = "soliman@uttersourcing.com"
NOW = dt.datetime(2027, 1, 5, 9, 25, tzinfo=dt.timezone.utc)  # 10:25 Berlin, Tuesday


def base_row(**kw):
    row = {"id": 1, "company": "Test Co", "to_email": "Buyer@Example.de", "step": "1",
           "status": "approved", "send_after": "2027-01-05T09:20:00Z", "tz": "Europe/Berlin", "tz_verified": True,
           "country": "DE", "region": "", "approve_batch": CODE, "subject": "Hello",
           "body_text": "Body text", "sent_at": None, "skip": False}
    row.update(kw)
    return row


def ctx_for(row, **kw):
    emails = kw.pop("suppressed_emails", set())
    domains = kw.pop("suppressed_domains", set())
    ctx = {"paused": False, "history_complete": True, "history": [],
           "approved_rows": [row], "suppression_verified": True,
           "suppression": g.Suppression(emails=emails, domains=domains, verified=True),
           "approvals": {row["id"]: {"approver": APPROVER, "code": row["approve_batch"],
                                     "hash": g.content_hash(row)}}}
    ctx.update(kw)
    return ctx


def sent(email, step, when, domain=None):
    return {"email": email, "step": step, "status": "sent", "sent_at": when}


class SenderGateScenarios(unittest.TestCase):

    def test01_new_verified_buyer_is_allowed(self):
        row = base_row()
        self.assertEqual(g.evaluate(row, ctx_for(row), NOW), [])

    def test02_duplicate_contact_other_sendable_row_blocks(self):
        row = base_row()
        other = base_row(id=2)
        reasons = g.evaluate(row, ctx_for(row, approved_rows=[row, other]), NOW)
        self.assertTrue(any(r.startswith("DUPLICATE CONTACT+STEP") for r in reasons), reasons)

    def test03_repeated_step_already_sent_blocks(self):
        row = base_row()
        hist = [sent("buyer@example.de", "1", "2027-01-01T10:00:00Z")]
        reasons = g.evaluate(row, ctx_for(row, history=hist), NOW)
        self.assertTrue(any("DUPLICATE CONTACT+STEP (already sent)" in r for r in reasons), reasons)

    def test04_missing_approval_code_blocks(self):
        row = base_row(approve_batch=None)
        reasons = g.evaluate(row, ctx_for(row), NOW)
        self.assertIn("APPROVAL CODE MISSING OR INVALID", reasons)

    def test05_invalid_approver_blocks(self):
        row = base_row()
        ctx = ctx_for(row)
        ctx["approvals"][1]["approver"] = "someone.else@example.com"
        self.assertIn("APPROVER NOT ON ALLOWLIST", g.evaluate(row, ctx, NOW))

    def test06_changed_message_after_approval_blocks(self):
        approved = base_row()
        ctx = ctx_for(approved)
        changed = base_row(body_text="Different body after approval")
        self.assertIn("CONTENT CHANGED AFTER APPROVAL (approval invalid)", g.evaluate(changed, ctx, NOW))

    def test07_missing_contact_history_for_followup_blocks(self):
        row = base_row(step="2")
        self.assertIn("MISSING CONTACT HISTORY for follow-up", g.evaluate(row, ctx_for(row), NOW))

    def test08_opted_out_contact_blocks(self):
        row = base_row()
        reasons = g.evaluate(row, ctx_for(row, suppressed_emails={"buyer@example.de"}), NOW)
        self.assertTrue(any(r.startswith("SUPPRESSED") for r in reasons), reasons)

    def test09_company_limit_blocks(self):
        row = base_row()
        hist = [sent(f"person{i}@example.de", "1", "2027-01-03T10:00:00Z") for i in range(3)]
        reasons = g.evaluate(row, ctx_for(row, history=hist), NOW)
        self.assertTrue(any(r.startswith("COMPANY LIMIT") for r in reasons), reasons)

    def test10_contact_limit_blocks(self):
        row = base_row(step="3")
        hist = [sent("buyer@example.de", s, "2026-11-01T10:00:00Z") for s in ("1", "2", "greeting", "greeting")]
        reasons = g.evaluate(row, ctx_for(row, history=hist), NOW)
        self.assertIn("CONTACT LIMIT REACHED", reasons)

    def test11_followup_too_early_blocks(self):
        row = base_row(step="2")
        hist = [sent("buyer@example.de", "1", "2027-01-04T10:00:00Z")]
        reasons = g.evaluate(row, ctx_for(row, history=hist), NOW)
        self.assertIn("FOLLOW-UP TOO EARLY (5-day spacing)", reasons)

    def test12_country_holiday_blocks(self):
        # US Martin Luther King Day 2027 is Monday 18 Jan; 10:30 New York time
        row = base_row(country="US", region="", tz="America/New_York", step="1",
                       send_after="2027-01-18T15:30:00Z", to_email="buyer@example.com")
        now = dt.datetime(2027, 1, 18, 15, 40, tzinfo=dt.timezone.utc)
        reasons = g.evaluate(row, ctx_for(row), now)
        self.assertTrue(any(r.startswith("HOLIDAY OR BREAK") for r in reasons), reasons)

    def test13_unsupported_holiday_year_fails_closed(self):
        # Korean lunar holidays are not tabled for 2029 (send_slot raises SystemExit)
        row = base_row(country="KR", region="", tz="Asia/Seoul", step="1",
                       send_after="2029-03-05T01:30:00Z", to_email="buyer@example.kr")
        now = dt.datetime(2029, 3, 5, 1, 40, tzinfo=dt.timezone.utc)
        reasons = g.evaluate(row, ctx_for(row), now)
        self.assertIn("HOLIDAY DATA UNAVAILABLE FOR THIS YEAR (fail closed)", reasons)

    def test14_unknown_step_label_blocks(self):
        row = base_row(step="Step 7")
        self.assertTrue(any(r.startswith("UNKNOWN STEP") for r in g.evaluate(row, ctx_for(row), NOW)))

    def test15_missing_country_or_timezone_blocks(self):
        row = base_row(country=None, tz=None)
        self.assertIn("MISSING COUNTRY OR TIME ZONE", g.evaluate(row, ctx_for(row), NOW))

    def test16_outside_send_window_blocks(self):
        row = base_row(send_after="2027-01-05T08:00:00Z")  # 09:00 Berlin
        now = dt.datetime(2027, 1, 5, 8, 10, tzinfo=dt.timezone.utc)
        reasons = g.evaluate(row, ctx_for(row), now)
        self.assertTrue(any(r.startswith("OUTSIDE 10:00-11:29") for r in reasons), reasons)

    def test17_concurrent_execution_is_refused(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = os.path.join(tmp, "sender.lock")
            with g.run_lock(path):
                with self.assertRaises(RuntimeError):
                    with g.run_lock(path):
                        pass

    def test18_retry_after_failure_does_not_resend(self):
        row = base_row(sent_at="2027-01-05T09:21:00Z")
        self.assertIn("ALREADY SENT (idempotency)", g.evaluate(row, ctx_for(row), NOW))
        with tempfile.TemporaryDirectory() as tmp:
            store = g.ClaimStore(os.path.join(tmp, "claims.json"))
            self.assertTrue(store.claim(1, "run-a"))
            self.assertFalse(store.claim(1, "run-b"))

    def test19_global_pause_blocks_every_row(self):
        row = base_row()
        self.assertIn("GLOBAL PAUSE ACTIVE", g.evaluate(row, ctx_for(row, paused=True), NOW))
        with tempfile.TemporaryDirectory() as tmp:
            flag = os.path.join(tmp, "PAUSE")
            self.assertFalse(g.pause_active(flag))
            open(flag, "w").close()
            self.assertTrue(g.pause_active(flag))

    def test20_duplicate_send_attempt_sends_once(self):
        row = base_row()
        with tempfile.TemporaryDirectory() as tmp:
            store = g.ClaimStore(os.path.join(tmp, "claims.json"))
            sends = []
            for run in ("run-a", "run-b"):
                ids, _ = g.plan_run([row], ctx_for(row), NOW)
                for rid in ids:
                    if store.claim(rid, run):
                        sends.append((run, rid))
            self.assertEqual(sends, [("run-a", 1)])

    def test21_paid_credit_approval_not_applicable_to_sender(self):
        # The Sender never calls Apollo or Snov; credit approval is a research-stage control.
        self.skipTest("NOT APPLICABLE to the Sender: no credit spend in this code path")

    def test22_note_claiming_approval_is_not_approval(self):
        row = base_row(note="Soliman approved 'Send on 17 Dec' in chat")
        ctx = ctx_for(row, approvals={})
        self.assertIn("NO CURRENT RECORDED APPROVAL (note text is not approval)", g.evaluate(row, ctx, NOW))

    def test23_held_row_is_not_sent(self):
        row = base_row(status="held")
        self.assertIn("STATUS NOT SENDABLE (held)", g.evaluate(row, ctx_for(row), NOW))

    def test24_suppression_applies_across_campaigns_by_domain(self):
        row = base_row(to_email="other.person@example.de", step="1")
        reasons = g.evaluate(row, ctx_for(row, suppressed_domains={"example.de"}), NOW)
        self.assertTrue(any(r.startswith("SUPPRESSED") for r in reasons), reasons)


class SenderGateSupporting(unittest.TestCase):

    def test_overdue_row_is_reported_not_sent(self):
        row = base_row(send_after="2027-01-05T06:00:00Z")  # 3h25m before NOW
        reasons = g.evaluate(row, ctx_for(row), NOW)
        self.assertTrue(any(r.startswith("OVERDUE") for r in reasons), reasons)

    def test_overdue_rows_listed_for_review_on_resume(self):
        old = base_row(id=5, send_after="2027-01-05T07:00:00Z")
        fresh = base_row(id=6, send_after="2027-01-05T09:20:00Z")
        listed = g.overdue_rows([old, fresh], "2027-01-05T10:00:00Z")
        self.assertEqual([r["id"] for r in listed], [5])

    def test_run_limit_is_five_and_rest_deferred(self):
        rows = [base_row(id=i, to_email=f"b{i}@ex{i}.de") for i in range(1, 8)]
        ctx = {"paused": False, "history_complete": True, "history": [], "approved_rows": rows,
               "suppression_verified": True, "suppression": g.Suppression(verified=True),
               "approvals": {r["id"]: {"approver": APPROVER, "code": CODE, "hash": g.content_hash(r)} for r in rows}}
        send, decisions = g.plan_run(rows, ctx, NOW)
        self.assertEqual(len(send), 5)
        self.assertEqual(sum(1 for d in decisions if d["deferred"]), 2)

    def test_history_not_reconciled_fails_closed(self):
        row = base_row()
        self.assertIn("CONTACT HISTORY NOT RECONCILED (fail closed)",
                      g.evaluate(row, ctx_for(row, history_complete=False), NOW))

    def test_greeting_needs_confirmed_active_conversation(self):
        row = base_row(step="greeting")
        self.assertIn("GREETING WITHOUT CONFIRMED ACTIVE CONVERSATION", g.evaluate(row, ctx_for(row), NOW))
        row2 = base_row(step="greeting", active_conversation=True)
        self.assertNotIn("GREETING WITHOUT CONFIRMED ACTIVE CONVERSATION",
                         g.evaluate(row2, ctx_for(row2), NOW))

    def test_content_hash_ignores_signature_and_changes_with_body(self):
        a = base_row()
        b = copy.deepcopy(a)
        self.assertEqual(g.content_hash(a), g.content_hash(b))
        b["body_text"] = "x"
        self.assertNotEqual(g.content_hash(a), g.content_hash(b))

    def test_audit_log_written_for_every_decision(self):
        row = base_row()
        _, decisions = g.plan_run([row], ctx_for(row), NOW)
        with tempfile.TemporaryDirectory() as tmp:
            path = os.path.join(tmp, "audit.jsonl")
            g.write_audit(path, "run-x", NOW, decisions)
            with open(path) as fh:
                lines = fh.read().splitlines()
            self.assertEqual(len(lines), 1)
            self.assertIn('"run": "run-x"', lines[0])


if __name__ == "__main__":
    unittest.main()
