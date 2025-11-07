import Task from '../models/Task.js';
import User from '../models/User.js';
import { 
  createCalendarEvent, 
  updateCalendarEvent, 
  deleteCalendarEvent 
} from '../services/googleCalendarService.js';
import { 
  notifyTaskCreated, 
  notifyTaskUpdated 
} from '../services/notificationService.js';
import { getIO } from '../config/socket.js';

/**
 * GET /api/tasks
 * Get all tasks for user
 */
export const getTasks = async (req, res) => {
  try {
    const userEmail = req.user.email;

    // Get tasks created by user or assigned to user
    const tasks = await Task.find({
      $or: [
        { created_by: userEmail },
        { assigned_to: userEmail }
      ]
    }).sort({ due_date: 1, createdAt: -1 });

    res.json({ success: true, tasks });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch tasks' });
  }
};

/**
 * GET /api/tasks/:id
 * Get single task
 */
export const getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.json({ success: true, task });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch task' });
  }
};

/**
 * POST /api/tasks
 * Create new task
 */
export const createTask = async (req, res) => {
  try {
    const { title, description, due_date, due_time, end_time, priority, assigned_to } = req.body;
    const userEmail = req.user.email;

    // Create task in MongoDB
    const task = await Task.create({
      title,
      description,
      due_date,
      due_time: due_time || '09:00',
        end_time: end_time || '10:00',
      priority: priority || 'medium',
      status: 'pending',
      created_by: userEmail,
      assigned_to: assigned_to || [userEmail]
    });

    // CRITICAL: Sync to Google Calendar
    try {
      const calendarEventId = await createCalendarEvent(req.user, {
        title,
        description,
        due_date,
        due_time: due_time || '09:00',
        end_time: end_time || '10:00',
        priority: priority || 'medium'
      });

      // Update task with calendar event ID
      task.calendar_event_id = calendarEventId;
      task.synced = true;
      await task.save();

    } catch (calendarError) {
      console.error('Calendar sync failed:', calendarError);
      task.synced = false;
      task.sync_error = calendarError.message;
      await task.save();
    }

    // Emit socket event for real-time update
    const io = getIO();
    io.emit('task-created', task);

    // Send notifications to assigned users
    await notifyTaskCreated(task, req.user.name);

    res.status(201).json({ 
      success: true, 
      task,
      message: 'Task created and synced to Google Calendar ✓'
    });

  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ success: false, message: 'Failed to create task' });
  }
};

/**
 * PUT /api/tasks/:id
 * Update task
 */
export const updateTask = async (req, res) => {
  try {
    const { title, description, due_date, due_time, end_time, priority, status, assigned_to } = req.body;
    
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Update task fields
    if (title) task.title = title;
    if (description !== undefined) task.description = description;
    if (due_date) task.due_date = due_date;
    if (due_time) task.due_time = due_time;
      if (end_time) task.end_time = end_time;
    if (priority) task.priority = priority;
    if (status) task.status = status;
    if (assigned_to) task.assigned_to = assigned_to;

    await task.save();

    // CRITICAL: Update Google Calendar event
    if (task.calendar_event_id) {
      try {
        await updateCalendarEvent(req.user, task.calendar_event_id, {
          title: task.title,
          description: task.description,
          due_date: task.due_date,
          due_time: task.due_time,
            end_time: task.end_time,
          priority: task.priority,
          status: task.status
        });

        task.synced = true;
        task.sync_error = null;
        await task.save();

      } catch (calendarError) {
        console.error('Calendar update failed:', calendarError);
        task.synced = false;
        task.sync_error = calendarError.message;
        await task.save();
      }
    }

    // Emit socket event
    const io = getIO();
    io.emit('task-updated', task);

    // Send notifications
    await notifyTaskUpdated(task, req.user.name, req.body);

    res.json({ 
      success: true, 
      task,
      message: 'Task updated and synced to Google Calendar ✓'
    });

  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ success: false, message: 'Failed to update task' });
  }
};

/**
 * DELETE /api/tasks/:id
 * Delete task
 */
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // CRITICAL: Delete from Google Calendar
    if (task.calendar_event_id) {
      try {
        await deleteCalendarEvent(req.user, task.calendar_event_id);
      } catch (calendarError) {
        console.error('Calendar delete failed:', calendarError);
        // Continue with task deletion even if calendar delete fails
      }
    }

    await Task.findByIdAndDelete(req.params.id);

    // Emit socket event
    const io = getIO();
    io.emit('task-deleted', { taskId: req.params.id });

    res.json({ 
      success: true, 
      message: 'Task deleted and removed from Google Calendar ✓'
    });

  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete task' });
  }
};

/**
 * POST /api/tasks/:id/sync
 * Force sync task to Google Calendar
 */
export const forceSyncTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Check if user has permission
    const userEmail = req.user.email;
    if (task.created_by !== userEmail && !task.assigned_to.includes(userEmail)) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    try {
      let calendarEventId;

      // If task already has calendar event, update it
      if (task.calendar_event_id) {
        await updateCalendarEvent(req.user, task.calendar_event_id, {
          title: task.title,
          description: task.description,
          due_date: task.due_date,
          due_time: task.due_time,
            end_time: task.end_time,
          priority: task.priority,
          status: task.status,
          reminders: task.reminders
        });
        calendarEventId = task.calendar_event_id;
      } else {
        // Create new calendar event
        calendarEventId = await createCalendarEvent(req.user, {
          title: task.title,
          description: task.description,
          due_date: task.due_date,
          due_time: task.due_time,
            end_time: task.end_time,
          priority: task.priority,
          reminders: task.reminders
        });
      }

      // Update task
      task.calendar_event_id = calendarEventId;
      task.synced = true;
      task.sync_error = null;
      await task.save();

      res.json({ 
        success: true, 
        message: '✅ Task berhasil di-sync ke Google Calendar!',
        task
      });

    } catch (calendarError) {
      console.error('Force sync failed:', calendarError);
      
      task.synced = false;
      task.sync_error = calendarError.message;
      await task.save();

      res.status(500).json({ 
        success: false, 
        message: '❌ Gagal sync ke Calendar: ' + calendarError.message,
        error: calendarError.message
      });
    }

  } catch (error) {
    console.error('Force sync error:', error);
    res.status(500).json({ success: false, message: 'Failed to sync task' });
  }
};

export default {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  forceSyncTask
};

