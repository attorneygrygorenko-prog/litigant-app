#!/usr/bin/env python3
"""Завантажує всі аукціони ФГВФО (dgf-procedure.prozorro.sale) за період → data/dgf_procedures.json.

API віддає процедури за зростанням dateModified по 100 штук; гортаємо від дати останнього
запису. Кожна процедура зберігається в останньому стані (за id). Повторний запуск
догружає лише нове (від останньої збереженої дати).

    python3 fetch_auctions.py            # з кешу або 365 днів назад
    python3 fetch_auctions.py --days 540
"""
from __future__ import annotations

import argparse
import json
import time
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "data"
CACHE = DATA / "dgf_procedures.json"
API = "https://dgf-procedure.prozorro.sale/api/search/byDateModified/"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 13_0) AppleWebKit/537.36"
KEEP = ("title", "description", "status", "lotId", "auctionId", "sellingEntity", "sellingMethod",
        "dateModified", "datePublished", "value", "bids", "awards", "contracts", "auctionPeriod")


def get(since: str) -> list[dict]:
    url = API + urllib.parse.quote(since, safe=":-.") + "?limit=100"
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                return json.loads(r.read())
        except Exception as e:  # мережа / 5xx — повтор
            print(f"  повтор {attempt + 1}: {e}")
            time.sleep(3 * (attempt + 1))
    raise SystemExit("API недоступне — спробуйте пізніше")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--days", type=int, default=365)
    a = ap.parse_args()
    DATA.mkdir(exist_ok=True)
    store: dict[str, dict] = json.loads(CACHE.read_text(encoding="utf-8")) if CACHE.exists() else {}
    since = max((p["dateModified"] for p in store.values()), default=None) or \
        (datetime.now(timezone.utc) - timedelta(days=a.days)).strftime("%Y-%m-%dT00:00:00")
    pages = new = 0
    while True:
        batch = get(since)
        pages += 1
        for p in batch:
            pid = p.get("_id") or p.get("id")
            if pid not in store:
                new += 1
            store[pid] = {k: p.get(k) for k in KEEP}
        if len(batch) < 100 or batch[-1]["dateModified"] == since:
            break
        since = batch[-1]["dateModified"]
        if pages % 10 == 0:
            print(f"  сторінок {pages}, процедур {len(store)}, дата {since[:10]}")
        time.sleep(0.3)
    CACHE.write_text(json.dumps(store, ensure_ascii=False), encoding="utf-8")
    print(f"сторінок: {pages}; нових процедур: {new}; усього в кеші: {len(store)} → {CACHE}")


if __name__ == "__main__":
    main()
