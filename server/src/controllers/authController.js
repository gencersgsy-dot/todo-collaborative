import jwt from 'jsonwebtoken';

/**
 * GET /auth/google
 * Redirect to Google OAuth
 */
export const googleAuth = (req, res, next) => {
  // Handled by passport middleware
};

/**
 * GET /auth/google/callback
 * Handle Google OAuth callback
 */
export const googleCallback = (req, res) => {
  try {
    // Generate JWT token
    const token = jwt.sign(
      { userId: req.user._id, email: req.user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Redirect to frontend with token
    res.redirect(`${process.env.CLIENT_URL}/callback?token=${token}`);
  } catch (error) {
    console.error('Auth callback error:', error);
    res.redirect(`${process.env.CLIENT_URL}/login?error=auth_failed`);
  }
};

/**
 * GET /auth/me
 * Get current user info
 */
export const getCurrentUser = async (req, res) => {
  try {
    const user = {
      id: req.user._id,
      email: req.user.email,
      name: req.user.name,
      picture: req.user.picture
    };

    res.json({ success: true, user });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ success: false, message: 'Failed to get user info' });
  }
};

/**
 * POST /auth/logout
 * Logout user
 */
export const logout = (req, res) => {
  res.json({ success: true, message: 'Logged out successfully' });
};

export default {
  googleAuth,
  googleCallback,
  getCurrentUser,
  logout
};

