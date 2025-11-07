const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const initiateGoogleLogin = () => {
  window.location.href = `${API_URL}/auth/google`;
};

export const handleGoogleCallback = (token) => {
  if (token) {
    localStorage.setItem('token', token);
    return true;
  }
  return false;
};

export const logout = () => {
  localStorage.removeItem('token');
  window.location.href = '/login';
};

export default {
  initiateGoogleLogin,
  handleGoogleCallback,
  logout
};
