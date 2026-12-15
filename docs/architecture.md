# Architecture

CheckMyApp serves a browser interface from Flask on `127.0.0.1`. The frontend calls JSON endpoints for Google Play search, permission reports, optional Groq analysis, and local analytics.

## Permission and alternative workflows

1. The user searches by app name and selects a Google Play listing.
2. Flask retrieves public metadata and available permission disclosures through `google-play-scraper`. The baseline report uses local rules to explain and classify permissions.
3. If the user consents and a Groq key is configured, CheckMyApp sends the app's title, category, a description excerpt, and listed permissions to Groq for contextual assessment. The baseline report remains available when contextual analysis fails.
4. With consent, Groq suggests similar apps from candidates retrieved from Google Play. The comparison can assess the selected app and up to three alternatives. If the comparison returns a preferred candidate, it uses the lowest counts of review and sensitive entries among eligible alternatives.
5. If permissions are flagged for review, the app shows a warning before directing the user to Google Play. The user can continue, explore alternatives, or review permissions.

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/` | Render the interface. |
| GET | `/api/search?q=...` | Find listings by app name. |
| GET | `/api/report?id=...` | Build the baseline report for a package. |
| GET | `/api/groq-status` | Check Groq connectivity and model availability. |
| POST | `/api/context` | Request contextual permission assessment for a package with consent. |
| POST | `/api/alternatives` | Request similar app suggestions with consent. |
| POST | `/api/compare` | Compare permission summaries for two to four package IDs with consent. |
| POST | `/api/decision` | Store a warning response when the user opts in. |
| GET | `/api/analytics` | Return aggregate counts for recorded responses. |

## Local storage

The warning-response endpoint stores only the recorded choice in a local SQLite database. The app creates `behaviour.db` when a decision is recorded or analytics are requested. The database and its SQLite sidecar files are ignored by Git. Groq credentials belong in the local `.env` file.
