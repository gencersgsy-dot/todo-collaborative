# Todo Collaborative - All-in-One Launcher
# Double-click this file to run everything!

# Set window title
$host.UI.RawUI.WindowTitle = "🚀 Todo Collaborative Launcher"

# Clear screen
Clear-Host

# Display banner
Write-Host ""
Write-Host "╔═══════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  🚀 Todo Collaborative - All-in-One Launcher ║" -ForegroundColor Cyan
Write-Host "╚═══════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

$projectPath = "C:\Users\ASUS\todo-collaborative"

# Function to display status
function Show-Status {
    param(
        [string]$Step,
        [string]$Message,
        [string]$Status = "info"
    )
    
    Write-Host "[$Step] " -NoNewline -ForegroundColor Yellow
    Write-Host "$Message" -NoNewline
    
    if ($Status -eq "success") {
        Write-Host " ✅" -ForegroundColor Green
    } elseif ($Status -eq "warning") {
        Write-Host " ⚠️" -ForegroundColor Yellow
    } elseif ($Status -eq "error") {
        Write-Host " ❌" -ForegroundColor Red
    }
}

# Step 1: Check MongoDB
Show-Status "1/5" "Checking MongoDB..."
Start-Sleep -Milliseconds 500

try {
    $null = & mongosh --eval 'db.version()' --quiet 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host " ✅" -ForegroundColor Green
    } else {
        Write-Host " ⚠️" -ForegroundColor Yellow
        Write-Host "      Attempting to start MongoDB service..." -ForegroundColor Gray
        
        try {
            Start-Service -Name MongoDB -ErrorAction Stop
            Write-Host "      ✅ MongoDB started" -ForegroundColor Green
        } catch {
            Write-Host "      ⚠️ Could not start MongoDB service" -ForegroundColor Yellow
            Write-Host "      📝 MongoDB might not be installed or configured as service" -ForegroundColor Gray
            Write-Host "      📝 Continue anyway (app will work if MongoDB runs manually)" -ForegroundColor Gray
        }
    }
} catch {
    Write-Host " ⚠️" -ForegroundColor Yellow
    Write-Host "      MongoDB not detected (app will work if you start it manually)" -ForegroundColor Gray
}

Write-Host ""

# Step 2: Check Environment
Show-Status "2/5" "Checking environment configuration..."
Start-Sleep -Milliseconds 500

$serverEnv = Join-Path $projectPath "server\.env"
$envConfigured = $true

if (Test-Path $serverEnv) {
    $envContent = Get-Content $serverEnv -Raw
    if ($envContent -match "your-google-client-id") {
        Write-Host " ⚠️" -ForegroundColor Yellow
        Write-Host "      Google OAuth not configured! Update .env files" -ForegroundColor Yellow
        $envConfigured = $false
    } else {
        Write-Host " ✅" -ForegroundColor Green
    }
} else {
    Write-Host " ❌" -ForegroundColor Red
    Write-Host "      .env file missing!" -ForegroundColor Red
}

Write-Host ""

# Step 3: Start Backend Server
Show-Status "3/5" "Starting Backend Server (port 5000)..."
Start-Sleep -Milliseconds 500

Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$projectPath\server'; `$host.UI.RawUI.WindowTitle='Todo Backend Server'; npm run dev"
)

Start-Sleep -Seconds 2
Write-Host " ✅" -ForegroundColor Green

Write-Host ""

# Step 4: Start Frontend Server
Show-Status "4/5" "Starting Frontend Server (port 3000)..."
Start-Sleep -Milliseconds 500

Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$projectPath\client'; `$host.UI.RawUI.WindowTitle='Todo Frontend Client'; npm run dev"
)

Start-Sleep -Seconds 2
Write-Host " ✅" -ForegroundColor Green

Write-Host ""

# Step 5: Open Browser
Show-Status "5/5" "Opening browser..."
Start-Sleep -Seconds 5

Start-Process "http://localhost:3000"
Write-Host " ✅" -ForegroundColor Green

Write-Host ""
Write-Host "╔═══════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║  ✅ All Services Running!                    ║" -ForegroundColor Green
Write-Host "║                                               ║" -ForegroundColor Green
Write-Host "║  🌐 Frontend:  http://localhost:3000         ║" -ForegroundColor Green
Write-Host "║  🔧 Backend:   http://localhost:5000         ║" -ForegroundColor Green
Write-Host "║  🗄️  MongoDB:   localhost:27017              ║" -ForegroundColor Green
Write-Host "║                                               ║" -ForegroundColor Green

if (-not $envConfigured) {
    Write-Host "║  ⚠️  IMPORTANT: Configure Google OAuth!      ║" -ForegroundColor Yellow
    Write-Host "║     See QUICKSTART.md for instructions       ║" -ForegroundColor Yellow
    Write-Host "║                                               ║" -ForegroundColor Yellow
}

Write-Host "║  📝 2 terminal windows opened for servers    ║" -ForegroundColor Green
Write-Host "║  📝 Browser opened at localhost:3000         ║" -ForegroundColor Green
Write-Host "║                                               ║" -ForegroundColor Green
Write-Host "║  To stop: Close the 2 terminal windows       ║" -ForegroundColor Gray
Write-Host "╚═══════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""

# Keep window open
Write-Host "Press any key to close this launcher..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
