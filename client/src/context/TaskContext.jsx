import { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { getSocket } from '../services/socket';
import { toast } from 'react-toastify';
import { useAuth } from './AuthContext';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, pending, in-progress, done
  const [searchQuery, setSearchQuery] = useState('');
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchTasks();
      setupSocketListeners();
    }
  }, [isAuthenticated]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/tasks');
      setTasks(response.data.tasks);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const setupSocketListeners = () => {
    try {
      const socket = getSocket();

      socket.on('task-created', (task) => {
        setTasks(prev => [...prev, task]);
        toast.success('New task added!');
      });

      socket.on('task-updated', (updatedTask) => {
        setTasks(prev => prev.map(task => 
          task._id === updatedTask._id ? updatedTask : task
        ));
        toast.info('Task updated');
      });

      socket.on('task-deleted', ({ taskId }) => {
        setTasks(prev => prev.filter(task => task._id !== taskId));
        toast.info('Task deleted');
      });

      // Join default workspace
      socket.emit('join-workspace', 'default');
    } catch (error) {
      console.error('Socket setup error:', error);
    }
  };

  const createTask = async (taskData) => {
    try {
      const response = await api.post('/api/tasks', taskData);
      toast.success(response.data.message || 'Task created successfully!');
      return response.data.task;
    } catch (error) {
      console.error('Failed to create task:', error);
      toast.error(error.response?.data?.message || 'Failed to create task');
      throw error;
    }
  };

  const updateTask = async (taskId, taskData) => {
    try {
      const response = await api.put(`/api/tasks/${taskId}`, taskData);
      toast.success(response.data.message || 'Task updated successfully!');
      return response.data.task;
    } catch (error) {
      console.error('Failed to update task:', error);
      toast.error(error.response?.data?.message || 'Failed to update task');
      throw error;
    }
  };

  const deleteTask = async (taskId) => {
    try {
      const response = await api.delete(`/api/tasks/${taskId}`);
      toast.success(response.data.message || 'Task deleted successfully!');
    } catch (error) {
      console.error('Failed to delete task:', error);
      toast.error(error.response?.data?.message || 'Failed to delete task');
      throw error;
    }
  };

  const filteredTasks = tasks.filter(task => {
    // Filter by status
    if (filter !== 'all' && task.status !== filter) {
      return false;
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
      );
    }

    return true;
  });

  const value = {
    tasks,
    filteredTasks,
    loading,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    fetchTasks,
    refreshTasks: fetchTasks, // Add alias for refresh
    createTask,
    updateTask,
    deleteTask
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within TaskProvider');
  }
  return context;
};

export default TaskContext;
