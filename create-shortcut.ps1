# Create Desktop Shortcut for Todo Collaborative App

$WshShell = New-Object -ComObject WScript.Shell
$Desktop = [System.Environment]::GetFolderPath('Desktop')
$ShortcutPath = Join-Path $Desktop "🚀 Run Todo App.lnk"

$Shortcut = $WshShell.CreateShortcut($ShortcutPath)
$Shortcut.TargetPath = "powershell.exe"
$Shortcut.Arguments = "-ExecutionPolicy Bypass -File `"C:\Users\ASUS\todo-collaborative\RUN-APP.ps1`""
$Shortcut.WorkingDirectory = "C:\Users\ASUS\todo-collaborative"
$Shortcut.Description = "Todo Collaborative - One-Click Launcher"
$Shortcut.IconLocation = "shell32.dll,137"  # Rocket icon
$Shortcut.Save()

Write-Host "✅ Desktop shortcut created!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Shortcut location: $ShortcutPath" -ForegroundColor Cyan
Write-Host ""
Write-Host "🚀 Double-click the shortcut on your desktop to launch the app!" -ForegroundColor Yellow
Write-Host ""

# Also create shortcut in project folder
$ProjectShortcut = "C:\Users\ASUS\todo-collaborative\🚀 RUN APP HERE.lnk"
$Shortcut2 = $WshShell.CreateShortcut($ProjectShortcut)
$Shortcut2.TargetPath = "powershell.exe"
$Shortcut2.Arguments = "-ExecutionPolicy Bypass -File `"C:\Users\ASUS\todo-collaborative\RUN-APP.ps1`""
$Shortcut2.WorkingDirectory = "C:\Users\ASUS\todo-collaborative"
$Shortcut2.Description = "Todo Collaborative - One-Click Launcher"
$Shortcut2.IconLocation = "shell32.dll,137"
$Shortcut2.Save()

Write-Host "✅ Project folder shortcut also created!" -ForegroundColor Green
Write-Host ""

Start-Sleep -Seconds 3
