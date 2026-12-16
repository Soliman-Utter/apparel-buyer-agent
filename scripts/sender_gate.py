"""Offline send gate for the buyer outreach Sender (DEVELOPMENT ONLY, NOT DEPLOYED).

Routing for every row:
  SEND             all checks pass and a recorded, current approval exists
  WAIT             the planned time is still in the future
  REVIEW_REQUIRED  overdue, failed, or already in review: never sent, never moved,
                   released only by a new recorded approval from Soliman
  BLOCKED          any other failed control (fail closed)

Nothing here reschedules a row. Standard library only.
Run tests from the repository root:  python3 -I -m unittest discover -s tests -v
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

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import send_slot  # noqa: E402

POLICY_PATH = os.path.join(HERE, "..", "config", "sender_policy.json")


def load_policy(path=POLICY_PATH):
    with open(path) as fh:
        return json.load(fh)


POLICY = load_policy()
APPROVAL_CODE_RE = re.compile(POLICY["approval_code_pattern"])
APPROVERS = {a.strip().lower() for a in POLICY["approvers"]}
MAX_PER_RUN = POLICY["max_per_run"]
MAX_OVERDUE_MINUTES = POLICY["overdue_minutes"]
WINDOW_START = 10 * 60
WINDOW_END = 11 * 60 + 29
MIN_FOLLOWUP_DAYS = POLICY["limits"]["cold_step_spacing_days"]
MAX_EMAILS_PER_CONTACT = POLICY["limits"]["contact_total_sent"]
MAX_PER_COMPANY_7D = POLICY["limits"]["company_per_rolling_7_days"]

COMPANY_SUFFIXES = {"ltd", "limited", "inc", "gmbh", "group", "co", "kg", "kgaa", "bv", "ab", "llc",
                    "sa", "srl", "plc", "the", "and", "uk", "nl", "se", "de", "ca", "us"}


def parse_utc(value):
    t = dt.datetime.fromisoformat(str(value).replace("Z", "+00:00"))
    if t.tzinfo is None:
        raise ValueError("naive timestamp")
    return t.astimezone(dt.timezone.utc)


def norm_email(value):
    return str(value or "").strip().lower()


def norm_domain(value):
    d = str(value or "").strip().lower()
    return d[4:] if d.startswith("www.") else d


def company_key(name, domain=""):
    """Deterministic company key: normalised name without legal suffixes, else the domain."""
    words = re.sub(r"[^a-z0-9 ]", " ", str(name or "").lower()).split()
    words = [w for w in words if w not in COMPANY_SUFFIXES]
    return " ".join(words) or norm_domain(domain)


def dup_key(email, step):
    return (norm_email(email), send_slot.normalise_step(step) or str(step))


def content_hash(row):
    """Hash of everything the buyer reads. The signature is added later, so it is excluded."""
    payload = {k: str(row.get(k) or "") for k in ("to_email", "subject", "body_text", "step")}
    return hashlib.sha256(json.dumps(payload, sort_keys=True, ensure_ascii=False).encode()).hexdigest()


class ApprovalStore:
    """Append-only record of Soliman's approvals. Approval is valid only for the exact content approved."""

    def __init__(self, path):
        self.path = path
        self.events = []
        if os.path.exists(path):
            with open(path) as fh:
                self.events = [json.loads(line) for line in fh if line.strip()]

    def _append(self, event):
        self.events.append(event)
        with open(self.path, "a") as fh:
            fh.write(json.dumps(event, ensure_ascii=False) + "\n")

    def record(self, row, approver, code, now):
        """Record an approval. Refuses any approver not on the central allowlist."""
        if norm_email(approver) not in APPROVERS:
            raise PermissionError("UNAUTHORISED APPROVER: not on the central allowlist")
        if not APPROVAL_CODE_RE.match(str(code or "")):
            raise ValueError("APPROVAL CODE INVALID FORMAT")
        self._append({"event": "approve", "row_id": str(row["id"]), "approver": norm_email(approver),
                      "code": code, "content_hash": content_hash(row), "recorded_at": now.isoformat()})

    def invalidate_if_changed(self, row, now):
        """Record an invalidation when the content no longer matches the approved hash."""
        cur = self.current(row)
        last = self._last_approval(row["id"])
        if last is not None and cur is None:
            self._append({"event": "invalidate", "row_id": str(row["id"]),
                          "reason": "content or code changed after approval", "recorded_at": now.isoformat()})
            return True
        return False

    def _last_approval(self, row_id):
        last = None
        for ev in self.events:
            if ev["row_id"] != str(row_id):
                continue
            if ev["event"] == "approve":
                last = ev
            elif ev["event"] == "invalidate":
                last = None
        return last

    def current(self, row):
        """The recorded approval if it is still valid for this exact content, else None."""
        ap = self._last_approval(row["id"])
        if ap is None or ap["content_hash"] != content_hash(row):
            return None
        return ap

    def as_context(self, rows):
        out = {}
        for r in rows:
            ap = self.current(r)
            if ap is not None:
                out[r["id"]] = {"approver": ap["approver"], "code": ap["code"], "hash": ap["content_hash"]}
        return out


def domain_in_scope(domain, scope_domain, include_subdomains=False):
    """Domain-boundary check. Exact match, or (only if requested) a true subdomain: the recipient
    domain must END WITH '.' + scope. A substring or suffix without the dot never matches
    (so 'evilkiabiasia.com' and 'kiabiasia.com.example.net' do not match 'kiabiasia.com')."""
    d = norm_domain(domain)
    s = norm_domain(scope_domain)
    if not d or not s:
        return False
    if d == s:
        return True
    return include_subdomains and d.endswith("." + s)


class Suppression:
    """Central suppression: email, domain and company. Missing or unverified source blocks everything.

    domains: exact-domain entries. subdomain_domains: entries that also cover true subdomains.
    """

    def __init__(self, emails=(), domains=(), companies=(), verified=False, subdomain_domains=()):
        self.emails = {norm_email(e) for e in emails}
        self.domains = {norm_domain(d) for d in domains}
        self.subdomain_domains = {norm_domain(d) for d in subdomain_domains}
        self.companies = {company_key(c) for c in companies}
        self.verified = verified

    def domain_hit(self, domain):
        if any(domain_in_scope(domain, d, False) for d in self.domains):
            return True
        return any(domain_in_scope(domain, d, True) for d in self.subdomain_domains)

    def check(self, email, domain, company):
        if norm_email(email) in self.emails:
            return "SUPPRESSED: email"
        if self.domain_hit(domain):
            return "SUPPRESSED: domain"
        if company_key(company, domain) in self.companies:
            return "SUPPRESSED: company"
        return None


def evaluate(row, ctx, now):
    """Return a list of block reasons. Overdue rows get an OVERDUE reason (routed to review)."""
    reasons = []
    rid = row.get("id")
    if ctx.get("paused"):
        reasons.append("GLOBAL PAUSE ACTIVE")
    if not ctx.get("history_complete", False):
        reasons.append("CONTACT HISTORY NOT RECONCILED (fail closed)")
    if not ctx.get("suppression_verified", False):
        reasons.append("SUPPRESSION LIST NOT VERIFIED (fail closed)")
    if row.get("status") == POLICY["review_status"]:
        reasons.append("ALREADY IN REVIEW_REQUIRED: needs a new recorded approval")
    elif row.get("status") != POLICY["sendable_status"]:
        reasons.append(f"STATUS NOT SENDABLE ({row.get('status')})")
    if row.get("sent_at"):
        reasons.append("ALREADY SENT (idempotency)")

    step = send_slot.normalise_step(row.get("step"))
    if step is None:
        reasons.append(f"UNKNOWN STEP {row.get('step')!r}")
        return reasons

    email = norm_email(row.get("to_email"))
    domain = email.split("@", 1)[1] if "@" in email else ""
    if not domain:
        reasons.append("NO VALID EMAIL")

    code = row.get("approve_batch") or ""
    if not APPROVAL_CODE_RE.match(code):
        reasons.append("APPROVAL CODE MISSING OR INVALID")
    appr = (ctx.get("approvals") or {}).get(rid)
    if appr is None:
        reasons.append("NO CURRENT RECORDED APPROVAL (note text is not approval)")
    else:
        if norm_email(appr.get("approver")) not in APPROVERS:
            reasons.append("APPROVER NOT ON ALLOWLIST")
        if appr.get("code") != code:
            reasons.append("APPROVAL CODE MISMATCH")
        if appr.get("hash") != content_hash(row):
            reasons.append("CONTENT CHANGED AFTER APPROVAL (approval invalid)")

    sup = ctx.get("suppression")
    if sup is not None:
        hit = sup.check(email, domain, row.get("company"))
        if hit:
            reasons.append(hit)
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
        reasons.append("OVERDUE: review required, never auto-moved or auto-sent")

    country, tz, region = row.get("country"), row.get("tz"), row.get("region", "")
    if not country or not tz:
        reasons.append("MISSING COUNTRY OR TIME ZONE")
    elif row.get("tz_verified") is not True:
        reasons.append("TIME ZONE NOT VERIFIED FROM A SOURCE (fail closed; company HQ is not a source)")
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
    replied = [h for h in hist if h.get("status") == "replied"]
    if replied and step in ("1", "2", "3"):
        reasons.append("CONTACT HAS REPLIED: cold steps stopped (reply handling is with Soliman)")
    sent = [h for h in hist if h.get("status") in ("sent", "replied")]
    if any(send_slot.normalise_step(h.get("step")) == step for h in sent):
        reasons.append("DUPLICATE CONTACT+STEP (already sent)")
    twins = [o.get("id") for o in ctx.get("approved_rows", [])
             if o.get("id") != rid and o.get("status") == POLICY["sendable_status"]
             and dup_key(o.get("to_email"), o.get("step")) == dup_key(email, step)]
    if twins:
        reasons.append(f"DUPLICATE CONTACT+STEP (other row {twins})")
    if step in ("2", "3") and not sent:
        reasons.append("MISSING CONTACT HISTORY for follow-up")
    if len(sent) >= MAX_EMAILS_PER_CONTACT:
        reasons.append("CONTACT LIMIT REACHED")
    if step in ("2", "3") and sent:
        last = max((parse_utc(h["sent_at"]) for h in sent if h.get("sent_at")), default=None)
        if last is not None and t - last < dt.timedelta(days=MIN_FOLLOWUP_DAYS):
            reasons.append(f"FOLLOW-UP TOO EARLY ({MIN_FOLLOWUP_DAYS}-day spacing)")
    ckey = company_key(row.get("company"), domain)
    def same_company(h):
        hd = norm_domain(h.get("domain") or norm_email(h.get("email")).split("@")[-1])
        return hd == domain or company_key(h.get("company"), hd) == ckey

    recent = [h for h in history if h.get("status") == "sent" and h.get("sent_at")
              and same_company(h) and abs(t - parse_utc(h["sent_at"])) < dt.timedelta(days=7)]
    if len(recent) >= MAX_PER_COMPANY_7D:
        reasons.append("COMPANY LIMIT REACHED (rolling 7 days)")
    return reasons


def route(row, ctx, now):
    """Return (state, reasons). States: SEND, WAIT, REVIEW_REQUIRED, BLOCKED."""
    reasons = evaluate(row, ctx, now)
    if not reasons:
        return "SEND", []
    if reasons == ["NOT YET DUE"]:
        return "WAIT", reasons
    review = [r for r in reasons if r.startswith("OVERDUE") or r.startswith("ALREADY IN REVIEW_REQUIRED")]
    if review or row.get("status") == "failed":
        return "REVIEW_REQUIRED", reasons + (["FAILED SEND: retry only after review"] if row.get("status") == "failed" else [])
    return "BLOCKED", reasons


def plan_run(rows, ctx, now, max_per_run=MAX_PER_RUN):
    """Decide which rows may send in one run. Never changes a row, never reschedules one."""
    # Deterministic duplicate detection: a key shared by two sendable rows blocks both.
    keys = {}
    for r in rows:
        if r.get("status") == POLICY["sendable_status"]:
            keys.setdefault(dup_key(r.get("to_email"), r.get("step")), []).append(r.get("id"))
    collide = {i for ids in keys.values() if len(ids) > 1 for i in ids}

    send, decisions = [], []
    for row in sorted(rows, key=lambda x: str(x.get("send_after"))):
        state, reasons = route(row, ctx, now)
        if row.get("id") in collide:
            state, reasons = "BLOCKED", reasons + ["DUPLICATE KEY COLLISION (both rows blocked)"]
        deferred = False
        if state == "SEND" and len(send) >= max_per_run:
            state, deferred = "WAIT", True
            reasons = ["DEFERRED: run limit reached (not a rule block)"]
        decisions.append({"id": row.get("id"), "state": state, "deferred": deferred, "reasons": reasons})
        if state == "SEND":
            send.append(row.get("id"))
    return send, decisions


def overdue_rows(rows, resume_at):
    """Approved rows that would be overdue if the Sender resumed at resume_at. Report only."""
    cutoff = parse_utc(resume_at) - dt.timedelta(minutes=MAX_OVERDUE_MINUTES)
    return [r for r in rows if r.get("status") == POLICY["sendable_status"] and r.get("send_after")
            and parse_utc(r["send_after"]) < cutoff]


class ClaimStore:
    """Claim a row before sending. Every claim takes an exclusive file lock and re-reads the file,
    so concurrent processes and restarts cannot both claim the same row."""

    def __init__(self, path):
        self.path = path

    def _read(self):
        if not os.path.exists(self.path):
            return {}
        with open(self.path, encoding="utf-8") as fh:
            return json.load(fh)

    def claim(self, row_id, run_id):
        key = str(row_id)
        with open(self.path + ".lock", "w") as lf:
            fcntl.flock(lf, fcntl.LOCK_EX)
            data = self._read()
            if key in data:
                return False
            data[key] = {"run": run_id, "at": dt.datetime.now(dt.timezone.utc).isoformat()}
            tmp = self.path + ".tmp"
            with open(tmp, "w") as fh:
                json.dump(data, fh)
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
