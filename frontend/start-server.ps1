# AgroLink Development Server Starter
Set-Location $PSScriptRoot
Write-Host "Starting AgroLink Development Server..." -ForegroundColor Green
Write-Host ""

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
}

# Check if Prisma client is generated
Write-Host "Generating Prisma client..." -ForegroundColor Yellow
npx prisma generate

# Start the dev server
Write-Host ""
Write-Host "Starting Vite development server..." -ForegroundColor Green
Write-Host "The website will open at http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
npm run dev
