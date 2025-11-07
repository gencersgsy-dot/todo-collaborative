import Notification from '../models/Notification.js';
import { getIO } from '../config/socket.js';

/**
 * Create and emit notification
 */
export const createNotification = async (userData) => {
  try {
    const notification = await Notification.create(userData);

    // Emit socket event to user
    const io = getIO();
    io.emit(`notification:${userData.user_email}`, notification);

    return notification;
  } catch (error) {
    console.error('Notification creation error:', error);
    throw error;
  }
};

/**
 * Notify task created
 */
export const notifyTaskCreated = async (task, creatorName) => {
  try {
    // Notify all assigned users
    const notifications = task.assigned_to
      .filter(email => email !== task.created_by)
      .map(email => ({
        user_email: email,
        title: 'New Task Assigned',
        message: `${creatorName} assigned you a task: "${task.title}"`,
        type: 'task-created',
        task_id: task._id
      }));

    if (notifications.length > 0) {
      const created = await Notification.insertMany(notifications);
      
      // Emit socket events
      const io = getIO();
      created.forEach(notif => {
        io.emit(`notification:${notif.user_email}`, notif);
      });
    }
  } catch (error) {
    console.error('Task created notification error:', error);
  }
};

/**
 * Notify task updated
 */
export const notifyTaskUpdated = async (task, updaterName, changes) => {
  try {
    const notifications = task.assigned_to
      .filter(email => email !== task.created_by)
      .map(email => ({
        user_email: email,
        title: 'Task Updated',
        message: `${updaterName} updated task: "${task.title}"`,
        type: 'task-updated',
        task_id: task._id
      }));

    if (notifications.length > 0) {
      const created = await Notification.insertMany(notifications);
      
      const io = getIO();
      created.forEach(notif => {
        io.emit(`notification:${notif.user_email}`, notif);
      });
    }
  } catch (error) {
    console.error('Task updated notification error:', error);
  }
};

/**
 * Notify urgent reminder
 */
export const notifyUrgentReminder = async (task) => {
  try {
    const allUsers = [task.created_by, ...task.assigned_to];
    const uniqueUsers = [...new Set(allUsers)];

    const notifications = uniqueUsers.map(email => ({
      user_email: email,
      title: '⏰ Task Deadline Soon!',
      message: `Task "${task.title}" is due soon!`,
      type: 'urgent-reminder',
      task_id: task._id
    }));

    const created = await Notification.insertMany(notifications);
    
    const io = getIO();
    created.forEach(notif => {
      io.emit(`notification:${notif.user_email}`, notif);
      io.emit('urgent-reminder', { task, notification: notif });
    });
  } catch (error) {
    console.error('Urgent reminder notification error:', error);
  }
};

export default {
  createNotification,
  notifyTaskCreated,
  notifyTaskUpdated,
  notifyUrgentReminder
};
