@echo off
cd /d "%~dp0"
if not exist .venv python -m venv .venv
if errorlevel 1 goto fail
.venv\Scripts\python -m pip install -r requirements.txt
if errorlevel 1 goto fail
if not exist .env copy .env.example .env >nul
echo Open http://127.0.0.1:5000 in your browser. Press Ctrl+C to stop.
.venv\Scripts\python app.py
goto end
:fail
echo Setup failed. Install Python 3.11+ and check your internet connection.
pause
:end
