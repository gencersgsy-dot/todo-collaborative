@echo off
title Todo Collaborative - Launcher
color 0B

echo.
echo ╔═══════════════════════════════════════════════╗
echo ║  🚀 Todo Collaborative - All-in-One Launcher ║
echo ╚═══════════════════════════════════════════════╝
echo.

REM Check if MongoDB is running
echo [1/4] Checking MongoDB...
mongosh --eval "db.version()" --quiet >nul 2>&1
if %errorlevel% neq 0 (
    echo   ⚠️  MongoDB not running, attempting to start...
    net start MongoDB >nul 2>&1
    if %errorlevel% neq 0 (
        echo   ⚠️  Could not start MongoDB service
        echo   📝 Please start MongoDB manually: mongod
        timeout /t 3 >nul
    ) else (
        echo   ✅ MongoDB started
    )
) else (
    echo   ✅ MongoDB is running
)

echo.
echo [2/4] Starting Backend Server (Port 5000)...
start "Todo Backend Server" cmd /k "cd /d C:\Users\ASUS\todo-collaborative\server && npm run dev"
timeout /t 2 >nul
echo   ✅ Backend server started

echo.
echo [3/4] Starting Frontend Server (Port 3000)...
start "Todo Frontend Client" cmd /k "cd /d C:\Users\ASUS\todo-collaborative\client && npm run dev"
timeout /t 2 >nul
echo   ✅ Frontend server started

echo.
echo [4/4] Opening browser...
timeout /t 5 >nul
start http://localhost:3000
echo   ✅ Browser opened

echo.
echo ╔═══════════════════════════════════════════════╗
echo ║  ✅ All Services Running!                    ║
echo ║                                               ║
echo ║  Backend:  http://localhost:5000             ║
echo ║  Frontend: http://localhost:3000             ║
echo ║  MongoDB:  localhost:27017                   ║
echo ║                                               ║
echo ║  📝 App opened in browser                    ║
echo ║  📝 2 terminal windows for servers           ║
echo ║                                               ║
echo ║  Press any key to close this launcher...     ║
echo ╚═══════════════════════════════════════════════╝
echo.

pause >nul
