# Klerr QA Lab (local demo)

From the repository root, use two terminals:
- `python3 qa-tracker/server.py` — tracker: http://127.0.0.1:8787/
- `npm run dev -- --host 127.0.0.1` — Klerr home page with QA Lab button.

No login is required. Tickets and screenshots are saved in `qa-tracker/tickets.sqlite3`. The demo binds to loopback; do not expose it through a tunnel or deploy it as-is. The button is omitted in production. Hosting with real accounts is future work.
