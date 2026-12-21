# Klerr QA Lab (local demo)

From the repository root, use two terminals:
- `python3 qa-tracker/server.py` — tracker: http://127.0.0.1:8787/
- `npm run dev -- --host 127.0.0.1` — Klerr home page with QA Lab button.

No login is required. Tickets and screenshots are saved in `qa-tracker/tickets.sqlite3`. The demo binds to loopback; do not expose it through a tunnel or deploy it as-is. Hosting with real accounts is future work.

On GitHub Pages the homepage button opens /qa-lab/, a static demo. Each browser keeps its own board in localStorage. No shared accounts or database are published. The Python server at port 8787 still offers the SQLite-backed local workflow.
