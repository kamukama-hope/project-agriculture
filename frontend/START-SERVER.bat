@echo off
title AgroLink Development Server
color 0A
cd /d "%~dp0"

echo.
echo ====================================
echo    AGROLINK SERVER - UGANDA
echo ====================================
echo.

REM Check if MySQL is accessible
echo [Step 1/3] Checking environment...
if not exist ".env" (
    echo ERROR: .env file not found!
    pause
    exit /b 1
)

REM Generate Prisma Client
echo [Step 2/3] Generating Prisma client...
node_modules\.bin\prisma generate
if errorlevel 1 (
    echo.
    echo ERROR: Prisma generation failed!
    echo.
    echo Common issues:
    echo 1. MySQL is not running
    echo 2. Database 'agrolink' doesn't exist
    echo 3. DATABASE_URL in .env is incorrect
    echo.
    echo Current DATABASE_URL should be:
    echo mysql://root:@localhost:3306/agrolink
    echo.
    pause
    exit /b 1
)

echo.
echo [Step 3/3] Starting Vite dev server...
echo.
echo Server will be available at: http://localhost:5173
echo Press Ctrl+C to stop the server
echo.

node_modules\.bin\vite dev

pause
