# Test if frontend is working
Write-Host "Testing Frontend Setup..." -ForegroundColor Cyan
Write-Host ""

# Check if in correct directory
if (-not (Test-Path "frontend")) {
    Write-Host "❌ Error: frontend folder not found!" -ForegroundColor Red
    Write-Host "Please run from project root" -ForegroundColor Yellow
    exit 1
}

Set-Location frontend

# Check dependencies
if (-not (Test-Path "node_modules")) {
    Write-Host "⚠️  node_modules not found. Installing..." -ForegroundColor Yellow
    npm install
}

# Check key files
Write-Host "Checking files..." -ForegroundColor Cyan
$files = @(
    "public/index.html",
    "src/main.jsx",
    "src/App.jsx",
    "vite.config.js"
)

$allExist = $true
foreach ($file in $files) {
    if (Test-Path $file) {
        Write-Host "  ✅ $file" -ForegroundColor Green
    } else {
        Write-Host "  ❌ $file MISSING!" -ForegroundColor Red
        $allExist = $false
    }
}

if (-not $allExist) {
    Write-Host ""
    Write-Host "❌ Some files are missing!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "✅ All files present!" -ForegroundColor Green
Write-Host ""
Write-Host "Starting frontend server..." -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop" -ForegroundColor Yellow
Write-Host ""

npm run dev
