"""Offline tests for the new Sender controls and buyer-task permission boundaries (DEVELOPMENT ONLY).

Run from the repository root:  python3 -I -m unittest discover -s tests -v
No network, no n8n, no email, no credits.
"""
import copy
import datetime as dt
import json
import os
import sys
import tempfile
import threading
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
import sender_gate as g  # noqa: E402

CODE = "B" * 16 + "2" * 16
APPROVER = "soliman@uttersourcing.com"
NOW = dt.datetime(2027, 1, 5, 9, 25, tzinfo=dt.timezone.utc)   # Tue 10:25 Berlin


def row(**kw):
    base = {"id": 10, "company": "Test Co", "to_email": "buyer@example.de", "step": "1",
            "status": "approved", "send_after": "2027-01-05T09:20:00Z", "tz": "Europe/Berlin", "tz_verified": True,
            "country": "DE", "region": "", "approve_batch": CODE, "subject": "Hi",
            "body_text": "Body", "sent_at": None}
    base.update(kw)
    return base


def ctx(rows, store=None, **kw):
    c = {"paused": False, "history_complete": True, "history": [], "approved_rows": rows,
         "suppression_verified": True, "suppression": g.Suppression(verified=True),
         "approvals": store.as_context(rows) if store else {}}
    c.update(kw)
    return c


class Overdue(unittest.TestCase):

    def test_overdue_row_routes_to_review_and_is_not_changed(self):
        r = row(send_after="2027-01-05T06:00:00Z")  # 3h25m overdue
        before = copy.deepcopy(r)
        state, reasons = g.route(r, ctx([r]), NOW)
        self.assertEqual(state, "REVIEW_REQUIRED")
        self.assertTrue(any(x.startswith("OVERDUE") for x in reasons))
        self.assertEqual(r, before, "routing must never change the row")

    def test_overdue_row_never_enters_send_list_even_with_valid_approval(self):
        r = row(send_after="2027-01-05T06:00:00Z")
        with tempfile.TemporaryDirectory() as tmp:
            store = g.ApprovalStore(os.path.join(tmp, "approvals.jsonl"))
            store.record(r, APPROVER, CODE, NOW)
            send, decisions = g.plan_run([r], ctx([r], store), NOW)
        self.assertEqual(send, [])
        self.assertEqual(decisions[0]["state"], "REVIEW_REQUIRED")

    def test_review_status_row_needs_new_recorded_approval_and_rescheduling_by_person(self):
        r = row(status="review_required")
        with tempfile.TemporaryDirectory() as tmp:
            store = g.ApprovalStore(os.path.join(tmp, "a.jsonl"))
            store.record(r, APPROVER, CODE, NOW)  # even with approval, the status must be changed by a person
            state, _ = g.route(r, ctx([r], store), NOW)
        self.assertEqual(state, "REVIEW_REQUIRED")

    def test_person_rescheduled_row_with_fresh_approval_can_send(self):
        old = row(send_after="2027-01-05T06:00:00Z")
        new = row(send_after="2027-01-05T09:20:00Z")  # re-dated by Soliman, same content
        with tempfile.TemporaryDirectory() as tmp:
            store = g.ApprovalStore(os.path.join(tmp, "a.jsonl"))
            store.record(new, APPROVER, CODE, NOW)
            state, reasons = g.route(new, ctx([new], store), NOW)
        self.assertEqual((state, reasons), ("SEND", []))

    def test_overdue_rows_listed_for_review_not_moved(self):
        rows = [row(id=1, send_after="2027-01-05T06:00:00Z"), row(id=2, send_after="2027-01-05T09:20:00Z")]
        listed = g.overdue_rows(rows, "2027-01-05T10:00:00Z")
        self.assertEqual([r["id"] for r in listed], [1])
        self.assertEqual(rows[0]["send_after"], "2027-01-05T06:00:00Z")


class ApprovalSecurity(unittest.TestCase):

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.path = os.path.join(self.tmp.name, "approvals.jsonl")

    def tearDown(self):
        self.tmp.cleanup()

    def test_only_allowlisted_approver_can_record(self):
        r = row()
        store = g.ApprovalStore(self.path)
        with self.assertRaises(PermissionError):
            store.record(r, "intruder@example.com", CODE, NOW)
        self.assertFalse(os.path.exists(self.path) and os.path.getsize(self.path) > 0)

    def test_approver_match_is_case_insensitive_and_central(self):
        self.assertEqual(g.APPROVERS, {a.lower() for a in g.POLICY["approvers"]})
        store = g.ApprovalStore(self.path)
        store.record(row(), "  Soliman@Uttersourcing.com  ", CODE, NOW)
        self.assertIsNotNone(store.current(row()))

    def test_malformed_code_is_refused(self):
        store = g.ApprovalStore(self.path)
        for bad in ("short", "A" * 31, "A" * 31 + "-", "", None):
            with self.assertRaises(ValueError):
                store.record(row(), APPROVER, bad, NOW)

    def test_approval_invalidated_when_body_changes(self):
        r = row()
        store = g.ApprovalStore(self.path)
        store.record(r, APPROVER, CODE, NOW)
        changed = row(body_text="Changed after approval")
        self.assertIsNone(store.current(changed))
        self.assertTrue(store.invalidate_if_changed(changed, NOW))
        state, reasons = g.route(changed, ctx([changed], store), NOW)
        self.assertEqual(state, "BLOCKED")
        self.assertIn("NO CURRENT RECORDED APPROVAL (note text is not approval)", reasons)
        # A stale approval handed to the gate directly must also be refused by hash.
        stale = {r["id"]: {"approver": APPROVER, "code": CODE, "hash": g.content_hash(r)}}
        self.assertIn("CONTENT CHANGED AFTER APPROVAL (approval invalid)",
                      g.evaluate(changed, ctx([changed], approvals=stale), NOW))

    def test_invalidation_survives_restart(self):
        r = row()
        g.ApprovalStore(self.path).record(r, APPROVER, CODE, NOW)
        changed = row(subject="New subject")
        g.ApprovalStore(self.path).invalidate_if_changed(changed, NOW)
        reloaded = g.ApprovalStore(self.path)
        self.assertIsNone(reloaded.current(changed))
        self.assertIsNone(reloaded.current(r))  # the old content is no longer the approved content either

    def test_reapproval_of_new_content_restores_sending(self):
        r = row()
        store = g.ApprovalStore(self.path)
        store.record(r, APPROVER, CODE, NOW)
        new = row(body_text="Corrected body")
        store.invalidate_if_changed(new, NOW)
        store.record(new, APPROVER, CODE, NOW)
        self.assertEqual(g.route(new, ctx([new], store), NOW)[0], "SEND")

    def test_note_claiming_approval_is_not_approval(self):
        r = row(note="Soliman approved 'Send on 17 Dec' in chat")
        self.assertEqual(g.route(r, ctx([r], None), NOW)[0], "BLOCKED")

    def test_unauthorised_approver_in_store_is_not_accepted(self):
        r = row()
        with open(self.path, "w") as fh:  # a forged line written outside the API
            fh.write(json.dumps({"event": "approve", "row_id": "10", "approver": "intruder@example.com",
                                 "code": CODE, "content_hash": g.content_hash(r),
                                 "recorded_at": NOW.isoformat()}) + "\n")
        store = g.ApprovalStore(self.path)
        state, reasons = g.route(r, ctx([r], store), NOW)
        self.assertEqual(state, "BLOCKED")
        self.assertIn("APPROVER NOT ON ALLOWLIST", reasons)


class DuplicatesAndSuppression(unittest.TestCase):

    def test_same_contact_and_step_both_blocked_not_first_wins(self):
        a = row(id=1)
        b = row(id=2, to_email="BUYER@example.de")  # case differs only
        send, decisions = g.plan_run([a, b], ctx([a, b]), NOW)
        self.assertEqual(send, [])
        self.assertTrue(all("DUPLICATE KEY COLLISION" in d["reasons"][-1] for d in decisions))

    def test_different_step_same_contact_is_not_a_collision(self):
        a = row(id=1, step="1")
        b = row(id=2, step="2", send_after="2027-01-12T09:20:00Z")
        c = ctx([a, b], history=[{"email": "buyer@example.de", "step": "1", "status": "sent",
                                  "sent_at": "2026-12-01T09:20:00Z"}])
        self.assertNotIn("DUPLICATE KEY COLLISION", " ".join(g.plan_run([a, b], c, NOW)[1][0]["reasons"]))

    def test_company_key_matches_name_variants(self):
        self.assertEqual(g.company_key("Janie and Jack"), g.company_key("Janie & Jack Inc."))
        self.assertEqual(g.company_key("Lucy & Yak", "lucyandyak.com"), g.company_key("Lucy and Yak Ltd"))

    def test_suppressed_email_domain_and_company_each_block(self):
        r = row()
        for kwargs in ({"emails": ["BUYER@example.de"]}, {"domains": ["example.de"]},
                       {"companies": ["Test Co Ltd"]}):
            sup = g.Suppression(verified=True, **kwargs)
            self.assertIsNotNone(sup.check(r["to_email"], "example.de", r["company"]), kwargs)

    def test_suppression_list_not_verified_blocks_everything(self):
        r = row()
        c = ctx([r], suppression_verified=False)
        self.assertEqual(g.route(r, c, NOW)[0], "BLOCKED")

    def test_suppression_applies_across_steps_and_campaigns(self):
        r = row(step="2", send_after="2027-01-12T09:20:00Z")
        sup = g.Suppression(emails=["buyer@example.de"], verified=True)
        c = ctx([r], suppression=sup, history=[{"email": "buyer@example.de", "step": "1", "status": "sent",
                                                 "sent_at": "2026-12-01T09:20:00Z"}])
        self.assertIn("SUPPRESSED: email", g.evaluate(r, c, NOW))

    def test_missing_history_blocks_outreach(self):
        r = row()
        self.assertEqual(g.route(r, ctx([r], history_complete=False), NOW)[0], "BLOCKED")
        f = row(step="2", send_after="2027-01-12T09:20:00Z")
        self.assertIn("MISSING CONTACT HISTORY for follow-up", g.evaluate(f, ctx([f]), f_now()))

    def test_no_hard_coded_id_exclusion_remains_in_control_logic(self):
        with open(os.path.join(ROOT, "scripts", "sender_gate.py"), encoding="utf-8") as fh:
            src = fh.read()
        self.assertNotIn('row.get("skip")', src)


def f_now():
    return dt.datetime(2027, 1, 12, 9, 25, tzinfo=dt.timezone.utc)


class ConcurrencyRetriesPause(unittest.TestCase):

    def test_second_run_cannot_take_the_lock(self):
        with tempfile.TemporaryDirectory() as tmp:
            p = os.path.join(tmp, "lock")
            with g.run_lock(p):
                with self.assertRaises(RuntimeError):
                    with g.run_lock(p):
                        pass

    def test_claims_are_shared_between_runs_and_restarts(self):
        with tempfile.TemporaryDirectory() as tmp:
            p = os.path.join(tmp, "claims.json")
            self.assertTrue(g.ClaimStore(p).claim(10, "run-a"))
            self.assertFalse(g.ClaimStore(p).claim(10, "run-b"))  # new instance after restart

    def test_parallel_claims_send_once(self):
        with tempfile.TemporaryDirectory() as tmp:
            p = os.path.join(tmp, "claims.json")
            results = []
            def worker(name):
                results.append(g.ClaimStore(p).claim(10, name))
            threads = [threading.Thread(target=worker, args=(f"run-{i}",)) for i in range(5)]
            for t in threads:
                t.start()
            for t in threads:
                t.join()
            self.assertEqual(results.count(True), 1)

    def test_failed_send_is_never_auto_retried(self):
        r = row(status="failed")
        state, reasons = g.route(r, ctx([r]), NOW)
        self.assertEqual(state, "REVIEW_REQUIRED")
        self.assertIn("FAILED SEND: retry only after review", reasons)

    def test_already_sent_row_is_not_resent(self):
        r = row(sent_at="2027-01-05T09:21:00Z")
        self.assertEqual(g.route(r, ctx([r]), NOW)[0], "BLOCKED")

    def test_emergency_pause_blocks_every_row(self):
        rows = [row(id=i, to_email=f"b{i}@ex{i}.de") for i in range(1, 4)]
        send, decisions = g.plan_run(rows, ctx(rows, paused=True), NOW)
        self.assertEqual(send, [])
        self.assertTrue(all("GLOBAL PAUSE ACTIVE" in d["reasons"] for d in decisions))

    def test_pause_flag_file(self):
        with tempfile.TemporaryDirectory() as tmp:
            flag = os.path.join(tmp, "PAUSE")
            self.assertFalse(g.pause_active(flag))
            open(flag, "w").close()
            self.assertTrue(g.pause_active(flag))


class TimeZoneHoliday(unittest.TestCase):

    def test_dst_change_uses_local_time(self):
        # Europe clock change 28 Mar 2027; Tue 30 Mar is CEST (UTC+2), not a German holiday
        ok = row(send_after="2027-03-30T08:20:00Z", step="1")   # Tue 10:20 CEST
        late = row(send_after="2027-03-30T09:45:00Z", step="1")  # Tue 11:45 CEST
        now = dt.datetime(2027, 3, 30, 8, 30, tzinfo=dt.timezone.utc)
        self.assertNotIn("OUTSIDE", " ".join(g.evaluate(ok, ctx([ok]), now)))
        self.assertIn("OUTSIDE 10:00-11:29 LOCAL", " ".join(g.evaluate(late, ctx([late]), now + dt.timedelta(hours=1))))

    def test_regional_holiday_blocks_only_that_region(self):
        # 6 Jan 2027: Epiphany (Heilige Drei Könige) in Bavaria, not in Berlin
        bavaria = row(send_after="2027-01-06T09:20:00Z", region="BY")
        berlin = row(send_after="2027-01-06T09:20:00Z", region="")
        now = dt.datetime(2027, 1, 6, 9, 30, tzinfo=dt.timezone.utc)
        self.assertTrue(any(x.startswith("HOLIDAY OR BREAK") for x in g.evaluate(bavaria, ctx([bavaria]), now)))
        self.assertFalse(any(x.startswith("HOLIDAY OR BREAK") for x in g.evaluate(berlin, ctx([berlin]), now)))

    def test_year_end_break_blocks_cold_steps(self):
        r = row(send_after="2026-12-22T09:20:00Z", step="1", tz="Europe/Berlin", country="DE")
        now = dt.datetime(2026, 12, 22, 9, 30, tzinfo=dt.timezone.utc)
        self.assertTrue(any("year end" in x for x in g.evaluate(r, ctx([r]), now)))

    def test_missing_timezone_blocks(self):
        r = row(tz=None)
        self.assertIn("MISSING COUNTRY OR TIME ZONE", g.evaluate(r, ctx([r]), NOW))

    def test_unsupported_holiday_year_fails_closed(self):
        r = row(country="KR", tz="Asia/Seoul", send_after="2029-03-05T01:30:00Z")
        now = dt.datetime(2029, 3, 5, 1, 40, tzinfo=dt.timezone.utc)
        self.assertIn("HOLIDAY DATA UNAVAILABLE FOR THIS YEAR (fail closed)", g.evaluate(r, ctx([r]), now))


class BuyerTaskPermissionBoundaries(unittest.TestCase):
    """Checks the TARGET permission spec in config/buyer_task_permissions.json.
    These tests do not read or change the live tasks."""

    @classmethod
    def setUpClass(cls):
        with open(os.path.join(ROOT, "config", "buyer_task_permissions.json")) as fh:
            cls.spec = json.load(fh)["tasks"]
        cls.research = cls.spec["trig_01J74jzPU38RXfeq8b65AwbH"]
        cls.daily = cls.spec["trig_01EN5mahSZQggC7XTPm68Fvv"]

    def test_research_task_has_no_send_connectors(self):
        for bad in ("Microsoft_365", "snov_io", "Apollo_io", "Claude_Code_Remote"):
            self.assertNotIn(bad, self.research["allowed_connectors"])
            self.assertIn(bad, self.research["removed_connectors"])

    def test_no_forbidden_tool_is_allowed_for_either_task(self):
        forbidden = set(self.daily["forbidden_tools"])
        for task in (self.research, self.daily):
            allowed = {t for tools in task["allowed_tools"].values() for t in tools}
            self.assertFalse(allowed & forbidden, allowed & forbidden)

    def test_research_task_has_no_write_access(self):
        self.assertEqual(set(self.research["write_access"].values()), {"none"})

    def test_daily_task_writes_only_draft_rows(self):
        self.assertIn("never status approved", self.daily["write_rules"]["n8n_rows"])
        self.assertNotIn("update_data_table_rows", self.daily["allowed_tools"].get("n8n", []))

    def test_no_push_to_main_for_either_task(self):
        self.assertFalse(self.daily["git"]["push_to_main"])
        self.assertEqual(self.daily["git"]["push_allowed"], ["claude/*"])

    def test_forbidden_list_covers_every_send_route_found_in_the_audit(self):
        found = {"outlook_send_mail", "outlook_send_draft", "outlook_forward_mail", "li_send_message",
                 "li_send_inline_message_realtime", "li_in_mail", "campaign_set_state",
                 "campaign_recipients_manage", "emailer_messages_send_now", "emailer_campaigns_approve",
                 "emailer_campaigns_add_contact_ids"}
        self.assertEqual(found, set(self.daily["forbidden_tools"]))


if __name__ == "__main__":
    unittest.main()
