import cron from 'node-cron';
import Task from '../models/Task.js';
import { notifyUrgentReminder } from '../services/notificationService.js';

/**
 * Check for upcoming tasks and send reminders
 * Runs every 5 minutes
 */
export const startReminderCron = () => {
  cron.schedule('*/5 * * * *', async () => {
    try {
      console.log('🔔 Running reminder check...');

      const now = new Date();
      const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);

      // Find tasks due within next hour that are not done
      const upcomingTasks = await Task.find({
        due_date: {
          $gte: now,
          $lte: oneHourLater
        },
        status: { $ne: 'done' }
      });

      console.log(`Found ${upcomingTasks.length} upcoming tasks`);

      // Send urgent reminders
      for (const task of upcomingTasks) {
        await notifyUrgentReminder(task);
      }

    } catch (error) {
      console.error('❌ Reminder cron error:', error);
    }
  });

  console.log('✅ Reminder cron job started (runs every 5 minutes)');
};

/**
 * Check for overdue tasks
 * Runs every hour
 */
export const startOverdueCheckCron = () => {
  cron.schedule('0 * * * *', async () => {
    try {
      console.log('📅 Checking for overdue tasks...');

      const now = new Date();

      const overdueTasks = await Task.find({
        due_date: { $lt: now },
        status: { $ne: 'done' }
      });

      console.log(`Found ${overdueTasks.length} overdue tasks`);

      // You can add notifications or other actions here

    } catch (error) {
      console.error('❌ Overdue check error:', error);
    }
  });

  console.log('✅ Overdue check cron job started (runs every hour)');
};

export default {
  startReminderCron,
  startOverdueCheckCron
};
