# Complete fresh start script
Write-Host "🔄 Starting Fresh Setup..." -ForegroundColor Cyan
Write-Host ""

# Kill any existing node processes
Write-Host "Stopping any running Node processes..." -ForegroundColor Yellow
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

Write-Host "✅ Cleared old processes" -ForegroundColor Green
Write-Host ""

# Check backend
Write-Host "Checking Backend..." -ForegroundColor Cyan
Set-Location backend

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    npm install
}

if (-not (Test-Path ".env")) {
    Write-Host "Creating .env file..." -ForegroundColor Yellow
    @"
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=mysecretkey123
JWT_EXPIRE=7d
"@ | Out-File -FilePath .env -Encoding utf8
}

Write-Host "✅ Backend ready" -ForegroundColor Green
Write-Host ""
Write-Host "Starting Backend Server..." -ForegroundColor Cyan
Write-Host "Keep this window open!" -ForegroundColor Yellow
Write-Host ""

Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; npm run dev"

Start-Sleep -Seconds 3

# Check frontend
Write-Host ""
Write-Host "Checking Frontend..." -ForegroundColor Cyan
Set-Location ..\frontend

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    npm install
}

Write-Host "✅ Frontend ready" -ForegroundColor Green
Write-Host ""
Write-Host "Starting Frontend Server..." -ForegroundColor Cyan
Write-Host "Keep this window open too!" -ForegroundColor Yellow
Write-Host ""

Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; npm run dev"

Start-Sleep -Seconds 5

Write-Host ""
Write-Host "✅ Both servers starting!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Wait for both terminals to show 'ready' messages" -ForegroundColor White
Write-Host "2. Backend should show: 'Server is running on port 5000'" -ForegroundColor White
Write-Host "3. Frontend should show: 'Local: http://localhost:3000/'" -ForegroundColor White
Write-Host "4. Open browser to: http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "⚠️  If you see errors, check the terminal windows!" -ForegroundColor Yellow
