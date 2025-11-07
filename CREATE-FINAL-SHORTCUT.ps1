# ============================================
# CREATE DESKTOP SHORTCUT - FINAL VERSION
# ============================================

$WshShell = New-Object -ComObject WScript.Shell
$DesktopPath = [Environment]::GetFolderPath("Desktop")
$ShortcutPath = "$DesktopPath\TODO COLLABORATIVE APP.lnk"

Write-Host ""
Write-Host "Creating desktop shortcut..." -ForegroundColor Cyan

$Shortcut = $WshShell.CreateShortcut($ShortcutPath)
$Shortcut.TargetPath = "powershell.exe"
$Shortcut.Arguments = "-ExecutionPolicy Bypass -NoProfile -File `"C:\Users\ASUS\todo-collaborative\FINAL-START.ps1`""
$Shortcut.WorkingDirectory = "C:\Users\ASUS\todo-collaborative"
$Shortcut.Description = "Todo Collaborative App - One-Click Launcher"
$Shortcut.IconLocation = "shell32.dll,14"
$Shortcut.WindowStyle = 1
$Shortcut.Save()

Write-Host ""
Write-Host "================================================" -ForegroundColor Green
Write-Host "  SHORTCUT BERHASIL DIBUAT!                   " -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host ""
Write-Host "  Location: $DesktopPath" -ForegroundColor White
Write-Host "  Name: TODO COLLABORATIVE APP.lnk" -ForegroundColor White
Write-Host ""
Write-Host "  CARA PAKAI:" -ForegroundColor Yellow
Write-Host "  1. Double-click shortcut di Desktop" -ForegroundColor White
Write-Host "  2. Tunggu 30-40 detik (server starting)" -ForegroundColor White
Write-Host "  3. Browser akan terbuka otomatis" -ForegroundColor White
Write-Host "  4. Login dengan Google!" -ForegroundColor White
Write-Host ""

[System.Runtime.Interopservices.Marshal]::ReleaseComObject($WshShell) | Out-Null
