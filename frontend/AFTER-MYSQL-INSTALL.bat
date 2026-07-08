@echo off
title AgroLink - Generate Prisma After MySQL
color 0A
cls

echo.
echo ╔═══════════════════════════════════════════════════════╗
echo ║                                                       ║
echo ║     AGROLINK - GENERATE PRISMA CLIENT                 ║
echo ║     Run this AFTER MySQL is installed                 ║
echo ║                                                       ║
echo ╚═══════════════════════════════════════════════════════╝
echo.
echo This will:
echo 1. Generate Prisma client
echo 2. Connect to your MySQL database
echo 3. Prepare AgroLink for full use
echo.
echo Make sure:
echo   ✓ MySQL is running (XAMPP/WAMP green light)
echo   ✓ Database 'agrolink' is created
echo.
pause

cd /d "C:\Users\lenovo\Desktop\agrolink-source\frontend"

echo.
echo Generating Prisma client...
echo.

node_modules\.bin\prisma generate

if errorlevel 1 (
    echo.
    echo ❌ ERROR: Prisma generation failed!
    echo.
    echo Common causes:
    echo 1. MySQL is not running
    echo 2. Database 'agrolink' doesn't exist
    echo 3. Wrong DATABASE_URL in .env
    echo.
    echo Current DATABASE_URL should be:
    echo mysql://root:@localhost:3306/agrolink
    echo.
    echo Solutions:
    echo 1. Start MySQL in XAMPP Control Panel
    echo 2. Create database in XAMPP Shell:
    echo    mysql -u root
    echo    CREATE DATABASE agrolink;
    echo    EXIT;
    echo.
    pause
    exit /b 1
)

echo.
echo ✓ SUCCESS! Prisma client generated
echo.
echo Your server is already running at:
echo http://localhost:8081
echo.
echo You can now:
echo 1. Refresh the browser
echo 2. Create your account (first user = admin)
echo 3. Start using AgroLink with full database functionality!
echo.

pause
