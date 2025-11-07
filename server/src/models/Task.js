import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  due_date: {
    type: Date,
    required: true
  },
  due_time: {
    type: String,
    default: '09:00'
  },
  end_time: {
    type: String,
    default: '10:00'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'done'],
    default: 'pending'
  },
  created_by: {
    type: String,
    required: true
  },
  assigned_to: [{
    type: String
  }],
  calendar_event_id: {
    type: String,
    default: null
  },
  synced: {
    type: Boolean,
    default: false
  },
  sync_error: {
    type: String,
    default: null
  },
  workspace_id: {
    type: String,
    default: 'default'
  },
  // Reminder settings dengan dukungan HARI dan JAM
  reminders: {
    days_before: {
      type: [Number],
      default: [1, 3, 7]
    },
    hours_before: {
      type: [Number],
      default: [1, 24]
    },
    enable_email: {
      type: Boolean,
      default: true
    },
    enable_popup: {
      type: Boolean,
      default: true
    },
    last_reminder_sent: {
      type: Date,
      default: null
    }
  }
}, {
  timestamps: true
});

// Index for faster queries
taskSchema.index({ created_by: 1, workspace_id: 1 });
taskSchema.index({ assigned_to: 1 });
taskSchema.index({ due_date: 1 });
taskSchema.index({ 'reminders.days_before': 1 });
taskSchema.index({ 'reminders.hours_before': 1 });

const Task = mongoose.model('Task', taskSchema);

export default Task;

