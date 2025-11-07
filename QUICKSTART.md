# Quick Start Guide

## Langkah-langkah Setup Cepat

### 1. Install Dependencies (SUDAH SELESAI ✅)
```powershell
# Dependencies sudah terinstall
```

### 2. Setup Google OAuth (WAJIB!)

#### A. Buka Google Cloud Console
1. Go to: https://console.cloud.google.com/
2. Create new project: **"Todo Collaborative"**

#### B. Enable APIs
- Google Calendar API
- Google+ API

#### C. Create OAuth Credentials
1. APIs & Services → Credentials → Create OAuth client ID
2. Application type: **Web application**
3. Authorized JavaScript origins:
   ```
   http://localhost:3000
   http://localhost:5000
   ```
4. Authorized redirect URIs:
   ```
   http://localhost:5000/auth/google/callback
   ```
5. **COPY Client ID & Client Secret**

#### D. Configure OAuth Consent Screen
1. OAuth consent screen → External
2. Add scopes:
   - `email`
   - `profile`
   - `https://www.googleapis.com/auth/calendar`
   - `https://www.googleapis.com/auth/calendar.events`
3. Add test users (your Gmail)

### 3. Update Environment Variables

Edit `server/.env`:
```env
GOOGLE_CLIENT_ID=PASTE_YOUR_CLIENT_ID_HERE.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=PASTE_YOUR_CLIENT_SECRET_HERE
```

Edit `client/.env`:
```env
VITE_GOOGLE_CLIENT_ID=PASTE_YOUR_CLIENT_ID_HERE.apps.googleusercontent.com
```

### 4. Start MongoDB
```powershell
# MongoDB biasanya sudah auto-start di Windows
# Test dengan:
mongosh
```

### 5. Run Application

**Option A: Manual (2 terminals)**

Terminal 1 - Backend:
```powershell
cd C:\Users\ASUS\todo-collaborative\server
npm run dev
```

Terminal 2 - Frontend:
```powershell
cd C:\Users\ASUS\todo-collaborative\client
npm run dev
```

**Option B: Automatic (PowerShell script)**
```powershell
cd C:\Users\ASUS\todo-collaborative
.\start.ps1
```

### 6. Access App
Open browser: http://localhost:3000

### 7. Test Calendar Sync
1. Login with Google
2. Create task with due date
3. Check Google Calendar → Event should appear! ✅

---

## Troubleshooting

### "MongoDB not running"
```powershell
# Start MongoDB service
net start MongoDB
```

### "OAuth error"
- Double-check Client ID & Secret in `.env`
- Verify redirect URI: `http://localhost:5000/auth/google/callback`
- Add your Gmail as test user in OAuth consent screen

### "Port already in use"
```powershell
# Kill process on port 5000
Stop-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess -Force

# Kill process on port 3000
Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess -Force
```

---

## ✅ Success Checklist

- [ ] MongoDB running
- [ ] Google OAuth credentials configured
- [ ] `.env` files updated with real credentials
- [ ] Backend server started (port 5000)
- [ ] Frontend server started (port 3000)
- [ ] Can login with Google
- [ ] Tasks sync to Google Calendar automatically

**🎉 Happy coding!**
