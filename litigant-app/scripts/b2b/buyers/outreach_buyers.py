#!/usr/bin/env python3
"""Аутріч АБ «Літіґент» до покупців прав вимоги ФГВФО: листи → Gmail-чернетки → Resend.

Кроки (з цієї папки):
  python3 fetch_auctions.py                       # 1. аукціони ФГВФО з Prozorro.Sale (кеш у ../data)
  python3 build_buyers.py                         # 2. покупці → ../data/buyers.csv
     (email дописується в ../data/buyer_contacts.csv лише з власного сайту компанії)
  python3 outreach_buyers.py render               # 3. тексти → ../data/buyers_letters.csv
  GMAIL_TOKEN_FILE=~/inbox-watcher/config/token_grygorenko.json GMAIL_NONINTERACTIVE=1 \
    ~/inbox-watcher/venv/bin/python outreach_buyers.py drafts [--dry-run]   # 4. чернетки «Літіґент/Покупці-чернетка»
  ... outreach_buyers.py send [--dry-run]         # 5. Resend лише тих, чиї чернетки ще існують

Чернетка, яку Юрій видалив, = відмова: такий лист не надсилається. Нічого не надсилається
без кроку send. Спільний denylist: ~/outreach-denylist.csv.
"""
from __future__ import annotations

import base64
import csv
import re
import sys
import time
import urllib.error
from datetime import datetime, timezone
from email.header import Header
from email.mime.text import MIMEText
from email.utils import formataddr, parseaddr
from pathlib import Path

HERE = Path(__file__).resolve().parent
B2B = HERE.parent
DATA = B2B / "data"
sys.path.insert(0, str(B2B))
# Відправник, ключ і Resend — ті самі, що в ../send_via_resend.py (імпорт лише для drafts/send:
# він тягне Gmail-клієнт з ~/inbox-watcher, якого немає в системному Python).

LETTERS = DATA / "buyers_letters.csv"
DRAFTS_LOG = DATA / "drafts_log_buyers.csv"
SENT_LOG = DATA / "sent_buyers.csv"
LABEL = "Літіґент/Покупці-чернетка"
DENYLIST = Path.home() / "outreach-denylist.csv"
MAX_PER_RUN = 20


def plural(n: int, one: str, few: str, many: str) -> str:
    if n % 10 == 1 and n % 100 != 11:
        return one
    if 2 <= n % 10 <= 4 and not 12 <= n % 100 <= 14:
        return few
    return many


def short_name(name: str) -> str:
    s = re.sub(r"(?i)товариство з обмеженою відпові[\w­]*", "ТОВ", name.replace("­", ""))
    s = re.sub(r"\s+", " ", s).strip()
    m = re.findall(r"[\"«]([^\"«»]+)", s)
    core = re.sub(r"\s*-\s*", "-", m[-1].strip() if m else s)
    core = re.sub(r"(?i)^ФК\s+", "", core)
    if not core.isupper():
        return core
    return " ".join(w if len(w) <= 3 else "-".join(x.capitalize() for x in w.split("-")) for w in core.split())


def company_name(name: str) -> str:
    s = re.sub(r"(?i)^товариство з обмеженою відпові[\w­]*", "ТОВ", name.replace("­", "").strip())
    return re.sub(r"\s+", " ", s)


def denied() -> set[str]:
    if not DENYLIST.exists():
        return set()
    return {line.split(",")[0].strip().lower() for line in DENYLIST.read_text(encoding="utf-8").splitlines() if "@" in line}


def render() -> int:
    tpl = (HERE / "buyers_letter.txt").read_text(encoding="utf-8")
    subj_tpl, body_tpl = tpl.split("\n---\n", 1)
    subj_tpl = subj_tpl.replace("SUBJECT:", "").strip()
    rows = list(csv.DictReader((DATA / "buyers.csv").open(encoding="utf-8")))
    out = []
    for r in rows:
        wins = int(r["wins"] or 0)
        if wins:
            part = f"придбала щонайменше {wins} {plural(wins, 'лот', 'лоти', 'лотів')} на аукціонах ФГВФО"
        else:
            part = "брала участь в аукціонах ФГВФО"
        v = {"company_short": short_name(r["name"]), "company_name": company_name(r["name"]),
             "edrpou": r["edrpou"], "participation": part}
        out.append({"edrpou": r["edrpou"], "company": v["company_short"], "email": r.get("email", ""),
                    "exclude": r.get("exclude", ""), "subject": subj_tpl.format(**v),
                    "body": body_tpl.format(**v).strip() + "\n"})
    with LETTERS.open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["edrpou", "company", "email", "exclude", "subject", "body"])
        w.writeheader()
        w.writerows(out)
    print(f"листів: {len(out)}; з email: {sum(1 for o in out if o['email'] and o['exclude'] != 'yes')} → {LETTERS}")
    return 0


def log_emails(path: Path) -> set[str]:
    return {r["email"].lower() for r in csv.DictReader(path.open(encoding="utf-8"))} if path.exists() else set()


def drafts(dry_run: bool) -> int:
    letters = list(csv.DictReader(LETTERS.open(encoding="utf-8")))
    skip = denied() | log_emails(DRAFTS_LOG) | log_emails(SENT_LOG)
    todo, seen = [], set()
    for L in letters:
        e = L["email"].strip().lower()
        if not e or L["exclude"] == "yes" or e in skip or e in seen:
            continue
        seen.add(e)
        todo.append((L, e))
    print(f"чернеток до створення: {len(todo)}")
    if dry_run or not todo:
        for L, e in todo:
            print(f"  {L['edrpou']} {L['company']} → {e}")
        return 0
    from send_via_resend import FROM, gmail_client
    svc = gmail_client.get_service()
    new_log = not DRAFTS_LOG.exists()
    with DRAFTS_LOG.open("a", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        if new_log:
            w.writerow(["at", "edrpou", "company", "email", "draft_id"])
        for L, e in todo:
            msg = MIMEText(L["body"], "plain", "utf-8")
            msg["To"] = e
            name, addr = parseaddr(FROM)
            msg["From"] = formataddr((name, addr), charset="utf-8")
            msg["Subject"] = str(Header(L["subject"], "utf-8"))
            raw = base64.urlsafe_b64encode(msg.as_bytes()).decode("ascii")
            d = gmail_client.gexec(svc.users().drafts().create(userId="me", body={"message": {"raw": raw}}))
            tid = d.get("message", {}).get("threadId")
            if tid:
                gmail_client.add_thread_label(tid, LABEL, svc=svc)
            w.writerow([datetime.now(timezone.utc).isoformat(timespec="seconds"), L["edrpou"], L["company"], e, d.get("id")])
            print(f"  ✓ {L['company']} → чернетка")
    return 0


def send(dry_run: bool) -> int:
    from send_via_resend import gmail_client, resend_key, resend_send
    key = resend_key()
    if not key and not dry_run:
        print("Немає LITIGANT_RESEND_API_KEY у scripts/b2b/.env — нічого не надіслано.")
        return 1
    if not DRAFTS_LOG.exists():
        print("до відправки: 0 (чернеток ще не створено)")
        return 0
    letters = {r["edrpou"]: r for r in csv.DictReader(LETTERS.open(encoding="utf-8"))}
    skip = denied() | log_emails(SENT_LOG)
    svc = gmail_client.get_service()
    queue = []
    for r in csv.DictReader(DRAFTS_LOG.open(encoding="utf-8")):
        if r["email"].lower() in skip:
            continue
        try:
            gmail_client.gexec(svc.users().drafts().get(userId="me", id=r["draft_id"], format="minimal"))
        except Exception:  # noqa: BLE001 — чернетку видалено = відмова
            print(f"  ⊘ {r['company']}: чернетку видалено — пропускаю")
            continue
        queue.append(r)
    print(f"до відправки: {len(queue)} (ліміт за запуск {MAX_PER_RUN})")
    new_log = not SENT_LOG.exists()
    with SENT_LOG.open("a", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        if new_log:
            w.writerow(["at", "edrpou", "company", "email", "resend_id"])
        for r in queue[:MAX_PER_RUN]:
            L = letters.get(r["edrpou"])
            if not L:
                print(f"  ✗ {r['company']}: немає тексту в buyers_letters.csv")
                continue
            if dry_run:
                print(f"  [тест] {r['company']} → {r['email']}")
                continue
            try:
                rid = resend_send(key, r["email"], L["subject"], L["body"])
            except urllib.error.HTTPError as e:
                print(f"  ✗ {r['company']}: Resend {e.code} {e.read().decode()[:150]}")
                continue
            w.writerow([datetime.now(timezone.utc).isoformat(timespec="seconds"), r["edrpou"], r["company"], r["email"], rid])
            f.flush()
            try:
                gmail_client.gexec(svc.users().drafts().delete(userId="me", id=r["draft_id"]))
            except Exception:  # noqa: BLE001
                pass
            print(f"  ✓ {r['company']} — надіслано")
            time.sleep(1)
    return 0


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    dry = "--dry-run" in sys.argv
    if cmd == "render":
        sys.exit(render())
    if cmd == "drafts":
        sys.exit(drafts(dry))
    if cmd == "send":
        sys.exit(send(dry))
    print(__doc__)
    sys.exit(2)
