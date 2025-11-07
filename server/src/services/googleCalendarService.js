import { google } from 'googleapis';
import User from '../models/User.js';

/**
 * Get valid access token (refresh if expired)
 */
export const getValidAccessToken = async (user) => {
  try {
    if (user.tokenExpiry < Date.now()) {
      console.log('Token expired, refreshing...');

      const oauth2Client = new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        process.env.GOOGLE_REDIRECT_URI
      );

      oauth2Client.setCredentials({
        refresh_token: user.refreshToken
      });

      const { credentials } = await oauth2Client.refreshAccessToken();

      await User.findByIdAndUpdate(user._id, {
        accessToken: credentials.access_token,
        tokenExpiry: Date.now() + (credentials.expiry_date || 3600 * 1000)
      });

      return credentials.access_token;
    }

    return user.accessToken;
  } catch (error) {
    console.error('Token refresh error:', error);
    throw new Error('Failed to refresh access token');
  }
};

/**
 * Format task description in Indonesian with detailed info
 */
const formatIndonesianDescription = (taskData) => {
  const priorityMap = {
    'high': 'Tinggi ',
    'medium': 'Sedang ',
    'low': 'Rendah '
  };

  const statusMap = {
    'pending': 'Belum Dikerjakan ',
    'in-progress': 'Sedang Dikerjakan ',
    'done': 'Selesai '
  };

  let description = ` TUGAS: ${taskData.title}\n\n`;
  
  if (taskData.description) {
    description += ` DESKRIPSI:\n${taskData.description}\n\n`;
  }
  
  description += `\n\n`;
  description += ` PRIORITAS: ${priorityMap[taskData.priority] || taskData.priority}\n`;
  description += ` STATUS: ${statusMap[taskData.status] || taskData.status}\n\n`;
  
  if (taskData.reminders) {
    description += ` PENGATURAN PENGINGAT:\n`;
    
    if (taskData.reminders.days_before && taskData.reminders.days_before.length > 0) {
      description += `    Hari sebelumnya: ${taskData.reminders.days_before.join(', ')} hari\n`;
    }
    
    if (taskData.reminders.hours_before && taskData.reminders.hours_before.length > 0) {
      description += `    Jam sebelumnya: ${taskData.reminders.hours_before.join(', ')} jam\n`;
    }
    
    description += `\n NOTIFIKASI:\n`;
    if (taskData.reminders.enable_email) {
      description += `    Email Gmail: AKTIF\n`;
    }
    if (taskData.reminders.enable_popup) {
      description += `    Popup Calendar: AKTIF\n`;
    }
    description += `\n`;
  }
  
  description += `\n\n`;
  description += ` Dibuat dari Todo Collaborative App\n`;
  description += ` Sinkronisasi otomatis dengan Google Calendar\n`;
  description += ` Notifikasi akan dikirim ke Gmail Anda`;

  return description;
};

/**
 * Create comprehensive reminder overrides with email support
 */
const createReminderOverrides = (taskData) => {
  const reminders = [];
  const enableEmail = taskData.reminders?.enable_email !== false;
  const enablePopup = taskData.reminders?.enable_popup !== false;

  // Add reminders based on DAYS before
  if (taskData.reminders?.days_before && taskData.reminders.days_before.length > 0) {
    taskData.reminders.days_before.forEach(days => {
      const minutes = days * 24 * 60;
      if (enablePopup) {
        reminders.push({ method: 'popup', minutes });
      }
      if (enableEmail) {
        reminders.push({ method: 'email', minutes });
      }
    });
  }

  // Add reminders based on HOURS before - NEW FEATURE
  if (taskData.reminders?.hours_before && taskData.reminders.hours_before.length > 0) {
    taskData.reminders.hours_before.forEach(hours => {
      const minutes = hours * 60;
      if (enablePopup) {
        reminders.push({ method: 'popup', minutes });
      }
      if (enableEmail) {
        reminders.push({ method: 'email', minutes });
      }
    });
  }

  // If no custom reminders, add default
  if (reminders.length === 0) {
    if (enablePopup) {
      reminders.push({ method: 'popup', minutes: 60 });    // 1 hour
      reminders.push({ method: 'popup', minutes: 1440 });  // 1 day
    }
    if (enableEmail) {
      reminders.push({ method: 'email', minutes: 60 });    // 1 hour
      reminders.push({ method: 'email', minutes: 1440 });  // 1 day
    }
  }

  // Remove duplicates
  const uniqueReminders = Array.from(
    new Map(reminders.map(r => [`${r.method}-${r.minutes}`, r])).values()
  );

  return uniqueReminders;
};

/**
 * Helper function to safely get date string in YYYY-MM-DD format
 */
const getDateString = (date) => {
  if (date instanceof Date) {
    return date.toISOString().split('T')[0];
  }
  if (typeof date === 'string') {
    return date.split('T')[0];
  }
  throw new Error('Invalid date format');
};

/**
 * Create Google Calendar event with full notification support
 */
export const createCalendarEvent = async (user, taskData) => {
  try {
    const accessToken = await getValidAccessToken(user);

    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI
    );

    oauth2Client.setCredentials({ access_token: accessToken });

    const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

    // Set start time dengan zona waktu Indonesia (WIB)
    // Format: YYYY-MM-DDTHH:MM:SS untuk zona waktu Asia/Jakarta
    const datePart = getDateString(taskData.due_date);
    const timeStart = taskData.due_time || '09:00';
    const startDateTime = `${datePart}T${timeStart}:00`;

    // Set end time dengan zona waktu Indonesia (WIB)
    let endDateTime;
    if (taskData.end_time) {
      endDateTime = `${datePart}T${taskData.end_time}:00`;
    } else {
      // Default: 1 jam setelah start time
      const [hours, minutes] = timeStart.split(':');
      const endHour = (parseInt(hours) + 1).toString().padStart(2, '0');
      endDateTime = `${datePart}T${endHour}:${minutes}:00`;
    }

    const priorityEmoji = {
      'high': '🔥',
      'medium': '⚡',
      'low': '📌'
    };

    const reminderOverrides = createReminderOverrides(taskData);

    const event = {
      summary: `${priorityEmoji[taskData.priority] || ''} ${taskData.title}`,
      description: formatIndonesianDescription(taskData),
      start: {
        dateTime: startDateTime,
        timeZone: 'Asia/Jakarta'
      },
      end: {
        dateTime: endDateTime,
        timeZone: 'Asia/Jakarta'
      },
      reminders: {
        useDefault: false,
        overrides: reminderOverrides
      },
      colorId: taskData.priority === 'high' ? '11' : taskData.priority === 'medium' ? '5' : '2',
      // Enable email notifications
      attendees: taskData.reminders?.enable_email ? [
        { email: user.email, responseStatus: 'accepted' }
      ] : []
    };

    const response = await calendar.events.insert({
      calendarId: 'primary',
      resource: event,
      sendNotifications: true,
      sendUpdates: 'all'
    });

    console.log(' Calendar event created:', response.data.id);
    console.log(' Email notifications:', taskData.reminders?.enable_email ? 'ENABLED' : 'DISABLED');
    console.log(' Popup notifications:', taskData.reminders?.enable_popup ? 'ENABLED' : 'DISABLED');
    console.log(' Reminder days:', taskData.reminders?.days_before || []);
    console.log(' Reminder hours:', taskData.reminders?.hours_before || []);
    
    return response.data.id;

  } catch (error) {
    console.error(' Calendar event creation failed:', error.message);
    throw error;
  }
};

/**
 * Update Google Calendar event
 */
export const updateCalendarEvent = async (user, eventId, taskData) => {
  try {
    const accessToken = await getValidAccessToken(user);

    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI
    );

    oauth2Client.setCredentials({ access_token: accessToken });

    const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

    // Set start time dengan zona waktu Indonesia (WIB)
    // Format: YYYY-MM-DDTHH:MM:SS untuk zona waktu Asia/Jakarta
    const datePart = getDateString(taskData.due_date);
    const timeStart = taskData.due_time || '09:00';
    const startDateTime = `${datePart}T${timeStart}:00`;

    // Set end time dengan zona waktu Indonesia (WIB)
    let endDateTime;
    if (taskData.end_time) {
      endDateTime = `${datePart}T${taskData.end_time}:00`;
    } else {
      // Default: 1 jam setelah start time
      const [hours, minutes] = timeStart.split(':');
      const endHour = (parseInt(hours) + 1).toString().padStart(2, '0');
      endDateTime = `${datePart}T${endHour}:${minutes}:00`;
    }

    const priorityEmoji = {
      'high': '',
      'medium': '',
      'low': ''
    };

    const statusPrefix = taskData.status === 'done' ? ' ' : '';

    const reminderOverrides = createReminderOverrides(taskData);

    const event = {
      summary: `${statusPrefix}${priorityEmoji[taskData.priority] || ''} ${taskData.title}`,
      description: formatIndonesianDescription(taskData),
      start: {
        dateTime: startDateTime,
        timeZone: 'Asia/Jakarta'
      },
      end: {
        dateTime: endDateTime,
        timeZone: 'Asia/Jakarta'
      },
      reminders: {
        useDefault: false,
        overrides: reminderOverrides
      },
      colorId: taskData.priority === 'high' ? '11' : taskData.priority === 'medium' ? '5' : '2',
      attendees: taskData.reminders?.enable_email ? [
        { email: user.email, responseStatus: 'accepted' }
      ] : []
    };

    await calendar.events.patch({
      calendarId: 'primary',
      eventId: eventId,
      resource: event,
      sendNotifications: true,
      sendUpdates: 'all'
    });

    console.log(' Calendar event updated:', eventId);
    console.log(' Email notifications:', taskData.reminders?.enable_email ? 'ENABLED' : 'DISABLED');
    
    return eventId;

  } catch (error) {
    console.error(' Calendar event update failed:', error.message);
    throw error;
  }
};

/**
 * Delete Google Calendar event
 */
export const deleteCalendarEvent = async (user, eventId) => {
  try {
    const accessToken = await getValidAccessToken(user);

    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI
    );

    oauth2Client.setCredentials({ access_token: accessToken });

    const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

    await calendar.events.delete({
      calendarId: 'primary',
      eventId: eventId,
      sendNotifications: true,
      sendUpdates: 'all'
    });

    console.log(' Calendar event deleted:', eventId);

  } catch (error) {
    console.error(' Calendar event deletion failed:', error.message);
    throw error;
  }
};

export default {
  createCalendarEvent,
  updateCalendarEvent,
  deleteCalendarEvent,
  getValidAccessToken
};
