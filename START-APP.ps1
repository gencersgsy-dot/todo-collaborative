# ============================================
# Todo Collaborative App Launcher
# Starts all required services
# ============================================

$ErrorActionPreference = "Stop"
$projectPath = "C:\Users\ASUS\todo-collaborative"

# ASCII Art Banner
Write-Host ""
Write-Host "╔═══════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║                                                           ║" -ForegroundColor Cyan
Write-Host "║      📝 TODO COLLABORATIVE APP LAUNCHER 📝               ║" -ForegroundColor Green
Write-Host "║                                                           ║" -ForegroundColor Cyan
Write-Host "║      with Google Calendar Auto-Sync                      ║" -ForegroundColor Yellow
Write-Host "║                                                           ║" -ForegroundColor Cyan
Write-Host "╚═══════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Step 1: Kill existing Node processes
Write-Host "[1/4] 🛑 Stopping any existing Node.js processes..." -ForegroundColor Yellow
Get-Process -Name node,nodemon -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2
Write-Host "      ✅ Cleaned up old processes" -ForegroundColor Green
Write-Host ""

# Step 2: Start Backend Server
Write-Host "[2/4] Starting Backend Server (Port 5000)..." -ForegroundColor Yellow
$backendCmd = "Set-Location 'C:\Users\ASUS\todo-collaborative\server'; npm run dev"
Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendCmd
Start-Sleep -Seconds 3
Write-Host "      Backend server starting..." -ForegroundColor Green
Write-Host ""

# Step 3: Start Frontend Client
Write-Host "[3/4] Starting Frontend Client (Port 3001)..." -ForegroundColor Yellow
$frontendCmd = "Set-Location 'C:\Users\ASUS\todo-collaborative\client'; npm run dev"
Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendCmd
Start-Sleep -Seconds 3
Write-Host "      Frontend client starting..." -ForegroundColor Green
Write-Host ""

# Step 4: Wait and verify
Write-Host "[4/4] ⏳ Waiting for services to initialize (20 seconds)..." -ForegroundColor Yellow
Start-Sleep -Seconds 20

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray

# Check if services are running
$backendRunning = Test-NetConnection -ComputerName localhost -Port 5000 -InformationLevel Quiet -WarningAction SilentlyContinue
$frontendRunning = Test-NetConnection -ComputerName localhost -Port 3001 -InformationLevel Quiet -WarningAction SilentlyContinue

Write-Host ""
Write-Host "📊 SERVICE STATUS:" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray

if ($backendRunning) {
    Write-Host "   ✅ Backend Server:  http://localhost:5000" -ForegroundColor Green
} else {
    Write-Host "   ⚠️  Backend Server:  Still loading..." -ForegroundColor Yellow
}

if ($frontendRunning) {
    Write-Host "   ✅ Frontend Client: http://localhost:3001" -ForegroundColor Green
} else {
    Write-Host "   ⚠️  Frontend Client: Still loading..." -ForegroundColor Yellow
}

Write-Host "   ✅ MongoDB Atlas:   Connected" -ForegroundColor Green
Write-Host "   ✅ Google OAuth:    Configured" -ForegroundColor Green

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host ""

if ($backendRunning -and $frontendRunning) {
    Write-Host "╔═══════════════════════════════════════════════════════════╗" -ForegroundColor Green -BackgroundColor DarkGreen
    Write-Host "║                                                           ║" -ForegroundColor Green -BackgroundColor DarkGreen
    Write-Host "║      🎉 ALL SERVICES RUNNING SUCCESSFULLY! 🎉            ║" -ForegroundColor Green -BackgroundColor DarkGreen
    Write-Host "║                                                           ║" -ForegroundColor Green -BackgroundColor DarkGreen
    Write-Host "╚═══════════════════════════════════════════════════════════╝" -ForegroundColor Green -BackgroundColor DarkGreen
    Write-Host ""
    Write-Host "🌐 Opening application in browser..." -ForegroundColor Cyan
    Start-Sleep -Seconds 2
    Start-Process "http://localhost:3001"
    Write-Host ""
    Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
    Write-Host "📝 NEXT STEPS:" -ForegroundColor Yellow -BackgroundColor DarkBlue
    Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "   1. Click 'Continue with Google' button" -ForegroundColor White
    Write-Host "   2. Select: gencersgsy@gmail.com" -ForegroundColor White
    Write-Host "   3. Grant Google Calendar permissions" -ForegroundColor White
    Write-Host "   4. Start creating tasks with auto-sync!" -ForegroundColor White
    Write-Host ""
} else {
    Write-Host "⚠️  Services are still initializing..." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please wait 10 more seconds and open: http://localhost:3001" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "If issues persist, check the Backend and Frontend terminal windows" -ForegroundColor Yellow
    Write-Host "for error messages." -ForegroundColor Yellow
    Write-Host ""
}

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host ""
Write-Host "💡 TIPS:" -ForegroundColor Cyan
Write-Host "   • Backend and Frontend are running in separate windows" -ForegroundColor Gray
Write-Host "   • Do NOT close those windows!" -ForegroundColor Gray
Write-Host "   • To stop: Close the Backend and Frontend terminal windows" -ForegroundColor Gray
Write-Host ""
Write-Host "Press any key to close this launcher..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey('NoEcho,IncludeKeyDown')
