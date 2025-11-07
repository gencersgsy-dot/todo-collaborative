import express from 'express';
import User from '../models/User.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all users (for collaboration)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const users = await User.find({}, 'email name picture');
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch users' });
  }
});

export default router;
