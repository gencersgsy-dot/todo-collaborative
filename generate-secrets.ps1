# Script untuk generate random secrets untuk production

Write-Host ""
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host "  RANDOM SECRET GENERATOR                                      " -ForegroundColor White -BackgroundColor DarkCyan
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host ""

# Generate JWT Secret (32 characters)
$jwtSecret = -join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | ForEach-Object {[char]$_})

# Generate Session Secret (32 characters)
$sessionSecret = -join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | ForEach-Object {[char]$_})

Write-Host "Copy secrets ini ke Render Environment Variables:" -ForegroundColor Yellow
Write-Host ""

Write-Host "JWT_SECRET:" -ForegroundColor Green
Write-Host $jwtSecret -ForegroundColor White
Write-Host ""

Write-Host "SESSION_SECRET:" -ForegroundColor Green
Write-Host $sessionSecret -ForegroundColor White
Write-Host ""

Write-Host "================================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "WARNING: JANGAN SHARE secrets ini ke siapapun!" -ForegroundColor Red
Write-Host "WARNING: Simpan di tempat aman!" -ForegroundColor Red
Write-Host ""

# Simpan ke file (optional)
$secretsFile = "secrets.txt"
$content = @"
# SECRETS FOR PRODUCTION - KEEP SAFE!
# Generated: $(Get-Date)

JWT_SECRET=$jwtSecret
SESSION_SECRET=$sessionSecret

# JANGAN COMMIT FILE INI KE GITHUB!
"@

$content | Out-File -FilePath $secretsFile -Encoding UTF8

Write-Host "Secrets juga disimpan di: $secretsFile" -ForegroundColor Green
Write-Host "(File ini sudah ada di .gitignore, aman dari commit)" -ForegroundColor Gray
Write-Host ""
