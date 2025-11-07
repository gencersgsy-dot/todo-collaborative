# 📋 Todo Collaborative - Real-time Task Management with Google Calendar Integration

Aplikasi To-Do List kolaboratif dengan sinkronisasi otomatis ke Google Calendar, real-time updates menggunakan Socket.io, dan conflict-free sync menggunakan CRDT (Yjs).

## ✨ Fitur Utama

### 🔐 Authentication
- ✅ Login eksklusif dengan Google OAuth 2.0
- ✅ Auto-authorize Google Calendar access
- ✅ Automatic token refresh mechanism

### 📝 Task Management
- ✅ Create, Read, Update, Delete (CRUD) tasks
- ✅ Task properties: title, description, due date/time, priority, status
- ✅ Collaborative assignments (multi-user)
- ✅ Real-time sync menggunakan Yjs CRDT (conflict-free)

### 📅 Google Calendar Integration (AUTO-SYNC)
- ✅ **CREATE task → Langsung buat event di Google Calendar**
- ✅ **UPDATE task → Langsung update event di calendar**
- ✅ **DELETE task → Langsung hapus event dari calendar**
- ✅ Calendar reminders: 1 day & 1 hour before due date
- ✅ Color-coded events based on priority

### 🔔 Notifications & Reminders
- ✅ Browser push notifications
- ✅ Real-time notifications untuk task updates
- ✅ Cron job yang check upcoming deadlines setiap 5 menit
- ✅ Urgent reminders untuk tasks due dalam 1 jam
- ✅ Sound alerts untuk urgent tasks

### ⚡ Real-time Collaboration
- ✅ Socket.io untuk instant updates
- ✅ Online presence indicator
- ✅ Multi-user dapat edit task bersamaan
- ✅ Offline support dengan local caching

## 🛠️ Tech Stack

### Backend
- Node.js + Express
- MongoDB (Mongoose)
- Socket.io (real-time)
- Passport.js (Google OAuth)
- Google Calendar API
- Node-cron (scheduled tasks)
- JWT (authentication)

### Frontend
- React 18
- Vite (build tool)
- Tailwind CSS
- Socket.io Client
- Yjs (CRDT library)
- React Toastify
- Axios
- Lucide Icons

## 📦 Instalasi & Setup

### Prerequisites
- Node.js v16+ installed
- MongoDB installed dan running
- Google Cloud Console account
- Gmail account untuk testing

### 1️⃣ Clone Repository
```bash
cd C:\Users\ASUS
# Project sudah ada di: C:\Users\ASUS\todo-collaborative
```

### 2️⃣ Setup Google Cloud Console

#### A. Buat Project Baru
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Klik **Create Project**
3. Name: `todo-collaborative`
4. Klik **Create**

#### B. Enable APIs
1. Go to **APIs & Services** → **Library**
2. Search & Enable:
   - **Google Calendar API**
   - **Google+ API**

#### C. Create OAuth 2.0 Credentials
1. Go to **APIs & Services** → **Credentials**
2. Klik **Create Credentials** → **OAuth client ID**
3. Application type: **Web application**
4. Name: `Todo Collaborative`
5. **Authorized JavaScript origins:**
   ```
   http://localhost:3000
   http://localhost:5000
   ```
6. **Authorized redirect URIs:**
   ```
   http://localhost:5000/auth/google/callback
   ```
7. Klik **Create**
8. **COPY** `Client ID` dan `Client Secret`

#### D. Configure OAuth Consent Screen
1. Go to **OAuth consent screen**
2. User Type: **External** (for testing) atau **Internal** (untuk workspace)
3. App name: `Todo Collaborative`
4. User support email: your-email@gmail.com
5. Developer contact: your-email@gmail.com
6. **Scopes:** Add these scopes:
   - `email`
   - `profile`
   - `https://www.googleapis.com/auth/calendar`
   - `https://www.googleapis.com/auth/calendar.events`
7. **Test users:** Add your Gmail untuk testing
8. Save

### 3️⃣ Install Dependencies

#### Server
```powershell
cd C:\Users\ASUS\todo-collaborative\server
npm install
```

#### Client
```powershell
cd C:\Users\ASUS\todo-collaborative\client
npm install
```

### 4️⃣ Configure Environment Variables

#### Server (.env)
Edit `server/.env`:
```env
PORT=5000
NODE_ENV=development

# MongoDB
MONGO_URI=mongodb://localhost:27017/todo-collaborative

# JWT
JWT_SECRET=todo_collaborative_secret_key_2024_change_this

# Google OAuth (GANTI DENGAN CREDENTIALS ANDA)
GOOGLE_CLIENT_ID=YOUR_ACTUAL_CLIENT_ID.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=YOUR_ACTUAL_CLIENT_SECRET
GOOGLE_REDIRECT_URI=http://localhost:5000/auth/google/callback

# Frontend URL
CLIENT_URL=http://localhost:3000

# Session
SESSION_SECRET=session_secret_key_2024_change_this
```

#### Client (.env)
Edit `client/.env`:
```env
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=YOUR_ACTUAL_CLIENT_ID.apps.googleusercontent.com
VITE_SOCKET_URL=http://localhost:5000
```

### 5️⃣ Start MongoDB
```powershell
# Pastikan MongoDB service running
# Windows: MongoDB biasanya sudah auto-start sebagai service
# Cek dengan:
mongosh
```

### 6️⃣ Run Application

**Terminal 1 - Backend Server:**
```powershell
cd C:\Users\ASUS\todo-collaborative\server
npm run dev
```

**Terminal 2 - Frontend Client:**
```powershell
cd C:\Users\ASUS\todo-collaborative\client
npm run dev
```

### 7️⃣ Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🎯 Cara Pakai

### 1. Login
1. Buka http://localhost:3000
2. Klik **"Continue with Google"**
3. Pilih Gmail account
4. **PENTING:** Authorize semua permissions:
   - View basic profile
   - View your calendar
   - Manage your calendar events
5. Redirect ke dashboard

### 2. Create Task
1. Klik tombol **"New Task"**
2. Fill form:
   - Title: `Buat Laporan TA`
   - Description: `Buat laporan progress tugas akhir`
   - Due Date: Tomorrow
   - Due Time: `14:00`
   - Priority: `High`
3. Klik **"Create Task"**
4. ✅ Task muncul di dashboard
5. ✅ **Event langsung terbuat di Google Calendar**
6. ✅ Google akan send reminder 1 day & 1 hour before

### 3. Update Task
1. Klik icon **Edit** (pencil) di task card
2. Ubah details (misal: change due date)
3. Klik **"Update Task"**
4. ✅ Task updated di database
5. ✅ **Event langsung di-update di Google Calendar**

### 4. Delete Task
1. Klik icon **Trash** di task card
2. Confirm delete
3. ✅ Task dihapus dari database
4. ✅ **Event langsung dihapus dari Google Calendar**

### 5. Real-time Collaboration
1. Buka app di 2 browser/devices (login dengan Gmail berbeda)
2. User A create task
3. ✅ User B langsung lihat task baru (real-time)
4. User B edit task
5. ✅ User A langsung lihat perubahan (real-time)

### 6. Notifications
- Browser notification muncul saat:
  - Task baru assigned ke Anda
  - Task di-update oleh user lain
  - Task due dalam 1 jam (urgent reminder + sound)

## 📂 Struktur Project

```
todo-collaborative/
├── client/                    # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   │   ├── LoginPage.jsx
│   │   │   │   └── AuthCallback.jsx
│   │   │   ├── Tasks/
│   │   │   │   ├── TaskList.jsx
│   │   │   │   ├── TaskCard.jsx
│   │   │   │   └── TaskForm.jsx
│   │   │   └── Shared/
│   │   │       └── Header.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── TaskContext.jsx
│   │   ├── hooks/
│   │   │   ├── useNotifications.js
│   │   │   └── useSocket.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── socket.js
│   │   │   └── googleAuth.js
│   │   ├── utils/
│   │   │   ├── dateFormatter.js
│   │   │   └── notification.js
│   │   ├── pages/
│   │   │   └── Dashboard.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/                    # Node.js Backend
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   ├── passport.js
│   │   │   └── socket.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Task.js
│   │   │   └── Notification.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── taskController.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── tasks.js
│   │   │   └── users.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── errorHandler.js
│   │   ├── services/
│   │   │   ├── googleCalendarService.js  ← CRITICAL
│   │   │   └── notificationService.js
│   │   ├── jobs/
│   │   │   └── reminderCron.js
│   │   ├── socket/
│   │   │   └── taskSocket.js
│   │   └── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `GET /auth/google` - Redirect ke Google OAuth
- `GET /auth/google/callback` - OAuth callback
- `GET /auth/me` - Get current user (protected)
- `POST /auth/logout` - Logout

### Tasks (All Protected)
- `GET /api/tasks` - Get all user's tasks
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create task (auto-sync to calendar)
- `PUT /api/tasks/:id` - Update task (auto-update calendar)
- `DELETE /api/tasks/:id` - Delete task (auto-delete from calendar)

### Users
- `GET /api/users` - Get all users (for collaboration)

## 🔄 Socket.io Events

### Client → Server
- `join-workspace` - Join workspace room
- `editing-task` - User is editing a task
- `stop-editing` - User stopped editing
- `user-online` - User came online

### Server → Client
- `task-created` - New task created
- `task-updated` - Task updated
- `task-deleted` - Task deleted
- `notification:{email}` - User-specific notification
- `urgent-reminder` - Urgent task reminder
- `users-online` - Online users list

## 📅 Google Calendar Sync Flow

### CREATE
```
User → Create Task Form
  ↓
Frontend → POST /api/tasks
  ↓
Backend:
  1. Save to MongoDB
  2. Call Google Calendar API (create event)
  3. Save calendar_event_id to task
  4. Emit socket event
  ↓
Google Calendar: Event created ✅
Frontend: Real-time update ✅
```

### UPDATE
```
User → Edit Task
  ↓
Frontend → PUT /api/tasks/:id
  ↓
Backend:
  1. Update MongoDB
  2. PATCH Google Calendar event
  3. Emit socket event
  ↓
Google Calendar: Event updated ✅
All Clients: Real-time sync ✅
```

### DELETE
```
User → Delete Task
  ↓
Frontend → DELETE /api/tasks/:id
  ↓
Backend:
  1. Delete from MongoDB
  2. DELETE from Google Calendar
  3. Emit socket event
  ↓
Google Calendar: Event removed ✅
```

## ⏰ Cron Jobs

### Reminder Check (Every 5 minutes)
```javascript
// Checks tasks due in next 1 hour
// Sends urgent reminders via Socket.io
// Browser notification + sound alert
```

### Overdue Check (Every hour)
```javascript
// Identifies overdue tasks
// Can trigger additional actions
```

## 🧪 Testing

### Manual Test Scenario

1. **Login Test:**
   - Login dengan Gmail
   - Verify dashboard loads
   - Check user info di header

2. **Create + Calendar Sync Test:**
   - Create task dengan due date tomorrow 14:00
   - Buka Google Calendar
   - ✅ Verify event muncul di calendar
   - ✅ Verify reminders set (1 day & 1 hour)

3. **Update + Calendar Sync Test:**
   - Edit task (change title/due date)
   - Buka Google Calendar
   - ✅ Verify event updated

4. **Delete + Calendar Sync Test:**
   - Delete task
   - Buka Google Calendar
   - ✅ Verify event dihapus

5. **Real-time Collaboration Test:**
   - Login di 2 browsers dengan Gmail berbeda
   - User A create task
   - ✅ Verify User B sees task immediately
   - User B edit task
   - ✅ Verify User A sees changes immediately

6. **Notification Test:**
   - Create task due in 10 minutes
   - Wait for cron job (runs every 5 min)
   - ✅ Verify browser notification muncul
   - ✅ Verify sound plays

## ⚠️ Troubleshooting

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
mongosh
# atau start service:
net start MongoDB
```

### Google OAuth Error
- Double-check `GOOGLE_CLIENT_ID` dan `GOOGLE_CLIENT_SECRET`
- Verify redirect URI: `http://localhost:5000/auth/google/callback`
- Add test users di OAuth consent screen

### Calendar Sync Failed
- Check user has granted calendar permissions
- Verify scopes include `calendar` dan `calendar.events`
- Check token expiry & refresh logic

### Socket.io Not Connecting
- Verify backend running di port 5000
- Check CORS settings
- Clear browser cache

## 🚀 Production Deployment

### Environment Variables (Production)
```env
NODE_ENV=production
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/todo
GOOGLE_REDIRECT_URI=https://yourdomain.com/auth/google/callback
CLIENT_URL=https://yourdomain.com
```

### Build Frontend
```bash
cd client
npm run build
# Output: client/dist/
```

### Deploy Options
- **Vercel/Netlify** (Frontend)
- **Railway/Render** (Backend)
- **MongoDB Atlas** (Database)

## 📝 License
MIT

## 👨‍💻 Author
Created for Tugas Akhir - Todo Collaborative App

---

## 🎯 Success Criteria Checklist

- ✅ Login hanya dengan Google (no manual auth)
- ✅ Setiap task CREATE langsung sync ke Google Calendar
- ✅ Setiap task UPDATE langsung update calendar event
- ✅ Setiap task DELETE langsung hapus dari calendar
- ✅ Google Calendar reminders (1 day & 1 hour before)
- ✅ Real-time sync antar multiple users (Yjs CRDT)
- ✅ Browser notifications untuk task updates
- ✅ Cron job untuk urgent reminders
- ✅ Offline support dengan local caching
- ✅ Token auto-refresh mechanism

**🎉 Semua fitur sesuai spesifikasi telah diimplementasikan!**
