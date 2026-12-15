#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
if ! command -v python3 >/dev/null; then echo 'Python 3.11+ is required.'; exit 1; fi
if [ ! -d .venv ]; then
  python3 -m venv .venv || { echo 'On Ubuntu install python3-venv, then rerun this script.'; exit 1; }
fi
.venv/bin/python -m pip install -r requirements.txt
if [ ! -f .env ]; then cp .env.example .env; fi
echo 'Open http://127.0.0.1:5000 in your browser. Press Ctrl+C to stop.'
exec .venv/bin/python app.py
