@echo off
setlocal

where.exe node.exe >nul 2>&1
if errorlevel 1 (
    echo Node.js is required. Install it and add node.exe to PATH.
    pause
    exit /b 1
)

if not "%~1"=="" set "PORT=%~1"
echo Starting uBCIDataHub. Press Ctrl+C to stop.
node.exe "%~dp0frontend\web\scripts\serve.mjs"
if errorlevel 1 (
    echo Startup failed. If the port is in use, try start.cmd 8080.
    pause
    exit /b 1
)
