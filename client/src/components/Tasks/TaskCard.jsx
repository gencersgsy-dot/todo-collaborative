import { useState } from 'react';
import { Edit2, Trash2, Calendar, Clock, AlertCircle, RefreshCw } from 'lucide-react';
import { formatDate, formatRelativeTime, isOverdue, isDueSoon } from '../../utils/dateFormatter';
import { useTasks } from '../../context/TaskContext';
import axios from 'axios';

const TaskCard = ({ task, onEdit }) => {
  const { deleteTask, refreshTasks } = useTasks();
  const [deleting, setDeleting] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState('');

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    setDeleting(true);
    try {
      await deleteTask(task._id);
    } catch (error) {
      console.error('Delete error:', error);
    } finally {
      setDeleting(false);
    }
  };

  const handleSyncToCalendar = async () => {
    if (!window.confirm('Sync task ini ke Google Calendar?')) {
      return;
    }

    setSyncing(true);
    setSyncMessage('');
    
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `http://localhost:5000/api/tasks/${task._id}/sync`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (response.data.success) {
        setSyncMessage(response.data.message);
        // Refresh tasks to show updated sync status
        await refreshTasks();
        
        setTimeout(() => setSyncMessage(''), 5000);
      }
    } catch (error) {
      console.error('Sync error:', error);
      setSyncMessage(error.response?.data?.message || '❌ Gagal sync ke Calendar');
      setTimeout(() => setSyncMessage(''), 5000);
    } finally {
      setSyncing(false);
    }
  };

  const getPriorityColor = () => {
    switch (task.priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50';
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'low':
        return 'border-l-green-500 bg-green-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getStatusColor = () => {
    switch (task.status) {
      case 'done':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const isDue = isOverdue(task.due_date);
  const isSoon = isDueSoon(task.due_date);

  return (
    <div className={`bg-white rounded-lg shadow-md border-l-4 ${getPriorityColor()} p-4 hover:shadow-lg transition-shadow`}>
      <div className="flex items-start justify-between mb-2">
        <h3 className={`text-lg font-semibold text-gray-800 ${task.status === 'done' ? 'line-through' : ''}`}>
          {task.title}
        </h3>
        <div className="flex items-center space-x-2">
          {!task.synced && (
            <button
              onClick={handleSyncToCalendar}
              disabled={syncing}
              className="text-green-600 hover:text-green-800 transition-colors disabled:opacity-50 flex items-center gap-1"
              title="Sync ke Google Calendar"
            >
              <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
              <span className="text-xs">Sync</span>
            </button>
          )}
          <button
            onClick={() => onEdit(task)}
            className="text-blue-600 hover:text-blue-800 transition-colors"
            title="Edit task"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="text-red-600 hover:text-red-800 transition-colors disabled:opacity-50"
            title="Delete task"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {syncMessage && (
        <div className={`mb-2 p-2 rounded text-xs ${syncMessage.includes('❌') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
          {syncMessage}
        </div>
      )}

      {task.description && (
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
          {task.status.replace('-', ' ')}
        </span>
        <span className={`px-2 py-1 rounded-full text-xs font-medium priority-${task.priority} border`}>
          {task.priority}
        </span>
        {task.synced && (
          <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-300">
            📅 Synced
          </span>
        )}
      </div>

      <div className="flex items-center justify-between text-sm text-gray-600">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(task.due_date)}</span>
          </div>
          {task.due_time && (
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{task.due_time}{task.end_time ? ` - ${task.end_time}` : ''} WIB</span>
            </div>
          )}
        </div>
        
        {isDue && task.status !== 'done' && (
          <div className="flex items-center space-x-1 text-red-600">
            <AlertCircle className="w-4 h-4" />
            <span className="text-xs font-medium">Overdue</span>
          </div>
        )}
        
        {isSoon && !isDue && task.status !== 'done' && (
          <div className="flex items-center space-x-1 text-orange-600">
            <AlertCircle className="w-4 h-4" />
            <span className="text-xs font-medium">Due soon</span>
          </div>
        )}
      </div>

      <div className="mt-2 text-xs text-gray-500">
        Created by {task.created_by} • {formatRelativeTime(task.createdAt)}
      </div>
    </div>
  );
};

export default TaskCard;

