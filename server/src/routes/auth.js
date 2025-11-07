import express from 'express';
import passport from 'passport';
import {
  googleAuth,
  googleCallback,
  getCurrentUser,
  logout
} from '../controllers/authController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Google OAuth routes
router.get('/google', 
  passport.authenticate('google', { 
    scope: [
      'profile', 
      'email',
      'https://www.googleapis.com/auth/calendar',
      'https://www.googleapis.com/auth/calendar.events'
    ],
    accessType: 'offline',
    prompt: 'consent'
  })
);

router.get('/google/callback',
  passport.authenticate('google', { 
    failureRedirect: `${process.env.CLIENT_URL}/login?error=auth_failed`,
    session: false
  }),
  googleCallback
);

// Get current user (protected route)
router.get('/me', authMiddleware, getCurrentUser);

// Logout
router.post('/logout', authMiddleware, logout);

export default router;
