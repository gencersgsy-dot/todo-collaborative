import { useEffect, useState } from 'react';
import { getSocket } from '../services/socket';
import { showNotification, requestNotificationPermission, playNotificationSound } from '../utils/notification';
import { useAuth } from '../context/AuthContext';

export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const { user } = useAuth();

  useEffect(() => {
    // Request notification permission on mount
    requestNotificationPermission();

    if (user) {
      setupNotificationListeners();
    }
  }, [user]);

  const setupNotificationListeners = () => {
    try {
      const socket = getSocket();

      // Listen for notifications specific to this user
      socket.on(`notification:${user.email}`, (notification) => {
        setNotifications(prev => [notification, ...prev]);
        setUnreadCount(prev => prev + 1);

        // Show browser notification
        showNotification(notification.title, {
          body: notification.message,
          tag: notification._id
        });
      });

      // Listen for urgent reminders
      socket.on('urgent-reminder', ({ task, notification }) => {
        if (task.created_by === user.email || task.assigned_to.includes(user.email)) {
          showNotification('⏰ Task Deadline Soon!', {
            body: `Task "${task.title}" is due soon!`,
            tag: task._id,
            requireInteraction: true
          });

          // Play sound for urgent reminders
          playNotificationSound();
        }
      });

    } catch (error) {
      console.error('Notification setup error:', error);
    }
  };

  const markAsRead = (notificationId) => {
    setNotifications(prev =>
      prev.map(n => n._id === notificationId ? { ...n, read: true } : n)
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead
  };
};

export default useNotifications;
