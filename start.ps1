# 🚀 Setup Helper Script untuk Todo Collaborative

Write-Host "╔═══════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  📋 Todo Collaborative - Setup Helper        ║" -ForegroundColor Cyan
Write-Host "╚═══════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Check MongoDB
Write-Host "🔍 Checking MongoDB..." -ForegroundColor Yellow
try {
    $mongoTest = mongosh --eval "db.version()" --quiet 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ MongoDB is running" -ForegroundColor Green
    } else {
        Write-Host "❌ MongoDB is not running!" -ForegroundColor Red
        Write-Host "   Start MongoDB service first" -ForegroundColor Yellow
        exit 1
    }
} catch {
    Write-Host "❌ MongoDB not found! Install MongoDB first" -ForegroundColor Red
    exit 1
}

# Check .env files
Write-Host ""
Write-Host "🔍 Checking environment files..." -ForegroundColor Yellow

$serverEnv = "C:\Users\ASUS\todo-collaborative\server\.env"
$clientEnv = "C:\Users\ASUS\todo-collaborative\client\.env"

if (Test-Path $serverEnv) {
    Write-Host "✅ Server .env found" -ForegroundColor Green
    
    # Check if Google credentials are set
    $envContent = Get-Content $serverEnv -Raw
    if ($envContent -match "GOOGLE_CLIENT_ID=your-google-client-id") {
        Write-Host "⚠️  WARNING: Update GOOGLE_CLIENT_ID in server/.env!" -ForegroundColor Red
    }
    if ($envContent -match "GOOGLE_CLIENT_SECRET=your-google-client-secret") {
        Write-Host "⚠️  WARNING: Update GOOGLE_CLIENT_SECRET in server/.env!" -ForegroundColor Red
    }
} else {
    Write-Host "❌ Server .env not found!" -ForegroundColor Red
    exit 1
}

if (Test-Path $clientEnv) {
    Write-Host "✅ Client .env found" -ForegroundColor Green
} else {
    Write-Host "❌ Client .env not found!" -ForegroundColor Red
    exit 1
}

# Ask user to confirm setup
Write-Host ""
Write-Host "📝 Next Steps:" -ForegroundColor Cyan
Write-Host "   1. Setup Google Cloud Console (see README.md)" -ForegroundColor White
Write-Host "   2. Update GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in server/.env" -ForegroundColor White
Write-Host "   3. Update VITE_GOOGLE_CLIENT_ID in client/.env" -ForegroundColor White
Write-Host ""

$confirm = Read-Host "Have you completed Google OAuth setup? (y/n)"
if ($confirm -ne "y") {
    Write-Host ""
    Write-Host "⚠️  Complete Google OAuth setup first!" -ForegroundColor Yellow
    Write-Host "   Follow instructions in README.md section '2️⃣ Setup Google Cloud Console'" -ForegroundColor White
    exit 0
}

Write-Host ""
Write-Host "🚀 Starting servers..." -ForegroundColor Green
Write-Host ""

# Start backend server
Write-Host "Starting backend server (port 5000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd C:\Users\ASUS\todo-collaborative\server; npm run dev"

Start-Sleep -Seconds 3

# Start frontend server
Write-Host "Starting frontend server (port 3000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd C:\Users\ASUS\todo-collaborative\client; npm run dev"

Write-Host ""
Write-Host "╔═══════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║  ✅ Servers Starting!                        ║" -ForegroundColor Green
Write-Host "║                                               ║" -ForegroundColor Green
Write-Host "║  Backend:  http://localhost:5000             ║" -ForegroundColor Green
Write-Host "║  Frontend: http://localhost:3000             ║" -ForegroundColor Green
Write-Host "║                                               ║" -ForegroundColor Green
Write-Host "║  📝 Open http://localhost:3000 in browser    ║" -ForegroundColor Green
Write-Host "╚═══════════════════════════════════════════════╝" -ForegroundColor Green
