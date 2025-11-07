import express from 'express';
import { createServer } from 'http';
import cors from 'cors';
import dotenv from 'dotenv';
import session from 'express-session';
import cookieParser from 'cookie-parser';
import connectDB from './config/database.js';
import passportConfig from './config/passport.js';
import { initializeSocket } from './config/socket.js';
import { startReminderCron, startOverdueCheckCron } from './jobs/reminderCron.js';
import setupTaskSocket from './socket/taskSocket.js';
import errorHandler from './middleware/errorHandler.js';

// Routes
import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';
import userRoutes from './routes/users.js';

// Load environment variables
dotenv.config();

// Create Express app
const app = express();
const httpServer = createServer(app);

// Initialize Socket.io
const io = initializeSocket(httpServer);
setupTaskSocket(io);

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Initialize Passport
app.use(passportConfig.initialize());

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: '✅ Todo Collaborative API Server',
    version: '1.0.0',
    status: 'running'
  });
});

app.use('/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/users', userRoutes);

// Error handler middleware (must be last)
app.use(errorHandler);

// Connect to MongoDB
connectDB();

// Start cron jobs
startReminderCron();
startOverdueCheckCron();

// Start server
const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════╗
║  🚀 Todo Collaborative Server Running        ║
║  📡 Port: ${PORT}                                ║
║  🌍 Environment: ${process.env.NODE_ENV || 'development'}              ║
║  📊 MongoDB: Connected                        ║
║  ⚡ Socket.io: Active                         ║
║  ⏰ Cron Jobs: Running                        ║
╚═══════════════════════════════════════════════╝
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Promise Rejection:', err);
  // Close server & exit process
  httpServer.close(() => process.exit(1));
});
