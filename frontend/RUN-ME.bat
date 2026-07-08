@echo off
title AgroLink Development Server
color 0A
cls
echo.
echo     ╔══════════════════════════════════════════╗
echo     ║     AGROLINK DEVELOPMENT SERVER          ║
echo     ║     Localized for Uganda (UGX)           ║
echo     ╚══════════════════════════════════════════╝
echo.
cd /d "%~dp0"
echo [1/2] Generating Prisma client...
call node node_modules\prisma\build\index.js generate
if errorlevel 1 (
    echo.
    echo ERROR: Prisma generation failed!
    echo Make sure MySQL is running and DATABASE_URL is correct in .env
    pause
    exit /b 1
)
echo.
echo [2/2] Starting Vite development server...
echo.
echo The server will start at http://localhost:5173
echo Press Ctrl+C to stop the server
echo.
call node node_modules\vite\bin\vite.js dev
pause
