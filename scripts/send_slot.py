#!/usr/bin/env python3
"""Buyer holiday check for send_after times (Soliman, 15 Dec 2026).

Rule: no first email or follow up on a public holiday in the BUYER's own country
(and region, when the buyer's state or province is known). After a holiday the
email waits until the 2nd working day after the holiday ends. Holiday greetings
(step "greeting") are never blocked. No step 1, 2 or 3 email goes out from
21 Dec to 2 Jan (year end break).

Standard library only, no paid service. Usage:

  next slot for a new draft (prints send_after in UTC and buyer local time):
    python3 scripts/send_slot.py next --country DE --region BY \
        --tz Europe/Berlin --earliest 2027-01-05 [--step 2] [--seed abc]

  check existing rows (JSON list on stdin; each row needs send_after, country,
  optional region and step):
    python3 scripts/send_slot.py check < rows.json

  list the holidays the script knows for a country and year:
    python3 scripts/send_slot.py list --country US --year 2027

Countries: US, CA, GB, DE, NL, FR, SE, DK, NO, FI, PL, ES, IT, IN, JP, KR.
Any other country: weekends and the year end break only, with a warning.
Regions used: CA provinces (ON, QC, BC, AB), GB-SCT, DE states (BW, BY, ...),
ES-CT. An unknown region uses the national list only.
Korean lunar and Indian festival dates are hard coded for 2026 to 2028: add later years before 2029.
"""
import argparse
import datetime as dt
import json
import random
import sys
from zoneinfo import ZoneInfo

D = dt.date
DAY = dt.timedelta(days=1)


def easter(y):
    a = y % 19
    b, c = divmod(y, 100)
    d, e = divmod(b, 4)
    f = (b + 8) // 25
    g = (b - f + 1) // 3
    h = (19 * a + b - d - g + 15) % 30
    i, k = divmod(c, 4)
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l) // 451
    mo = (h + l - 7 * m + 114) // 31
    da = ((h + l - 7 * m + 114) % 31) + 1
    return D(y, mo, da)


def nth_weekday(y, m, wd, n):
    """n-th weekday (0=Mon) of a month; n=-1 means last."""
    if n > 0:
        d = D(y, m, 1)
        d += dt.timedelta(days=(wd - d.weekday()) % 7)
        return d + dt.timedelta(weeks=n - 1)
    d = D(y, m + 1, 1) - DAY if m < 12 else D(y, 12, 31)
    return d - dt.timedelta(days=(d.weekday() - wd) % 7)


def us_observed(d):
    if d.weekday() == 5:
        return d - DAY
    if d.weekday() == 6:
        return d + DAY
    return d


def uk_substitutes(days):
    """Weekend bank holidays move to the next free weekday."""
    out = set()
    for d in sorted(days):
        while d.weekday() >= 5 or d in out:
            d += DAY
        out.add(d)
    return out


def jp_equinox(y, spring):
    base = 20.8431 if spring else 23.2488
    return D(y, 3 if spring else 9,
             int(base + 0.242194 * (y - 1980) - int((y - 1980) / 4)))


KR_LUNAR = {  # Seollal 3 days, Buddha's Birthday, Chuseok 3 days
    2026: ["2026-02-16", "2026-02-17", "2026-02-18", "2026-05-24",
           "2026-09-24", "2026-09-25", "2026-09-26"],
    2027: ["2027-02-05", "2027-02-06", "2027-02-07", "2027-05-13",
           "2027-09-14", "2027-09-15", "2027-09-16"],
    2028: ["2028-01-25", "2028-01-26", "2028-01-27", "2028-05-02",
           "2028-10-02", "2028-10-03", "2028-10-04"],
}


IN_FESTIVALS = {  # Holi, Diwali (approximate, check before relying on them)
    2026: ["2026-03-04", "2026-11-08"],
    2027: ["2027-03-22", "2027-10-29"],
    2028: ["2028-03-11", "2028-10-17"],
}


class UnknownCountry(Exception):
    pass


def holidays(country, year, region=""):
    c, r, y = country.upper(), (region or "").upper(), year
    e = easter(y)
    good_fri, easter_mon = e - 2 * DAY, e + DAY
    ascension, whit_mon, corpus = e + 39 * DAY, e + 50 * DAY, e + 60 * DAY
    h = {}

    def add(d, name):
        h[d] = name

    if c == "US":
        for d, n in [(D(y, 1, 1), "New Year"), (D(y, 6, 19), "Juneteenth"),
                     (D(y, 7, 4), "Independence Day"), (D(y, 11, 11), "Veterans Day"),
                     (D(y, 12, 25), "Christmas")]:
            add(us_observed(d), n)
        add(nth_weekday(y, 1, 0, 3), "Martin Luther King Jr. Day")
        add(nth_weekday(y, 2, 0, 3), "Presidents Day")
        add(nth_weekday(y, 5, 0, -1), "Memorial Day")
        add(nth_weekday(y, 9, 0, 1), "Labor Day")
        add(nth_weekday(y, 10, 0, 2), "Columbus Day")
        add(nth_weekday(y, 11, 3, 4), "Thanksgiving")
    elif c == "CA":
        for d, n in [(D(y, 1, 1), "New Year"), (D(y, 7, 1), "Canada Day"),
                     (D(y, 12, 25), "Christmas"), (D(y, 12, 26), "Boxing Day")]:
            add(us_observed(d) if n != "Boxing Day" else d, n)
        if D(y, 12, 26).weekday() >= 5 or D(y, 12, 25).weekday() >= 5:
            for d in uk_substitutes({D(y, 12, 25), D(y, 12, 26)}):
                add(d, "Christmas or Boxing Day (substitute)")
        add(good_fri, "Good Friday")
        add(nth_weekday(y, 9, 0, 1), "Labour Day")
        may25 = D(y, 5, 25)
        add(may25 - dt.timedelta(days=(may25.weekday() or 7)), "Victoria Day")
        add(nth_weekday(y, 10, 0, 2), "Thanksgiving")
        if r in ("ON", "BC", "AB", "SK", "NB"):
            add(nth_weekday(y, 2, 0, 3), "Family Day")
        if r in ("ON", "BC"):
            add(nth_weekday(y, 8, 0, 1), "Civic Holiday")
        if r == "QC":
            add(D(y, 6, 24), "Saint-Jean-Baptiste")
            add(easter_mon, "Easter Monday")
        if r == "BC":
            add(D(y, 9, 30), "Truth and Reconciliation")
            add(D(y, 11, 11), "Remembrance Day")
    elif c in ("GB", "UK"):
        if r in ("SCT", "GB-SCT", "SCOTLAND"):
            base = {D(y, 1, 1), D(y, 1, 2)}
            for d in uk_substitutes(base):
                add(d, "New Year")
            add(nth_weekday(y, 8, 0, 1), "Summer bank holiday")
            add(D(y, 11, 30) if D(y, 11, 30).weekday() < 5 else
                D(y, 11, 30) + dt.timedelta(days=7 - D(y, 11, 30).weekday()),
                "St Andrew's Day")
        else:
            for d in uk_substitutes({D(y, 1, 1)}):
                add(d, "New Year")
            add(easter_mon, "Easter Monday")
            add(nth_weekday(y, 8, 0, -1), "Summer bank holiday")
        add(good_fri, "Good Friday")
        add(nth_weekday(y, 5, 0, 1), "Early May bank holiday")
        add(nth_weekday(y, 5, 0, -1), "Spring bank holiday")
        for d in uk_substitutes({D(y, 12, 25), D(y, 12, 26)}):
            add(d, "Christmas or Boxing Day")
    elif c == "DE":
        for d, n in [(D(y, 1, 1), "Neujahr"), (good_fri, "Karfreitag"),
                     (easter_mon, "Ostermontag"), (D(y, 5, 1), "Tag der Arbeit"),
                     (ascension, "Christi Himmelfahrt"), (whit_mon, "Pfingstmontag"),
                     (D(y, 10, 3), "Tag der Deutschen Einheit"),
                     (D(y, 12, 25), "Weihnachten"), (D(y, 12, 26), "Zweiter Weihnachtstag")]:
            add(d, n)
        if r in ("BW", "BY", "ST"):
            add(D(y, 1, 6), "Heilige Drei Koenige")
        if r in ("BW", "BY", "HE", "NW", "RP", "SL"):
            add(corpus, "Fronleichnam")
        if r in ("BY", "SL"):
            add(D(y, 8, 15), "Mariae Himmelfahrt")
        if r in ("BB", "MV", "SN", "ST", "TH", "HB", "HH", "NI", "SH"):
            add(D(y, 10, 31), "Reformationstag")
        if r in ("BW", "BY", "NW", "RP", "SL"):
            add(D(y, 11, 1), "Allerheiligen")
        if r in ("BE", "MV"):
            add(D(y, 3, 8), "Frauentag")
        if r == "SN":
            nov23 = D(y, 11, 23)
            add(nov23 - dt.timedelta(days=(nov23.weekday() - 2) % 7 or 7), "Buss- und Bettag")
    elif c == "NL":
        kd = D(y, 4, 27)
        if kd.weekday() == 6:
            kd -= DAY
        for d, n in [(D(y, 1, 1), "Nieuwjaar"), (good_fri, "Goede Vrijdag"),
                     (easter_mon, "Tweede Paasdag"), (kd, "Koningsdag"),
                     (D(y, 5, 5), "Bevrijdingsdag"), (ascension, "Hemelvaart"),
                     (whit_mon, "Tweede Pinksterdag"), (D(y, 12, 25), "Kerst"),
                     (D(y, 12, 26), "Tweede Kerstdag")]:
            add(d, n)
    elif c == "FR":
        for d, n in [(D(y, 1, 1), "Jour de l'an"), (easter_mon, "Lundi de Paques"),
                     (D(y, 5, 1), "Fete du Travail"), (D(y, 5, 8), "Victoire 1945"),
                     (ascension, "Ascension"), (whit_mon, "Lundi de Pentecote"),
                     (D(y, 7, 14), "Fete nationale"), (D(y, 8, 15), "Assomption"),
                     (D(y, 11, 1), "Toussaint"), (D(y, 11, 11), "Armistice"),
                     (D(y, 12, 25), "Noel")]:
            add(d, n)
    elif c == "SE":
        jun19 = D(y, 6, 19)
        mid_eve = jun19 + dt.timedelta(days=(4 - jun19.weekday()) % 7)
        for d, n in [(D(y, 1, 1), "Nyarsdagen"), (D(y, 1, 6), "Trettondedag jul"),
                     (good_fri, "Langfredagen"), (easter_mon, "Annandag pask"),
                     (D(y, 5, 1), "Forsta maj"), (ascension, "Kristi himmelsfard"),
                     (D(y, 6, 6), "Nationaldagen"), (mid_eve, "Midsommarafton"),
                     (D(y, 12, 24), "Julafton"), (D(y, 12, 25), "Juldagen"),
                     (D(y, 12, 26), "Annandag jul"), (D(y, 12, 31), "Nyarsafton")]:
            add(d, n)
    elif c == "DK":
        for d, n in [(D(y, 1, 1), "Nytaar"), (e - 3 * DAY, "Skaertorsdag"),
                     (good_fri, "Langfredag"), (easter_mon, "2. paaskedag"),
                     (ascension, "Kristi himmelfart"), (whit_mon, "2. pinsedag"),
                     (D(y, 6, 5), "Grundlovsdag"), (D(y, 12, 24), "Juleaften"),
                     (D(y, 12, 25), "Juledag"), (D(y, 12, 26), "2. juledag")]:
            add(d, n)
    elif c == "NO":
        for d, n in [(D(y, 1, 1), "Nyttaarsdag"), (e - 3 * DAY, "Skjaertorsdag"),
                     (good_fri, "Langfredag"), (easter_mon, "2. paaskedag"),
                     (D(y, 5, 1), "Arbeidernes dag"), (D(y, 5, 17), "Grunnlovsdag"),
                     (ascension, "Kristi himmelfart"), (whit_mon, "2. pinsedag"),
                     (D(y, 12, 25), "1. juledag"), (D(y, 12, 26), "2. juledag")]:
            add(d, n)
    elif c == "FI":
        jun19 = D(y, 6, 19)
        mid_eve = jun19 + dt.timedelta(days=(4 - jun19.weekday()) % 7)
        for d, n in [(D(y, 1, 1), "Uudenvuodenpaiva"), (D(y, 1, 6), "Loppiainen"),
                     (good_fri, "Pitkaperjantai"), (easter_mon, "2. paasiaispaiva"),
                     (D(y, 5, 1), "Vappu"), (ascension, "Helatorstai"),
                     (mid_eve, "Juhannusaatto"), (D(y, 12, 6), "Itsenaisyyspaiva"),
                     (D(y, 12, 24), "Jouluaatto"), (D(y, 12, 25), "Joulupaiva"),
                     (D(y, 12, 26), "Tapaninpaiva")]:
            add(d, n)
    elif c == "PL":
        for d, n in [(D(y, 1, 1), "Nowy Rok"), (D(y, 1, 6), "Trzech Kroli"),
                     (easter_mon, "Poniedzialek Wielkanocny"), (D(y, 5, 1), "Swieto Pracy"),
                     (D(y, 5, 3), "Swieto Konstytucji"), (corpus, "Boze Cialo"),
                     (D(y, 8, 15), "Wniebowziecie"), (D(y, 11, 1), "Wszystkich Swietych"),
                     (D(y, 11, 11), "Swieto Niepodleglosci"), (D(y, 12, 24), "Wigilia"),
                     (D(y, 12, 25), "Boze Narodzenie"), (D(y, 12, 26), "Drugi dzien swiat")]:
            add(d, n)
    elif c == "ES":
        for d, n in [(D(y, 1, 1), "Ano Nuevo"), (D(y, 1, 6), "Reyes"),
                     (good_fri, "Viernes Santo"), (D(y, 5, 1), "Dia del Trabajo"),
                     (D(y, 8, 15), "Asuncion"), (D(y, 10, 12), "Fiesta Nacional"),
                     (D(y, 11, 1), "Todos los Santos"), (D(y, 12, 6), "Constitucion"),
                     (D(y, 12, 8), "Inmaculada"), (D(y, 12, 25), "Navidad")]:
            add(d, n)
        if r in ("CT", "ES-CT", "CATALONIA"):
            for d, n in [(easter_mon, "Dilluns de Pasqua"), (D(y, 6, 24), "Sant Joan"),
                         (D(y, 9, 11), "Diada"), (D(y, 12, 26), "Sant Esteve")]:
                add(d, n)
    elif c == "IT":
        for d, n in [(D(y, 1, 1), "Capodanno"), (D(y, 1, 6), "Epifania"),
                     (easter_mon, "Lunedi dell'Angelo"), (D(y, 4, 25), "Liberazione"),
                     (D(y, 5, 1), "Festa del Lavoro"), (D(y, 6, 2), "Festa della Repubblica"),
                     (D(y, 8, 15), "Ferragosto"), (D(y, 11, 1), "Ognissanti"),
                     (D(y, 12, 8), "Immacolata"), (D(y, 12, 25), "Natale"),
                     (D(y, 12, 26), "Santo Stefano")]:
            add(d, n)
    elif c == "JP":
        fixed = [(D(y, 1, 1), "Shogatsu"), (D(y, 1, 2), "Shogatsu (business)"),
                 (D(y, 1, 3), "Shogatsu (business)"), (D(y, 2, 11), "National Foundation Day"),
                 (D(y, 2, 23), "Emperor's Birthday"), (jp_equinox(y, True), "Vernal Equinox"),
                 (D(y, 4, 29), "Showa Day"), (D(y, 5, 3), "Constitution Day"),
                 (D(y, 5, 4), "Greenery Day"), (D(y, 5, 5), "Children's Day"),
                 (D(y, 8, 11), "Mountain Day"), (jp_equinox(y, False), "Autumnal Equinox"),
                 (D(y, 11, 3), "Culture Day"), (D(y, 11, 23), "Labour Thanksgiving"),
                 (D(y, 12, 29), "Year end (business)"), (D(y, 12, 30), "Year end (business)"),
                 (D(y, 12, 31), "Year end (business)")]
        for d, n in fixed:
            add(d, n)
        add(nth_weekday(y, 1, 0, 2), "Coming of Age Day")
        add(nth_weekday(y, 7, 0, 3), "Marine Day")
        add(nth_weekday(y, 9, 0, 3), "Respect for the Aged Day")
        add(nth_weekday(y, 10, 0, 2), "Sports Day")
        for d in [d for d in list(h) if d.weekday() == 6]:
            s = d + DAY
            while s in h:
                s += DAY
            add(s, "Substitute holiday")
    elif c == "KR":
        for d, n in [(D(y, 1, 1), "New Year"), (D(y, 3, 1), "Independence Movement Day"),
                     (D(y, 5, 5), "Children's Day"), (D(y, 6, 6), "Memorial Day"),
                     (D(y, 8, 15), "Liberation Day"), (D(y, 10, 3), "National Foundation Day"),
                     (D(y, 10, 9), "Hangul Day"), (D(y, 12, 25), "Christmas")]:
            add(d, n)
        if y not in KR_LUNAR:
            raise SystemExit(f"KR lunar holidays for {y} are not in the table yet")
        for s in KR_LUNAR[y]:
            add(D.fromisoformat(s), "Lunar holiday")
        for d in [d for d in list(h) if d.weekday() >= 5]:
            s = d + DAY
            while s.weekday() >= 5 or s in h:
                s += DAY
            add(s, "Substitute holiday")
    elif c == "IN":
        for d, n in [(D(y, 1, 26), "Republic Day"), (D(y, 8, 15), "Independence Day"),
                     (D(y, 10, 2), "Gandhi Jayanti")]:
            add(d, n)
        for s in IN_FESTIVALS.get(y, []):
            add(D.fromisoformat(s), "Holi or Diwali")
    else:
        raise UnknownCountry(country)
    return h


def known(country):
    try:
        holidays(country, 2027)
        return True
    except UnknownCountry:
        return False
    except SystemExit:
        return True


def year_end(d):
    return (d.month == 12 and d.day >= 21) or (d.month == 1 and d.day <= 2)


def blocked(d, country, region=""):
    """Reason the buyer-local date d is not allowed for step 1/2/3, or None."""
    hol = {}
    try:
        for y in (d.year - 1, d.year, d.year + 1):
            hol.update(holidays(country, y, region))
    except UnknownCountry:
        hol = {}  # no list for this country: weekends and year end break only
    if d.weekday() >= 5:
        return "weekend"
    if d in hol:
        return f"holiday: {hol[d]}"
    if year_end(d):
        return "year end break 21 Dec to 2 Jan"
    p = d - DAY
    while p.weekday() >= 5:
        p -= DAY
    if p in hol or year_end(p):
        why = hol.get(p, "year end break")
        return f"1st working day after {why} ({p.isoformat()}); wait one more working day"
    return None


def next_slot(country, region, tz, earliest, step="1", seed=None):
    zone = ZoneInfo(tz)
    d = earliest
    if str(step).lower() != "greeting":
        while blocked(d, country, region):
            d += DAY
    rnd = random.Random(seed)
    minute = rnd.randint(0, 89)  # 10:00 to 11:29 buyer local time
    local = dt.datetime(d.year, d.month, d.day, 10 + minute // 60, minute % 60, tzinfo=zone)
    return local, local.astimezone(dt.timezone.utc)


WINDOW_START, WINDOW_END = 10 * 60, 11 * 60 + 29  # buyer-local minutes, inclusive


def normalise_step(step):
    """'1', 'Email 1', 'step 2' -> '1'/'2'/'3'; 'greeting' -> 'greeting'; anything else -> None."""
    s = str(step or "").strip().lower()
    if "greeting" in s:
        return "greeting"
    digits = "".join(ch for ch in s if ch.isdigit())
    return digits if digits in ("1", "2", "3") else None


def check_rows(rows):
    """Validate outbox rows (dicts with id, company, send_after, tz, country, region, step).

    Returns (problems, checked). Every row that is not clearly fine is a problem:
    unknown step labels, missing time zone or country, times outside 10:00-11:29
    buyer local time, weekends, holidays and the year end break.
    """
    problems = []
    checked = 0
    for r in rows:
        ident = f"id={r.get('id')} {r.get('company', '')}".strip()
        step = normalise_step(r.get("step"))
        if step is None:
            problems.append(f"UNKNOWN STEP {ident}: step={r.get('step')!r}")
            continue
        if step == "greeting":
            continue  # holiday greetings are never blocked by the holiday rule
        checked += 1
        if not r.get("country"):
            problems.append(f"UNKNOWN COUNTRY {ident}")
            continue
        if not r.get("tz"):
            problems.append(f"UNKNOWN TZ {ident}: time zone missing")
            continue
        try:
            utc = dt.datetime.fromisoformat(str(r["send_after"]).replace("Z", "+00:00"))
        except (KeyError, ValueError):
            problems.append(f"BAD send_after {ident}")
            continue
        if not known(r["country"]):
            problems.append(f"NO HOLIDAY LIST {ident}: {r['country']}")
        local = utc.astimezone(ZoneInfo(r["tz"]))
        minutes = local.hour * 60 + local.minute
        if not WINDOW_START <= minutes <= WINDOW_END:
            problems.append(f"OUTSIDE WINDOW {ident}: {local:%a %d %b %H:%M} {r['tz']} (allowed 10:00-11:29)")
        try:
            why = blocked(local.date(), r["country"], r.get("region", ""))
        except SystemExit as exc:  # e.g. KR lunar table has no entry for that year
            problems.append(f"UNKNOWN HOLIDAY DATA {ident}: {exc}")
            continue
        if why:
            problems.append(f"BLOCKED {ident} {local.date()}: {why}")
    return problems, checked


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    n = sub.add_parser("next")
    n.add_argument("--country", required=True)
    n.add_argument("--region", default="")
    n.add_argument("--tz", required=True)
    n.add_argument("--earliest", required=True, help="YYYY-MM-DD, buyer local date")
    n.add_argument("--step", default="1")
    n.add_argument("--seed")
    sub.add_parser("check")
    l = sub.add_parser("list")
    l.add_argument("--country", required=True)
    l.add_argument("--region", default="")
    l.add_argument("--year", type=int, required=True)
    a = ap.parse_args()

    if a.cmd == "next":
        local, utc = next_slot(a.country, a.region, a.tz, D.fromisoformat(a.earliest), a.step, a.seed)
        out = {"send_after": utc.strftime("%Y-%m-%dT%H:%M:00.000Z"),
               "buyer_local": local.strftime("%a %d %b %Y %H:%M %Z")}
        if not known(a.country):
            out["warning"] = f"no holiday list for {a.country}: put HOLIDAY LIST MISSING in note"
        print(json.dumps(out))
    elif a.cmd == "list":
        for d, name in sorted(holidays(a.country, a.year, a.region).items()):
            print(d.isoformat(), d.strftime("%a"), name)
    else:
        problems, checked = check_rows(json.load(sys.stdin))
        for p in problems:
            print(p)
        print(f"{checked} rows checked (greetings excluded), {len(problems)} problems")
        sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
