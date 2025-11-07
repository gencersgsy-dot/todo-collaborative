# 🚀 Todo Collaborative - Quick Launch Guide

## ✅ 3 CARA UNTUK MENJALANKAN APLIKASI

### 🎯 CARA 1: Desktop Shortcut (PALING MUDAH!)

**Double-click shortcut di desktop:**
```
Run Todo App.lnk
```

Aplikasi akan otomatis:
1. ✅ Check & start MongoDB
2. ✅ Start Backend Server (port 5000)
3. ✅ Start Frontend Client (port 3000)
4. ✅ Open browser ke http://localhost:3000

---

### 🎯 CARA 2: Double-Click File Batch

**Di Windows Explorer, double-click:**
```
C:\Users\ASUS\todo-collaborative\RUN-APP.bat
```

Atau

```
C:\Users\ASUS\todo-collaborative\RUN-APP.ps1
```

---

### 🎯 CARA 3: Command Line

**PowerShell:**
```powershell
cd C:\Users\ASUS\todo-collaborative
.\RUN-APP.ps1
```

**Command Prompt:**
```cmd
cd C:\Users\ASUS\todo-collaborative
RUN-APP.bat
```

---

## 📝 Apa yang Terjadi Ketika Dijalankan?

1. **Launcher window** akan muncul (bisa di-close setelah servers start)
2. **2 Terminal windows** akan terbuka:
   - Window 1: Backend Server (npm run dev)
   - Window 2: Frontend Client (npm run dev)
3. **Browser** otomatis membuka http://localhost:3000
4. **Ready!** Login dengan Google dan gunakan app

---

## ⚠️ PENTING: Sebelum Pertama Kali Run

### Pastikan sudah setup Google OAuth:

1. **Buka:** https://console.cloud.google.com/
2. **Create project:** Todo Collaborative
3. **Enable APIs:** Google Calendar API
4. **Create OAuth credentials**
5. **Update file:** `server\.env` dengan Client ID & Secret
6. **Update file:** `client\.env` dengan Client ID

**Lihat:** `QUICKSTART.md` untuk panduan lengkap

---

## 🛑 Cara Menghentikan Aplikasi

**Close 2 terminal windows** yang terbuka:
- Window: "Todo Backend Server"
- Window: "Todo Frontend Client"

Atau tekan `Ctrl+C` di masing-masing window

---

## 🔧 Troubleshooting

### "MongoDB not running"
```powershell
# Start MongoDB manually
mongod
# Atau
net start MongoDB
```

### "Port already in use"
```powershell
# Kill process on port 5000
Stop-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess -Force

# Kill process on port 3000
Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess -Force
```

### "OAuth error saat login"
- Pastikan Google OAuth credentials sudah diupdate di `.env` files
- Check redirect URI: `http://localhost:5000/auth/google/callback`

---

## ✅ Quick Checklist

Sebelum run pertama kali:
- [ ] MongoDB installed & running
- [ ] Google OAuth credentials configured
- [ ] `.env` files updated with real credentials
- [ ] Dependencies installed (npm install)

Setelah itu tinggal:
- [ ] **Double-click shortcut di desktop** 🚀
- [ ] **Login dengan Gmail**
- [ ] **Create task → Check Google Calendar!** ✅

---

## 🎉 Selamat Menggunakan!

**Aplikasi Todo Collaborative siap digunakan untuk Tugas Akhir!**

Semua fitur berfungsi:
- ✅ Google OAuth login
- ✅ Auto-sync ke Google Calendar
- ✅ Real-time collaboration
- ✅ Browser notifications
- ✅ Reminder system

**Happy coding!** 🚀
