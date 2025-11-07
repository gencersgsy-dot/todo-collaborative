Write-Host "Checking prerequisites..." -ForegroundColor Cyan
Write-Host ""

$allGood = $true

# Check Node.js
Write-Host "Node.js:" -NoNewline
try {
    $nodeVersion = node --version
    Write-Host " OK ($nodeVersion)" -ForegroundColor Green
} catch {
    Write-Host " NOT FOUND" -ForegroundColor Red
    $allGood = $false
}

# Check npm
Write-Host "npm:" -NoNewline
try {
    $npmVersion = npm --version
    Write-Host " OK (v$npmVersion)" -ForegroundColor Green
} catch {
    Write-Host " NOT FOUND" -ForegroundColor Red
    $allGood = $false
}

# Check MongoDB
Write-Host "MongoDB:" -NoNewline
try {
    $null = & mongosh --version --quiet 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host " Installed" -ForegroundColor Green
        
        Write-Host "  Connection:" -NoNewline
        $null = & mongosh --eval 'db.version()' --quiet 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host " Running" -ForegroundColor Green
        } else {
            Write-Host " Not running (start with: net start MongoDB)" -ForegroundColor Yellow
        }
    }
} catch {
    Write-Host " NOT FOUND" -ForegroundColor Red
    $allGood = $false
}

# Check dependencies
Write-Host ""
Write-Host "Server dependencies:" -NoNewline
if (Test-Path "C:\Users\ASUS\todo-collaborative\server\node_modules") {
    Write-Host " Installed" -ForegroundColor Green
} else {
    Write-Host " Not installed" -ForegroundColor Yellow
}

Write-Host "Client dependencies:" -NoNewline
if (Test-Path "C:\Users\ASUS\todo-collaborative\client\node_modules") {
    Write-Host " Installed" -ForegroundColor Green
} else {
    Write-Host " Not installed" -ForegroundColor Yellow
}

# Check env
Write-Host ""
Write-Host "Environment files:" -NoNewline
if ((Test-Path "C:\Users\ASUS\todo-collaborative\server\.env") -and (Test-Path "C:\Users\ASUS\todo-collaborative\client\.env")) {
    Write-Host " Found" -ForegroundColor Green
    
    $envContent = Get-Content "C:\Users\ASUS\todo-collaborative\server\.env" -Raw
    if ($envContent -match "your-google-client-id") {
        Write-Host "  Google OAuth:" -NoNewline
        Write-Host " NOT CONFIGURED (update .env files)" -ForegroundColor Yellow
    } else {
        Write-Host "  Google OAuth:" -NoNewline
        Write-Host " Configured" -ForegroundColor Green
    }
} else {
    Write-Host " Missing" -ForegroundColor Red
}

Write-Host ""
if ($allGood) {
    Write-Host "Ready to start! Run: .\start.ps1" -ForegroundColor Green
} else {
    Write-Host "Some prerequisites missing. Install them first." -ForegroundColor Yellow
}
Write-Host ""
