@echo off
setlocal
set "site=https://akkaguwy.github.io/sprachwerk/"
where py >nul 2>nul
if not errorlevel 1 (
    py -3 -m webbrowser -t "%site%"
    if not errorlevel 1 exit /b 0
)
where python >nul 2>nul
if not errorlevel 1 (
    python -m webbrowser -t "%site%"
    if not errorlevel 1 exit /b 0
)
start "" "%site%"
