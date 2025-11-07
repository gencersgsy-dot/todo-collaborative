import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  user_email: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['task-created', 'task-updated', 'task-deleted', 'task-assigned', 'urgent-reminder'],
    required: true
  },
  task_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task'
  },
  read: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

notificationSchema.index({ user_email: 1, read: 1 });

const Notification = mongoose.model('Notification', notificationSchema);

export default Notification;
