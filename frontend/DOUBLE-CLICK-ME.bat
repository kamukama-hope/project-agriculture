@echo off
title AgroLink Development Server
cd /d "%~dp0"
echo ========================================
echo   Starting AgroLink Development Server
echo ========================================
echo.
powershell -ExecutionPolicy Bypass -File "%~dp0start-server.ps1"
pause
