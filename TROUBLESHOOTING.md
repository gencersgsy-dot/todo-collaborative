# 🔧 TROUBLESHOOTING GUIDE

## ❌ ERROR: "localhost refused to connect" atau "Can't reach this page"

### 🔍 PENYEBAB:

#### **1. Server Belum/Tidak Jalan**
- Backend (port 5000) atau Frontend (port 3001) mati
- Proses Node.js crash

#### **2. Ganti WiFi/Internet**
- **PALING SERING!** MongoDB Atlas blokir IP address baru
- IP berubah saat ganti jaringan WiFi

#### **3. URL Salah**
- Membuka `localhost:5000` (Backend) - tidak ada UI
- Seharusnya `localhost:3001` (Frontend)

---

## ✅ SOLUSI:

### **SOLUSI 1: Restart Aplikasi**

```powershell
# Buka PowerShell di folder project
cd C:\Users\ASUS\todo-collaborative

# Jalankan launcher
.\FINAL-START.ps1
```

Atau **double-click shortcut** di Desktop: `TODO COLLABORATIVE APP`

---

### **SOLUSI 2: Whitelist IP Baru di MongoDB Atlas**

**KAPAN:** Setelah ganti WiFi/jaringan internet

**LANGKAH:**

1. **Buka MongoDB Atlas:**
   ```
   https://cloud.mongodb.com
   ```

2. **Login** dengan akun MongoDB Anda

3. **Pilih Project:** Todo Collaborative

4. **Klik menu:** `Network Access` (sidebar kiri)

5. **Klik tombol:** `+ ADD IP ADDRESS` (hijau)

6. **Pilih SALAH SATU:**

   **OPSI A - Whitelist IP Saat Ini (Aman):**
   - Klik: `ADD CURRENT IP ADDRESS`
   - MongoDB akan detect IP WiFi Anda otomatis
   - Klik: `Confirm`
   
   **OPSI B - Izinkan Semua IP (Mudah, tapi kurang aman):**
   - Klik: `ALLOW ACCESS FROM ANYWHERE`
   - IP Address: `0.0.0.0/0`
   - Comment: `Allow all IPs`
   - Klik: `Confirm`

7. **Tunggu 1-2 menit** sampai status `ACTIVE`

8. **Restart aplikasi:**
   ```powershell
   cd C:\Users\ASUS\todo-collaborative
   .\FINAL-START.ps1
   ```

---

### **SOLUSI 3: Cek URL yang Benar**

❌ **SALAH:**
```
http://localhost:5000
http://localhost:5000/auth/google/callback
```

✅ **BENAR:**
```
http://localhost:3001
http://localhost:3001/login
http://localhost:3001/dashboard
```

**Port 5000** = Backend API (tidak ada tampilan UI)  
**Port 3001** = Frontend React (ada tampilan UI)

---

### **SOLUSI 4: Cek Status Server**

```powershell
# Cek apakah server running
Test-NetConnection localhost -Port 5000  # Backend
Test-NetConnection localhost -Port 3001  # Frontend
```

**Harusnya:**
- Backend (5000): **TcpTestSucceeded : True**
- Frontend (3001): **TcpTestSucceeded : True**

Kalau **False**, artinya server mati → Restart dengan `.\FINAL-START.ps1`

---

### **SOLUSI 5: Kill & Restart Manual**

Jika launcher tidak jalan:

```powershell
# 1. Kill semua Node processes
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force

# 2. Tunggu 3 detik
Start-Sleep -Seconds 3

# 3. Start Backend
cd C:\Users\ASUS\todo-collaborative\server
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev"

# 4. Tunggu 5 detik
Start-Sleep -Seconds 5

# 5. Start Frontend
cd C:\Users\ASUS\todo-collaborative\client
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev"

# 6. Tunggu 30 detik, lalu buka browser
Start-Sleep -Seconds 30
Start-Process "http://localhost:3001/login"
```

---

## 🚨 ERROR MESSAGES & SOLUSI:

### **Error: "MongoServerError: bad auth"**
**Penyebab:** Username/password MongoDB salah  
**Solusi:** Cek file `server/.env` → MONGO_URI harus benar

---

### **Error: "MongooseError: connect ECONNREFUSED"**
**Penyebab:** Tidak bisa connect ke MongoDB Atlas  
**Solusi:** Whitelist IP address (lihat SOLUSI 2)

---

### **Error: "EADDRINUSE: address already in use"**
**Penyebab:** Port 5000 atau 3001 sudah dipakai  
**Solusi:** 
```powershell
# Kill proses yang pakai port
Get-Process -Name node | Stop-Process -Force
```

---

### **Error: "Cannot GET /auth/callback"**
**Penyebab:** Anda buka URL backend langsung  
**Solusi:** Buka `http://localhost:3001/login` (frontend)

---

## 📋 CHECKLIST LENGKAP:

Jika aplikasi tidak jalan, cek satu per satu:

- [ ] **Node.js terinstall?**
  ```powershell
  node --version  # Harus v14 atau lebih baru
  ```

- [ ] **Dependencies terinstall?**
  ```powershell
  cd server && npm install
  cd client && npm install
  ```

- [ ] **File .env ada?**
  - `server/.env` harus ada
  - Berisi MONGO_URI, GOOGLE_CLIENT_ID, dll

- [ ] **MongoDB Atlas bisa diakses?**
  - Login ke https://cloud.mongodb.com
  - Cek cluster masih aktif
  - Cek IP sudah diwhitelist

- [ ] **Google OAuth credentials benar?**
  - Cek di https://console.cloud.google.com
  - Redirect URI: `http://localhost:5000/auth/google/callback`

- [ ] **Port tidak bentrok?**
  ```powershell
  netstat -ano | findstr :5000
  netstat -ano | findstr :3001
  ```

- [ ] **Firewall tidak blokir?**
  - Windows Defender Firewall
  - Antivirus software

---

## 💡 TIPS PENCEGAHAN:

### **1. Setiap Ganti WiFi:**
- Selalu whitelist IP baru di MongoDB Atlas
- Atau pakai "Allow Access from Anywhere" (0.0.0.0/0)

### **2. Jangan Buka URL Backend:**
- Jangan akses `localhost:5000` di browser
- Selalu pakai `localhost:3001`

### **3. Pakai Shortcut Desktop:**
- Double-click `TODO COLLABORATIVE APP`
- Tunggu 40 detik
- Browser akan terbuka otomatis

### **4. Cek Status Sebelum Pakai:**
```powershell
# Quick check
$b = Test-NetConnection localhost -Port 5000 -InformationLevel Quiet
$f = Test-NetConnection localhost -Port 3001 -InformationLevel Quiet

if ($b -and $f) {
    Write-Host "✅ READY!" -ForegroundColor Green
} else {
    Write-Host "❌ Server mati, restart dulu!" -ForegroundColor Red
}
```

---

## 🆘 MASIH BERMASALAH?

Jika semua solusi di atas sudah dicoba tapi masih error:

1. **Screenshot error message**
2. **Cek terminal Backend** untuk error logs
3. **Cek terminal Frontend** untuk error logs
4. **Catat langkah yang sudah dilakukan**

---

## 📞 QUICK REFERENCE:

| Masalah | Solusi Cepat |
|---------|--------------|
| Ganti WiFi | Whitelist IP di MongoDB Atlas |
| Server mati | `.\FINAL-START.ps1` |
| URL salah | Pakai `localhost:3001` |
| Port bentrok | Kill Node: `Get-Process node \| Stop-Process -Force` |
| MongoDB error | Whitelist IP atau cek credentials |

---

**Simpan file ini untuk referensi troubleshooting!** 🔖
