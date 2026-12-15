# CheckMyApp

CheckMyApp is a Flask web app that helps users review Android app permissions before installation. Search by app name, select the matching Google Play listing, and see what each disclosed permission can allow. The workflow requires no APK upload.

## Features

- Search Google Play and identify the app by its icon, developer, and package ID.
- Read plain-language permission explanations and review entries that may need more scrutiny.
- With consent and a configured Groq key, assess permissions in the context of the app's advertised features, discover similar apps, and compare their listed permissions.
- Review a warning before opening Google Play if the report contains permissions flagged for review.
- Optionally record the warning response and view aggregate counts for continuing, exploring alternatives, and reviewing permissions.

## Run locally

Use Python 3.11 or newer. Google Play lookup and Groq features require internet access.

**Ubuntu or Linux**

```bash
bash start.sh
```

If Ubuntu cannot create the virtual environment, install `python3-venv` and rerun the launcher.

**Windows Command Prompt**

```bat
start.bat
```

Run the launcher from the project folder, then open [http://127.0.0.1:5000](http://127.0.0.1:5000). Search for an app such as **Truecaller** to try the permission report.

The launcher installs the dependencies in `.venv` and creates a local `.env` from `.env.example`. For optional AI features, set `GROQ_API_KEY` in `.env`, choose a `GROQ_MODEL` available to your account if needed, and restart. Keep your key private. The Google Play region defaults to India (`in`) and can be set using `PLAY_COUNTRY`.

## Repository layout

| Path | Purpose |
| --- | --- |
| `app.py` | Flask application, Google Play lookup, baseline permission rules, and alternative search |
| `upgrade.py` | Contextual analysis, comparison, decision recording, and analytics routes |
| `permissions.py` | Standalone permission explanation helper included with the project |
| `templates/`, `static/` | HTML interface, JavaScript, and styles |
| `requirements.txt` | Python dependencies |
| `start.sh`, `start.bat` | Local launchers |
| `.env.example` | Local configuration template |
| [docs/architecture.md](docs/architecture.md) | Data flow, API routes, and storage |

## Limitations

The app uses an unofficial Google Play scraper. Listings may be unavailable or provide incomplete permission disclosures. Contextual assessment uses advertised features and listed permissions, so it cannot establish runtime behaviour or certify an app's safety. Analytics count recorded choices and cannot verify installations or count unique participants.

**Author** — Nayan Biju, M.Sc. Cyber Security, Digital University Kerala
