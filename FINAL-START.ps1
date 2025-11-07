# ============================================
# TODO COLLABORATIVE APP - FINAL LAUNCHER
# ============================================

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  TODO COLLABORATIVE APP - STARTING...        " -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# 1. CEK & MATIKAN PROSES LAMA
Write-Host "[1/6] Membersihkan proses lama..." -ForegroundColor Yellow
Get-Process -Name node,nodemon -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 3
Write-Host "      Proses lama dibersihkan" -ForegroundColor Green

# 2. VALIDASI FILE .ENV
Write-Host ""
Write-Host "[2/6] Validasi konfigurasi..." -ForegroundColor Yellow

$serverEnvPath = "C:\Users\ASUS\todo-collaborative\server\.env"
$clientEnvPath = "C:\Users\ASUS\todo-collaborative\client\.env"

if (!(Test-Path $serverEnvPath)) {
    Write-Host "      ERROR: Backend .env tidak ditemukan!" -ForegroundColor Red
    exit 1
}

if (!(Test-Path $clientEnvPath)) {
    Write-Host "      ERROR: Frontend .env tidak ditemukan!" -ForegroundColor Red
    exit 1
}

# Cek CLIENT_URL di backend
$clientUrlLine = Select-String -Path $serverEnvPath -Pattern "CLIENT_URL" | Select-Object -First 1
if ($clientUrlLine -match "3001") {
    Write-Host "      Backend CLIENT_URL: http://localhost:3001" -ForegroundColor Green
} else {
    Write-Host "      WARNING: CLIENT_URL mungkin salah!" -ForegroundColor Yellow
}

Write-Host "      Konfigurasi valid" -ForegroundColor Green

# 3. START BACKEND
Write-Host ""
Write-Host "[3/6] Starting Backend Server..." -ForegroundColor Yellow

$backendPath = "C:\Users\ASUS\todo-collaborative\server"

Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$backendPath'; Write-Host '=== BACKEND SERVER (PORT 5000) ===' -ForegroundColor Green; npm run dev"
)

Write-Host "      Backend starting..." -ForegroundColor Green
Start-Sleep -Seconds 5

# 4. START FRONTEND
Write-Host ""
Write-Host "[4/6] Starting Frontend Client..." -ForegroundColor Yellow

$frontendPath = "C:\Users\ASUS\todo-collaborative\client"

Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$frontendPath'; Write-Host '=== FRONTEND CLIENT (PORT 3001) ===' -ForegroundColor Cyan; npm run dev"
)

Write-Host "      Frontend starting..." -ForegroundColor Green

# 5. TUNGGU SERVER READY
Write-Host ""
Write-Host "[5/6] Menunggu server ready..." -ForegroundColor Yellow
Write-Host "      (Ini bisa memakan waktu 30-40 detik)" -ForegroundColor Gray

$maxWait = 60
$waited = 0
$backendReady = $false
$frontendReady = $false

while ($waited -lt $maxWait) {
    Start-Sleep -Seconds 5
    $waited += 5
    
    Write-Host "      Checking... ($waited detik)" -ForegroundColor Gray
    
    # Cek backend
    try {
        $backendTest = Test-NetConnection -ComputerName localhost -Port 5000 -InformationLevel Quiet -WarningAction SilentlyContinue -ErrorAction SilentlyContinue
        if ($backendTest) {
            if (!$backendReady) {
                Write-Host "      Backend READY!" -ForegroundColor Green
                $backendReady = $true
            }
        }
    } catch {}
    
    # Cek frontend
    try {
        $frontendTest = Test-NetConnection -ComputerName localhost -Port 3001 -InformationLevel Quiet -WarningAction SilentlyContinue -ErrorAction SilentlyContinue
        if ($frontendTest) {
            if (!$frontendReady) {
                Write-Host "      Frontend READY!" -ForegroundColor Green
                $frontendReady = $true
            }
        }
    } catch {}
    
    # Jika keduanya ready, keluar dari loop
    if ($backendReady -and $frontendReady) {
        break
    }
}

# 6. CEK STATUS AKHIR & BUKA BROWSER
Write-Host ""
Write-Host "[6/6] Final check..." -ForegroundColor Yellow

$finalBackend = Test-NetConnection -ComputerName localhost -Port 5000 -InformationLevel Quiet -WarningAction SilentlyContinue -ErrorAction SilentlyContinue
$finalFrontend = Test-NetConnection -ComputerName localhost -Port 3001 -InformationLevel Quiet -WarningAction SilentlyContinue -ErrorAction SilentlyContinue

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  STATUS APLIKASI                              " -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

if ($finalBackend) {
    Write-Host "  Backend (5000):  RUNNING" -ForegroundColor Green
} else {
    Write-Host "  Backend (5000):  NOT RUNNING" -ForegroundColor Red
}

if ($finalFrontend) {
    Write-Host "  Frontend (3001): RUNNING" -ForegroundColor Green
} else {
    Write-Host "  Frontend (3001): NOT RUNNING" -ForegroundColor Red
}

Write-Host ""

if ($finalBackend -and $finalFrontend) {
    Write-Host "================================================" -ForegroundColor Green
    Write-Host "        SUKSES! APLIKASI SIAP DIGUNAKAN!      " -ForegroundColor Green -BackgroundColor DarkGreen
    Write-Host "================================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "  LANGKAH SELANJUTNYA:" -ForegroundColor Yellow
    Write-Host "  1. Browser akan terbuka ke halaman LOGIN" -ForegroundColor White
    Write-Host "  2. Klik 'Continue with Google'" -ForegroundColor White
    Write-Host "  3. Login dengan: gencersgsy@gmail.com" -ForegroundColor White
    Write-Host "  4. Izinkan akses Google Calendar" -ForegroundColor White
    Write-Host "  5. Anda akan masuk ke Dashboard!" -ForegroundColor White
    Write-Host ""
    Write-Host "  Membuka browser dalam 5 detik..." -ForegroundColor Cyan
    Write-Host ""
    
    Start-Sleep -Seconds 5
    
    # Buka halaman LOGIN (bukan root atau callback)
    Start-Process "http://localhost:3001/login"
    
    Write-Host "  Browser dibuka! Silakan login." -ForegroundColor Green
    Write-Host ""
    Write-Host "  CATATAN: Jika halaman masih loading, tunggu 10 detik" -ForegroundColor Yellow
    Write-Host "           lalu refresh (tekan F5)" -ForegroundColor Yellow
    Write-Host ""
    
} else {
    Write-Host "================================================" -ForegroundColor Red
    Write-Host "        ERROR: Tidak semua service running    " -ForegroundColor Red
    Write-Host "================================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "  TROUBLESHOOTING:" -ForegroundColor Yellow
    Write-Host ""
    if (!$finalBackend) {
        Write-Host "  Backend tidak jalan:" -ForegroundColor Red
        Write-Host "  - Cek terminal Backend untuk error messages" -ForegroundColor White
        Write-Host "  - Pastikan MongoDB Atlas credentials benar" -ForegroundColor White
        Write-Host "  - Cek file server/.env" -ForegroundColor White
    }
    if (!$finalFrontend) {
        Write-Host "  Frontend tidak jalan:" -ForegroundColor Red
        Write-Host "  - Cek terminal Frontend untuk error messages" -ForegroundColor White
        Write-Host "  - Jalankan: cd client && npm install" -ForegroundColor White
        Write-Host "  - Cek file client/.env" -ForegroundColor White
    }
    Write-Host ""
}

Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
