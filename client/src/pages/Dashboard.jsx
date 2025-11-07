import Header from '../components/Shared/Header';
import TaskList from '../components/Tasks/TaskList';
import { TaskProvider } from '../context/TaskContext';

const Dashboard = () => {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-gray-100">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-800">My Tasks</h2>
            <p className="text-gray-600 mt-1">
              Manage your tasks with automatic Google Calendar synchronization
            </p>
          </div>
          <TaskList />
        </main>
      </div>
    </TaskProvider>
  );
};

export default Dashboard;
