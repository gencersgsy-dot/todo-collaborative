# 🚀 DEPLOY TODO COLLABORATIVE KE RENDER.COM

Panduan lengkap deploy aplikasi Todo Collaborative agar bisa diakses dari HP/perangkat mana saja.

## 📋 PERSIAPAN

### 1. Akun yang Dibutuhkan
- ✅ **GitHub Account** (gratis) - https://github.com
- ✅ **Render.com Account** (gratis) - https://render.com
- ✅ **MongoDB Atlas** (sudah ada)
- ✅ **Google Cloud Console** (sudah ada)

### 2. Tools yang Diperlukan
- Git (sudah terinstall di Windows)

---

## 🔧 LANGKAH 1: PUSH KE GITHUB

### A. Buat Repository Baru di GitHub

1. Buka https://github.com/new
2. Nama repository: `todo-collaborative`
3. Description: `Collaborative Todo App with Google Calendar Sync`
4. **Public** atau **Private** (terserah Anda)
5. **JANGAN** centang "Add README" atau apapun
6. Klik **Create repository**

### B. Push Code dari Komputer

Buka terminal di folder project, jalankan:

```powershell
# Inisialisasi Git (jika belum)
cd C:\Users\ASUS\todo-collaborative
git init

# Tambahkan semua file
git add .

# Commit pertama
git commit -m "Initial commit - Todo Collaborative App"

# Tambahkan remote (ganti USERNAME dengan username GitHub Anda)
git remote add origin https://github.com/USERNAME/todo-collaborative.git

# Push ke GitHub
git branch -M main
git push -u origin main
```

**PENTING**: Ganti `USERNAME` dengan username GitHub Anda!

---

## 🌐 LANGKAH 2: DEPLOY BACKEND DI RENDER

### A. Buat Web Service untuk Backend

1. Login ke https://dashboard.render.com
2. Klik **New +** → **Web Service**
3. Connect GitHub repository `todo-collaborative`
4. Settings:
   - **Name**: `todo-backend` (atau nama lain)
   - **Region**: `Singapore` (terdekat dengan Indonesia)
   - **Branch**: `main`
   - **Root Directory**: `server`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`

### B. Tambahkan Environment Variables

Klik **Advanced** → **Add Environment Variable**, tambahkan:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `PORT` | `10000` |
| `MONGODB_URI` | `mongodb+srv://gencersgsy:gencersgsy@cluster0.t1oi7.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0` |
| `JWT_SECRET` | `your-super-secret-jwt-key-12345` (ganti dengan random string) |
| `SESSION_SECRET` | `your-session-secret-67890` (ganti dengan random string) |
| `GOOGLE_CLIENT_ID` | `(copy dari Google Cloud Console)` |
| `GOOGLE_CLIENT_SECRET` | `(copy dari Google Cloud Console)` |
| `GOOGLE_REDIRECT_URI` | `https://todo-backend.onrender.com/auth/google/callback` |
| `CLIENT_URL` | `https://todo-frontend.onrender.com` (isi nanti setelah deploy frontend) |

**Catatan**: 
- `GOOGLE_REDIRECT_URI` dan `CLIENT_URL` akan berubah sesuai nama service Anda
- Nanti perlu update di Google Cloud Console

### C. Deploy Backend

1. Klik **Create Web Service**
2. Tunggu 5-10 menit untuk build & deploy
3. Setelah selesai, Anda akan dapat URL: `https://todo-backend.onrender.com`
4. **Simpan URL ini!**

---

## 🎨 LANGKAH 3: DEPLOY FRONTEND DI RENDER

### A. Update Environment Variables di Client

1. Buka file `client/.env.production` (buat baru jika belum ada)

```env
VITE_API_URL=https://todo-backend.onrender.com
VITE_SOCKET_URL=https://todo-backend.onrender.com
```

Ganti `todo-backend.onrender.com` dengan URL backend Anda yang sebenarnya!

2. Commit & push perubahan:

```powershell
git add .
git commit -m "Add production environment variables"
git push
```

### B. Buat Static Site untuk Frontend

1. Di Render Dashboard, klik **New +** → **Static Site**
2. Pilih repository `todo-collaborative`
3. Settings:
   - **Name**: `todo-frontend` (atau nama lain)
   - **Branch**: `main`
   - **Root Directory**: `client`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

### C. Deploy Frontend

1. Klik **Create Static Site**
2. Tunggu 5-10 menit
3. Setelah selesai, Anda dapat URL: `https://todo-frontend.onrender.com`
4. **Simpan URL ini!**

---

## 🔐 LANGKAH 4: UPDATE GOOGLE OAUTH

### A. Update Redirect URIs di Google Cloud Console

1. Buka https://console.cloud.google.com
2. Pilih project Anda
3. **APIs & Services** → **Credentials**
4. Klik OAuth 2.0 Client ID Anda
5. Di **Authorized JavaScript origins**, tambahkan:
   ```
   https://todo-frontend.onrender.com
   https://todo-backend.onrender.com
   ```

6. Di **Authorized redirect URIs**, tambahkan:
   ```
   https://todo-backend.onrender.com/auth/google/callback
   ```

7. Klik **Save**

### B. Update Environment Variable Backend

1. Kembali ke Render Dashboard
2. Pilih service **Backend**
3. **Environment** tab
4. Update:
   - `CLIENT_URL` → `https://todo-frontend.onrender.com`
   - `GOOGLE_REDIRECT_URI` → `https://todo-backend.onrender.com/auth/google/callback`

5. Service akan auto-redeploy

---

## ✅ LANGKAH 5: TESTING

### A. Buka di Browser Desktop

1. Buka `https://todo-frontend.onrender.com`
2. Klik **Continue with Google**
3. Login dengan `gencersgsy@gmail.com`
4. Test membuat task
5. Test sync ke Google Calendar

### B. Buka di HP

1. Buka browser di HP (Chrome/Safari)
2. Kunjungi `https://todo-frontend.onrender.com`
3. Login dengan Google
4. **Aplikasi bisa digunakan dari HP!** 📱

---

## 🎯 TROUBLESHOOTING

### Problem: "Cannot connect to backend"
**Solusi**: 
- Cek Backend service status di Render Dashboard
- Pastikan `VITE_API_URL` di frontend sudah benar
- Lihat logs di Render → Backend → Logs

### Problem: "Google OAuth Error"
**Solusi**:
- Pastikan redirect URI sudah benar di Google Cloud Console
- Pastikan `GOOGLE_REDIRECT_URI` di Backend sama persis
- Tunggu 5-10 menit untuk propagasi

### Problem: "Free instance spins down"
**Catatan**:
- Render Free tier akan sleep setelah 15 menit idle
- First request akan lambat (30 detik untuk wake up)
- Upgrade ke paid plan ($7/bulan) untuk always-on

---

## 📊 MONITORING

### Lihat Logs
1. Render Dashboard → Pilih service
2. Tab **Logs**
3. Real-time logs muncul di sini

### Lihat Metrics
1. Tab **Metrics**
2. Lihat CPU, Memory, Request metrics

---

## 🔄 UPDATE APLIKASI

Setiap kali Anda update code:

```powershell
# Commit perubahan
git add .
git commit -m "Update: deskripsi perubahan"

# Push ke GitHub
git push

# Render akan AUTO-DEPLOY!
```

---

## 💰 BIAYA

### Free Tier Limits:
- ✅ Backend: 750 jam/bulan (cukup untuk 1 bulan penuh)
- ✅ Frontend: Unlimited bandwidth
- ✅ MongoDB Atlas: 512MB storage gratis
- ⚠️ Backend sleep setelah 15 menit idle

### Paid Plan (Optional):
- $7/bulan per service
- Always-on (no sleep)
- Lebih banyak resource

---

## 🎉 SELESAI!

Aplikasi Anda sekarang:
- ✅ Live di internet
- ✅ Bisa diakses dari HP
- ✅ HTTPS secure
- ✅ Auto-deploy dari GitHub
- ✅ Google Calendar sync works!

**URL Aplikasi**: `https://todo-frontend.onrender.com`

Share link ini ke teman/keluarga untuk collaborasi! 🚀

---

## 📞 BANTUAN

Jika ada masalah:
1. Cek Render Logs
2. Cek Browser Console (F12)
3. Pastikan semua environment variables benar
4. Tanyakan ke saya! 😊
