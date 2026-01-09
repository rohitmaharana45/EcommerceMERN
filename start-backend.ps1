# PowerShell script to start backend server
Write-Host "Starting Backend Server..." -ForegroundColor Green
Write-Host ""

# Check if in correct directory
if (-not (Test-Path "backend")) {
    Write-Host "Error: backend folder not found!" -ForegroundColor Red
    Write-Host "Please run this script from the project root directory" -ForegroundColor Yellow
    exit 1
}

# Navigate to backend
Set-Location backend

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
}

# Check if .env exists
if (-not (Test-Path ".env")) {
    Write-Host "Warning: .env file not found!" -ForegroundColor Yellow
    Write-Host "Creating .env file from defaults..." -ForegroundColor Yellow
    @"
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=mysecretkey123
JWT_EXPIRE=7d
"@ | Out-File -FilePath .env -Encoding utf8
    Write-Host ".env file created!" -ForegroundColor Green
}

# Start server
Write-Host ""
Write-Host "Starting backend server on port 5000..." -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop" -ForegroundColor Yellow
Write-Host ""
npm run dev
