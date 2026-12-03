#!/usr/bin/env python3
"""Покупці прав вимоги ФГВФО на Prozorro.Sale → data/buyers.csv.

Джерела: data/dgf_procedures.json (fetch_auctions.py — усі аукціони ФГВФО) і
~/clients_db/output/prozorro_sale_state.db (monitor_prozorro_sale.py). Беремо учасників і переможців лише тих
лотів, де продаються права вимоги / кредити / дебіторка.

Лише юрособи (ЄДРПОУ з 8 цифр): фізособи й ФОП не беремо (персональні дані).
Банки, держпідприємства, ФГВФО і майданчики торгів — виключено.
Контакти (email/сайт) у Prozorro приховані; їх дописує людина в data/buyer_contacts.csv
лише з власного сайту компанії (див. README.md). Поля, внесені вручну, зберігаються між запусками.
"""
from __future__ import annotations

import csv
import json
import os
import re
import sqlite3
from collections import defaultdict
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = ROOT.parent / "data"
STATE_DB = Path(os.environ.get("PROZORRO_STATE_DB", Path.home() / "clients_db/output/prozorro_sale_state.db"))
DAYS = int(os.environ.get("BUYERS_DAYS", "365"))

DEBT_RE = re.compile(r"прав\w*\s+вимог|кредит|дебітор|позик|заборгован", re.I)
NOT_DEBT_RE = re.compile(r"автомоб|транспорт|обладнан|сервер|техні|меблі", re.I)
EXCLUDE_NAME_RE = re.compile(
    r"\bБАНК\b|БАНК\"|БАНК»|ДЕРЖАВН|НАЦІОНАЛЬН|ФОНД ГАРАНТУВАННЯ|КОМУНАЛЬН|ЕЛЕКТРОННІ ТОРГ|БІРЖ", re.I)

FIELDS = ["edrpou", "name", "bids", "wins", "won_uah", "last_bid", "banks", "lots",
          "contact_person", "website", "email", "email_source", "exclude", "note"]
MANUAL = ["website", "email", "email_source", "exclude", "note"]


def text(v) -> str:
    if isinstance(v, dict):
        return v.get("uk_UA") or next(iter(v.values()), "")
    return v or ""


def main() -> None:
    since = (datetime.now(timezone.utc) - timedelta(days=DAYS)).isoformat()
    procs: dict[str, dict] = {}
    if STATE_DB.exists():
        for pid, raw in sqlite3.connect(STATE_DB).execute(
                "select procedure_id, raw_json from seen_procedures where date_modified >= ?", (since,)):
            procs[pid] = json.loads(raw)
    cache = DATA / "dgf_procedures.json"          # fetch_auctions.py — усі банки ФГВФО
    if cache.exists():
        for pid, d in json.loads(cache.read_text(encoding="utf-8")).items():
            if (d.get("dateModified") or "") >= since:
                procs[pid] = d
    agg: dict[str, dict] = defaultdict(lambda: {"name": "", "bids": 0, "wins": 0, "won_uah": 0.0,
                                                "last_bid": "", "banks": set(), "lots": set(), "cp": set()})
    lots_seen = 0
    for d in procs.values():
        title = text(d.get("title")) + " " + text(d.get("description"))
        if not DEBT_RE.search(title) or NOT_DEBT_RE.search(text(d.get("title"))):
            continue
        lots_seen += 1
        bank = text((d.get("sellingEntity") or {}).get("name")) or text((d.get("owner") or ""))
        lot = d.get("lotId") or d.get("auctionId") or ""
        for b in d.get("bids") or []:
            for p in b.get("bidders") or []:
                e = p["identifier"]["id"]
                r = agg[e]
                r["name"] = text(p["identifier"].get("legalName")) or text(p.get("name"))
                r["bids"] += 1
                r["lots"].add(lot)
                if bank:
                    r["banks"].add(bank)
                r["last_bid"] = max(r["last_bid"], (b.get("datePublished") or "")[:10])
                cp = text((p.get("contactPoint") or {}).get("name"))
                if cp:
                    r["cp"].add(cp.strip())
        for a in d.get("awards") or []:
            if a.get("status") in ("unsuccessful", "cancelled"):
                continue
            for p in a.get("buyers") or []:
                agg[p["identifier"]["id"]]["wins"] += 1
        for c in d.get("contracts") or []:
            if c.get("status") in ("cancelled",):
                continue
            for p in c.get("buyers") or []:
                agg[p["identifier"]["id"]]["won_uah"] += float((c.get("value") or {}).get("amount") or 0)

    out_path = DATA / "buyers.csv"
    manual: dict[str, dict] = {}
    if out_path.exists():
        for r in csv.DictReader(out_path.open(encoding="utf-8")):
            manual[r["edrpou"]] = {k: r.get(k, "") for k in MANUAL}
    contacts_path = DATA / "buyer_contacts.csv"
    if contacts_path.exists():
        for r in csv.DictReader(contacts_path.open(encoding="utf-8")):
            m = manual.setdefault(r["edrpou"], {k: "" for k in MANUAL})
            for k in MANUAL:
                if r.get(k):
                    m[k] = r[k]

    rows = []
    for e, r in agg.items():
        if not re.fullmatch(r"\d{8}", e):          # фізособи/ФОП (10 цифр) — не беремо
            continue
        if EXCLUDE_NAME_RE.search(r["name"]):
            continue
        row = {"edrpou": e, "name": r["name"], "bids": r["bids"], "wins": r["wins"],
               "won_uah": round(r["won_uah"]), "last_bid": r["last_bid"],
               "banks": "; ".join(sorted(r["banks"]))[:300], "lots": "; ".join(sorted(r["lots"]))[:300],
               "contact_person": "; ".join(sorted(r["cp"]))[:120]}
        row.update(manual.get(e, {k: "" for k in MANUAL}))
        rows.append(row)
    rows.sort(key=lambda x: (-int(x["wins"]), -float(x["won_uah"]), -int(x["bids"])))
    DATA.mkdir(exist_ok=True)
    with out_path.open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        w.writerows(rows)
    with_email = sum(1 for r in rows if r["email"] and r["exclude"] != "yes")
    print(f"лотів з правами вимоги: {lots_seen}; покупців-юросіб: {len(rows)}; з email: {with_email} → {out_path}")


if __name__ == "__main__":
    main()
