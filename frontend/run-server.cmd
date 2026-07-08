@echo off
cd /d "%~dp0"
echo Generating Prisma client...
call node node_modules\prisma\build\index.js generate
echo.
echo Starting development server...
call node node_modules\vite\bin\vite.js dev
