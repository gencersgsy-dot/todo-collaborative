# Script untuk update MongoDB connection string
param(
    [Parameter(Mandatory=$true)]
    [string]$ConnectionString
)

Write-Host "`n🔧 Updating MongoDB Connection String..." -ForegroundColor Cyan

# Validate connection string format
if ($ConnectionString -notmatch '^mongodb(\+srv)?://') {
    Write-Host "❌ Invalid connection string format!" -ForegroundColor Red
    Write-Host "   Connection string harus dimulai dengan: mongodb:// atau mongodb+srv://" -ForegroundColor Yellow
    exit 1
}

# Update server/.env
$serverEnvPath = Join-Path $PSScriptRoot "server\.env"

if (Test-Path $serverEnvPath) {
    $content = Get-Content $serverEnvPath -Raw
    
    # Replace MongoDB URI
    $content = $content -replace 'MONGODB_URI=.*', "MONGODB_URI=$ConnectionString"
    
    # Save updated content
    Set-Content -Path $serverEnvPath -Value $content -NoNewline
    
    Write-Host "✅ MongoDB connection string updated!" -ForegroundColor Green
    Write-Host ""
    Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
    Write-Host "🎯 NEXT STEPS:" -ForegroundColor Yellow
    Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
    Write-Host ""
    Write-Host "1. Restart Backend server (tutup terminal backend yang error)" -ForegroundColor Cyan
    Write-Host "2. Jalankan: " -NoNewline
    Write-Host "cd server; npm run dev" -ForegroundColor Green
    Write-Host "3. Backend akan connect ke MongoDB Atlas" -ForegroundColor Cyan
    Write-Host "4. Refresh browser dan login!" -ForegroundColor Cyan
    Write-Host ""
    
} else {
    Write-Host "❌ File .env tidak ditemukan di server folder!" -ForegroundColor Red
    exit 1
}
