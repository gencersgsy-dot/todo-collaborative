# 🚀 QUICK DEPLOY CHECKLIST

Gunakan checklist ini saat deploy ke Render.com

## ✅ SEBELUM DEPLOY

- [ ] MongoDB Atlas connection string ready
- [ ] Google OAuth Client ID & Secret ready
- [ ] GitHub account siap
- [ ] Render.com account siap

---

## 📋 STEP-BY-STEP CHECKLIST

### 1️⃣ GITHUB SETUP
- [ ] Buat repository baru di GitHub
- [ ] Copy URL repository
- [ ] Jalankan `git init` di folder project
- [ ] Jalankan `git add .`
- [ ] Jalankan `git commit -m "Initial commit"`
- [ ] Jalankan `git remote add origin URL`
- [ ] Jalankan `git push -u origin main`
- [ ] Verify di GitHub - semua file ter-upload

### 2️⃣ BACKEND DEPLOY (Render)
- [ ] Login ke Render.com
- [ ] Klik "New +" → "Web Service"
- [ ] Connect ke GitHub repository
- [ ] Set Name: `todo-backend`
- [ ] Set Region: `Singapore`
- [ ] Set Root Directory: `server`
- [ ] Set Build Command: `npm install`
- [ ] Set Start Command: `npm start`
- [ ] Tambahkan Environment Variables:
  - [ ] `NODE_ENV` = `production`
  - [ ] `PORT` = `10000`
  - [ ] `MONGODB_URI` = `(your MongoDB connection)`
  - [ ] `JWT_SECRET` = `(random string 32+ chars)`
  - [ ] `SESSION_SECRET` = `(random string 32+ chars)`
  - [ ] `GOOGLE_CLIENT_ID` = `(from Google Console)`
  - [ ] `GOOGLE_CLIENT_SECRET` = `(from Google Console)`
  - [ ] `GOOGLE_REDIRECT_URI` = `https://YOUR-BACKEND.onrender.com/auth/google/callback`
  - [ ] `CLIENT_URL` = `(isi nanti setelah frontend deploy)`
- [ ] Klik "Create Web Service"
- [ ] Tunggu deploy selesai (5-10 menit)
- [ ] Copy URL Backend: `https://_____.onrender.com`
- [ ] Test buka di browser - harus muncul "Cannot GET /"

### 3️⃣ FRONTEND SETUP
- [ ] Update `client/.env.production`:
  ```
  VITE_API_URL=https://YOUR-BACKEND.onrender.com
  VITE_SOCKET_URL=https://YOUR-BACKEND.onrender.com
  ```
- [ ] Ganti `YOUR-BACKEND` dengan URL backend sebenarnya
- [ ] Commit & push:
  ```bash
  git add .
  git commit -m "Add production config"
  git push
  ```

### 4️⃣ FRONTEND DEPLOY (Render)
- [ ] Di Render Dashboard, klik "New +" → "Static Site"
- [ ] Connect repository yang sama
- [ ] Set Name: `todo-frontend`
- [ ] Set Root Directory: `client`
- [ ] Set Build Command: `npm install && npm run build`
- [ ] Set Publish Directory: `dist`
- [ ] Klik "Create Static Site"
- [ ] Tunggu deploy selesai (5-10 menit)
- [ ] Copy URL Frontend: `https://_____.onrender.com`

### 5️⃣ UPDATE BACKEND CONFIG
- [ ] Kembali ke Render → Backend service
- [ ] Tab "Environment"
- [ ] Update `CLIENT_URL` dengan URL frontend
- [ ] Service akan auto-redeploy
- [ ] Tunggu selesai (2-3 menit)

### 6️⃣ GOOGLE OAUTH UPDATE
- [ ] Buka https://console.cloud.google.com
- [ ] Pilih project Anda
- [ ] Menu: APIs & Services → Credentials
- [ ] Klik OAuth 2.0 Client ID
- [ ] Authorized JavaScript origins - Tambahkan:
  - [ ] `https://YOUR-FRONTEND.onrender.com`
  - [ ] `https://YOUR-BACKEND.onrender.com`
- [ ] Authorized redirect URIs - Tambahkan:
  - [ ] `https://YOUR-BACKEND.onrender.com/auth/google/callback`
- [ ] Klik "Save"
- [ ] Tunggu 5-10 menit untuk propagasi

### 7️⃣ TESTING
- [ ] Buka `https://YOUR-FRONTEND.onrender.com`
- [ ] Klik "Continue with Google"
- [ ] Login dengan email Anda
- [ ] Buat task baru
- [ ] Verify task muncul
- [ ] Test sync ke Google Calendar
- [ ] Buka Google Calendar - event harus muncul
- [ ] Test di HP - buka URL yang sama

---

## 🎉 DEPLOY BERHASIL!

Jika semua checklist ✅, aplikasi Anda sudah:
- Live di internet
- Bisa diakses dari HP
- Google Calendar sync works
- Real-time collaboration works

---

## 🔧 JIKA ADA MASALAH

### Backend tidak bisa diakses
1. Render Dashboard → Backend → Logs
2. Lihat error messages
3. Cek semua environment variables

### Frontend blank/error
1. Cek console browser (F12)
2. Pastikan `VITE_API_URL` benar
3. Test backend endpoint langsung

### Google OAuth error
1. Tunggu 10 menit setelah update
2. Cek redirect URI sama persis
3. Try incognito/private mode

### Calendar sync gagal
1. Cek Google Calendar API enabled
2. Verify OAuth scope include calendar
3. Lihat backend logs untuk error

---

## 📝 URLS PENTING (ISI SETELAH DEPLOY)

Backend URL: `https://___________________.onrender.com`

Frontend URL: `https://___________________.onrender.com`

GitHub Repo: `https://github.com/_______________/todo-collaborative`

---

## 🔄 UPDATE APLIKASI NANTI

Setiap ada perubahan code:

```bash
git add .
git commit -m "Update: deskripsi"
git push
```

Render akan auto-deploy! ✨

---

**Estimasi Total Waktu**: 30-45 menit  
**Biaya**: $0 (Free tier)  
**Kesulitan**: ⭐⭐⭐ (Medium)

Good luck! 🚀
