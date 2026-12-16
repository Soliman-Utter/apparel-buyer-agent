"""Offline send gate for the buyer outreach Sender (DEVELOPMENT ONLY, NOT DEPLOYED).

Every row must pass evaluate() immediately before it is sent. A row that
produces any reason is blocked and the reasons are logged. Nothing is ever
rescheduled automatically: overdue rows are reported for individual review.

Standard library only. Run tests from the repository root:
    python3 -I -m unittest discover -s tests -v

Constants marked PROPOSED need Soliman's approval before any live use.
"""
import contextlib
import datetime as dt
import fcntl
import hashlib
import json
import os
import re
import sys
from zoneinfo import ZoneInfo

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import send_slot  # noqa: E402

APPROVAL_CODE_RE = re.compile(r"^[A-Za-z0-9]{32}$")
APPROVERS = {"soliman@uttersourcing.com"}   # PROPOSED: verified approver allowlist
MAX_PER_RUN = 5                             # kept: existing five-per-run maximum
MAX_OVERDUE_MINUTES = 60                    # same lookback as the live Sender
WINDOW_START, WINDOW_END = 10 * 60, 11 * 60 + 29
MIN_FOLLOWUP_DAYS = 7                       # PROPOSED: spacing between steps
MAX_EMAILS_PER_CONTACT = 4                  # PROPOSED: total sent per contact
MAX_PER_COMPANY_7D = 3                      # PROPOSED: sent per company domain in 7 days


def parse_utc(value):
    t = dt.datetime.fromisoformat(str(value).replace("Z", "+00:00"))
    if t.tzinfo is None:
        raise ValueError("naive timestamp")
    return t.astimezone(dt.timezone.utc)


def norm_email(value):
    return str(value or "").strip().lower()


def content_hash(row):
    """Hash of everything the buyer reads. The signature is added later, so it is excluded."""
    payload = {k: str(row.get(k) or "") for k in ("to_email", "subject", "body_text", "step")}
    return hashlib.sha256(json.dumps(payload, sort_keys=True, ensure_ascii=False).encode()).hexdigest()


def evaluate(row, ctx, now):
    """Return a list of block reasons. An empty list means the row may be sent now."""
    reasons = []
    rid = row.get("id")
    if ctx.get("paused"):
        reasons.append("GLOBAL PAUSE ACTIVE")
    if not ctx.get("history_complete", False):
        reasons.append("CONTACT HISTORY NOT RECONCILED (fail closed)")
    if row.get("skip"):
        reasons.append("ON HARD-CODED SKIP LIST (not a control; shown for audit)")
    if row.get("status") != "approved":
        reasons.append(f"STATUS NOT APPROVED ({row.get('status')})")
    if row.get("sent_at"):
        reasons.append("ALREADY SENT (idempotency)")

    step = send_slot.normalise_step(row.get("step"))
    if step is None:
        reasons.append(f"UNKNOWN STEP {row.get('step')!r}")
        return reasons

    email = norm_email(row.get("to_email"))
    if "@" not in email:
        reasons.append("NO VALID EMAIL")
        domain = ""
    else:
        domain = email.split("@", 1)[1]

    code = row.get("approve_batch") or ""
    if not APPROVAL_CODE_RE.match(code):
        reasons.append("APPROVAL CODE MISSING OR INVALID")
    appr = (ctx.get("approvals") or {}).get(rid)
    if appr is None:
        reasons.append("NO APPROVAL RECORD (note text is not approval)")
    else:
        if norm_email(appr.get("approver")) not in APPROVERS:
            reasons.append("APPROVER NOT VERIFIED")
        if appr.get("code") != code:
            reasons.append("APPROVAL CODE MISMATCH")
        if appr.get("hash") != content_hash(row):
            reasons.append("CONTENT CHANGED AFTER APPROVAL")

    if email in ctx.get("suppressed_emails", set()) or domain in ctx.get("suppressed_domains", set()):
        reasons.append("SUPPRESSED (opt-out, do-not-contact or bounce)")
    if step == "greeting" and not row.get("active_conversation"):
        reasons.append("GREETING WITHOUT CONFIRMED ACTIVE CONVERSATION")

    try:
        t = parse_utc(row.get("send_after"))
    except (TypeError, ValueError):
        reasons.append("BAD send_after")
        return reasons
    if t > now:
        reasons.append("NOT YET DUE")
    elif now - t > dt.timedelta(minutes=MAX_OVERDUE_MINUTES):
        reasons.append("OVERDUE: individual review required, never auto-moved")

    country, tz, region = row.get("country"), row.get("tz"), row.get("region", "")
    if not country or not tz:
        reasons.append("MISSING COUNTRY OR TIME ZONE")
    else:
        if not send_slot.known(country):
            reasons.append(f"NO HOLIDAY LIST FOR {country} (fail closed)")
        local = t.astimezone(ZoneInfo(tz))
        minutes = local.hour * 60 + local.minute
        if not WINDOW_START <= minutes <= WINDOW_END:
            reasons.append(f"OUTSIDE 10:00-11:29 LOCAL ({local:%a %H:%M} {tz})")
        try:
            why = send_slot.blocked(local.date(), country, region)
        except SystemExit:
            reasons.append("HOLIDAY DATA UNAVAILABLE FOR THIS YEAR (fail closed)")
            why = None
        if why:
            reasons.append(f"HOLIDAY OR BREAK: {why}")

    history = ctx.get("history", [])
    hist = [h for h in history if norm_email(h.get("email")) == email]
    sent = [h for h in hist if h.get("status") == "sent"]
    if any(send_slot.normalise_step(h.get("step")) == step for h in sent):
        reasons.append("DUPLICATE CONTACT+STEP (already sent)")
    twins = [o.get("id") for o in ctx.get("approved_rows", [])
             if o.get("id") != rid and not o.get("skip") and o.get("status") == "approved"
             and norm_email(o.get("to_email")) == email
             and send_slot.normalise_step(o.get("step")) == step]
    if twins:
        reasons.append(f"DUPLICATE CONTACT+STEP (other sendable row {twins})")
    if step in ("2", "3") and not sent:
        reasons.append("MISSING CONTACT HISTORY for follow-up")
    if len(sent) >= MAX_EMAILS_PER_CONTACT:
        reasons.append("CONTACT LIMIT REACHED")
    if step in ("2", "3") and sent:
        last = max(parse_utc(h["sent_at"]) for h in sent if h.get("sent_at"))
        if t - last < dt.timedelta(days=MIN_FOLLOWUP_DAYS):
            reasons.append("FOLLOW-UP TOO EARLY (7-day spacing)")
    recent = [h for h in history if h.get("status") == "sent" and h.get("sent_at")
              and norm_email(h.get("email")).split("@")[-1] == domain
              and abs(t - parse_utc(h["sent_at"])) < dt.timedelta(days=MIN_FOLLOWUP_DAYS)]
    if len(recent) >= MAX_PER_COMPANY_7D:
        reasons.append("COMPANY LIMIT REACHED (7 days)")
    return reasons


def plan_run(rows, ctx, now, max_per_run=MAX_PER_RUN):
    """Decide which rows may send in one run. Never changes a row."""
    send, decisions = [], []
    for row in sorted(rows, key=lambda x: str(x.get("send_after"))):
        reasons = evaluate(row, ctx, now)
        if not reasons and len(send) >= max_per_run:
            reasons = ["DEFERRED: run limit reached (not blocked by a rule)"]
            deferred = True
        else:
            deferred = False
        allowed = not reasons
        decisions.append({"id": row.get("id"), "allowed": allowed, "deferred": deferred, "reasons": reasons})
        if allowed:
            send.append(row.get("id"))
    return send, decisions


def overdue_rows(rows, resume_at):
    """Rows that would be overdue if the Sender resumed at resume_at. Report only."""
    cutoff = parse_utc(resume_at) - dt.timedelta(minutes=MAX_OVERDUE_MINUTES)
    return [r for r in rows if r.get("status") == "approved" and not r.get("skip")
            and parse_utc(r["send_after"]) < cutoff]


class ClaimStore:
    """Claim a row before sending, so a retry or a second run cannot send it again."""

    def __init__(self, path):
        self.path = path
        self.data = json.load(open(path)) if os.path.exists(path) else {}

    def claim(self, row_id, run_id):
        key = str(row_id)
        if key in self.data:
            return False
        self.data[key] = {"run": run_id, "at": dt.datetime.now(dt.timezone.utc).isoformat()}
        tmp = self.path + ".tmp"
        with open(tmp, "w") as fh:
            json.dump(self.data, fh)
        os.replace(tmp, self.path)
        return True


@contextlib.contextmanager
def run_lock(path):
    """Exclusive lock so two Sender runs cannot overlap."""
    fh = open(path, "w")
    try:
        fcntl.flock(fh, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        fh.close()
        raise RuntimeError("SENDER RUN ALREADY IN PROGRESS: lock held")
    try:
        yield
    finally:
        fcntl.flock(fh, fcntl.LOCK_UN)
        fh.close()


def pause_active(flag_path):
    """Emergency pause: presence of this file stops every send."""
    return os.path.exists(flag_path)


def write_audit(path, run_id, now, decisions):
    with open(path, "a") as fh:
        for d in decisions:
            fh.write(json.dumps({"run": run_id, "at": now.isoformat(), **d}, ensure_ascii=False) + "\n")
