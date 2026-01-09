# PowerShell script to start frontend server
Write-Host "Starting Frontend Server..." -ForegroundColor Green
Write-Host ""

# Check if in correct directory
if (-not (Test-Path "frontend")) {
    Write-Host "Error: frontend folder not found!" -ForegroundColor Red
    Write-Host "Please run this script from the project root directory" -ForegroundColor Yellow
    exit 1
}

# Navigate to frontend
Set-Location frontend

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
}

# Start server
Write-Host ""
Write-Host "Starting frontend server on port 3000..." -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop" -ForegroundColor Yellow
Write-Host ""
npm run dev
