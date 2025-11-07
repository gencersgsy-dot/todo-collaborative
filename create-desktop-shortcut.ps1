# Create Desktop Shortcut for Todo App
$desktopPath = [Environment]::GetFolderPath("Desktop")
$shortcutPath = Join-Path $desktopPath "🚀 Todo Collaborative App.lnk"
$targetPath = "C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe"
$arguments = "-ExecutionPolicy Bypass -File `"C:\Users\ASUS\todo-collaborative\START-APP.ps1`""
$iconLocation = "C:\Windows\System32\shell32.dll,44"

$WScriptShell = New-Object -ComObject WScript.Shell
$shortcut = $WScriptShell.CreateShortcut($shortcutPath)
$shortcut.TargetPath = $targetPath
$shortcut.Arguments = $arguments
$shortcut.WorkingDirectory = "C:\Users\ASUS\todo-collaborative"
$shortcut.Description = "Launch Todo Collaborative App with Google Calendar Sync"
$shortcut.IconLocation = $iconLocation
$shortcut.Save()

Write-Host ""
Write-Host "╔═══════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║  ✅ SHORTCUT CREATED SUCCESSFULLY!           ║" -ForegroundColor Green
Write-Host "╚═══════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""
Write-Host "📍 Location: $shortcutPath" -ForegroundColor Cyan
Write-Host ""
Write-Host "🎯 Usage:" -ForegroundColor Yellow
Write-Host "   Double-click the shortcut on your desktop to start the app!" -ForegroundColor White
Write-Host ""
