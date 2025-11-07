import { useState } from 'react';
import { X, Calendar, Clock, Bell, Mail } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';
import { useAuth } from '../../context/AuthContext';

const TaskForm = ({ taskToEdit, onClose }) => {
  const { createTask, updateTask } = useTasks();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: taskToEdit?.title || '',
    description: taskToEdit?.description || '',
    due_date: taskToEdit?.due_date ? new Date(taskToEdit.due_date).toISOString().split('T')[0] : '',
    due_time: taskToEdit?.due_time || '09:00',
      end_time: taskToEdit?.end_time || '10:00',
    priority: taskToEdit?.priority || 'medium',
    status: taskToEdit?.status || 'pending',
    assigned_to: taskToEdit?.assigned_to || [user?.email],
    reminders: taskToEdit?.reminders || {
      days_before: [1, 3, 7],
      hours_before: [1, 24],
      enable_email: true,
      enable_popup: true
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleReminderDaysChange = (day) => {
    setFormData(prev => {
      const currentDays = prev.reminders.days_before || [];
      const newDays = currentDays.includes(day)
        ? currentDays.filter(d => d !== day)
        : [...currentDays, day].sort((a, b) => a - b);
      
      return {
        ...prev,
        reminders: { ...prev.reminders, days_before: newDays }
      };
    });
  };

  const handleReminderHoursChange = (hours) => {
    setFormData(prev => {
      const currentHours = prev.reminders.hours_before || [];
      const newHours = currentHours.includes(hours)
        ? currentHours.filter(h => h !== hours)
        : [...currentHours, hours].sort((a, b) => a - b);
      
      return {
        ...prev,
        reminders: { ...prev.reminders, hours_before: newHours }
      };
    });
  };

  const toggleEmailNotification = () => {
    setFormData(prev => ({
      ...prev,
      reminders: { 
        ...prev.reminders, 
        enable_email: !prev.reminders.enable_email 
      }
    }));
  };

  const togglePopupNotification = () => {
    setFormData(prev => ({
      ...prev,
      reminders: { 
        ...prev.reminders, 
        enable_popup: !prev.reminders.enable_popup 
      }
    }));
  };

    const handleSubmit = async (e) => {
    e.preventDefault();

    // Validasi jam kerja: 01:00 - 21:00 WIB
    const validateTime = (time) => {
      const [hours, minutes] = time.split(':').map(Number);
      return hours >= 1 && hours <= 21;
    };

    if (!validateTime(formData.due_time)) {
      alert(' Jam Mulai harus antara 01:00 - 21:00 WIB');
      setLoading(false);
      return;
    }

    if (formData.end_time && !validateTime(formData.end_time)) {
      alert(' Jam Selesai harus antara 01:00 - 21:00 WIB');
      setLoading(false);
      return;
    }

    // Validasi: Jam selesai harus lebih besar dari jam mulai
    if (formData.end_time) {
      const [startHour, startMin] = formData.due_time.split(':').map(Number);
      const [endHour, endMin] = formData.end_time.split(':').map(Number);
      const startMinutes = startHour * 60 + startMin;
      const endMinutes = endHour * 60 + endMin;

      if (endMinutes <= startMinutes) {
        alert(' Jam Selesai harus lebih besar dari Jam Mulai');
        setLoading(false);
        return;
      }
    }

    setLoading(true);

    try {
      if (taskToEdit) {
        await updateTask(taskToEdit._id, formData);
      } else {
        await createTask(formData);
      }
      onClose();
    } catch (error) {
      console.error('Form submit error:', error);
    } finally {
      setLoading(false);
    }
  };

  const reminderDaysOptions = [1, 2, 3, 5, 7, 14, 30];
  const reminderHoursOptions = [1, 2, 3, 6, 12, 24, 48];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">
            {taskToEdit ? 'Edit Tugas' : 'Buat Tugas Baru'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="flex items-center">
                 Judul Tugas <span className="text-red-500 ml-1">*</span>
              </span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Masukkan judul tugas"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
               Deskripsi
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Masukkan deskripsi tugas (akan tampil di Google Calendar)"
            />
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Tenggat Waktu <span className="text-red-500 ml-1">*</span>
                </span>
              </label>
              <input
                type="date"
                name="due_date"
                value={formData.due_date}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  Jam
                </span>
              </label>
              <input
                type="time"
                name="due_time"
                value={formData.due_time}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              step="900" />
            </div>

          {/* End Time - JAM SELESAI */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                 Jam Selesai (WIB)
              </label>
              <input
                type="time"
                name="end_time"
                value={formData.end_time}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                step="900"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                 Prioritas
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="low">Rendah</option>
                <option value="medium">Sedang</option>
                <option value="high">Tinggi</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                 Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="pending">Pending</option>
                <option value="in-progress">Sedang Dikerjakan</option>
                <option value="done">Selesai</option>
              </select>
            </div>
          </div>

          {/* REMINDER SETTINGS */}
          <div className="border-t pt-4">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <span className="flex items-center">
                <Bell className="w-5 h-5 mr-2 text-blue-600" />
                 Pengaturan Pengingat
              </span>
            </label>
            
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-5 space-y-4">
              {/* Notification Type Toggle */}
              <div className="flex items-center justify-between pb-3 border-b border-blue-200">
                <span className="text-sm font-medium text-gray-700">Jenis Notifikasi:</span>
                <div className="flex gap-3">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.reminders.enable_email}
                      onChange={toggleEmailNotification}
                      className="sr-only peer"
                    />
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
                      formData.reminders.enable_email 
                        ? 'bg-green-600 text-white shadow-md' 
                        : 'bg-white text-gray-600 border border-gray-300'
                    }`}>
                      <Mail className="w-4 h-4" />
                      <span className="text-sm font-medium">Email Gmail</span>
                    </div>
                  </label>
                  
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.reminders.enable_popup}
                      onChange={togglePopupNotification}
                      className="sr-only peer"
                    />
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
                      formData.reminders.enable_popup 
                        ? 'bg-green-600 text-white shadow-md' 
                        : 'bg-white text-gray-600 border border-gray-300'
                    }`}>
                      <Bell className="w-4 h-4" />
                      <span className="text-sm font-medium">Popup</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Days Before Reminder */}
              <div>
                <p className="text-sm text-gray-700 font-medium mb-2"> Ingatkan beberapa HARI sebelumnya:</p>
                <div className="flex flex-wrap gap-2">
                  {reminderDaysOptions.map(day => (
                    <label
                      key={day}
                      className={`flex items-center px-3 py-2 rounded-lg cursor-pointer transition-all ${
                        formData.reminders.days_before?.includes(day)
                          ? 'bg-blue-600 text-white shadow-md scale-105'
                          : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-400 hover:shadow'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.reminders.days_before?.includes(day) || false}
                        onChange={() => handleReminderDaysChange(day)}
                        className="sr-only"
                      />
                      <span className="text-sm font-medium">
                        {day} hari
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Hours Before Reminder - NEW */}
              <div>
                <p className="text-sm text-gray-700 font-medium mb-2"> Ingatkan beberapa JAM sebelumnya:</p>
                <div className="flex flex-wrap gap-2">
                  {reminderHoursOptions.map(hours => (
                    <label
                      key={hours}
                      className={`flex items-center px-3 py-2 rounded-lg cursor-pointer transition-all ${
                        formData.reminders.hours_before?.includes(hours)
                          ? 'bg-purple-600 text-white shadow-md scale-105'
                          : 'bg-white text-gray-700 border border-gray-300 hover:border-purple-400 hover:shadow'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.reminders.hours_before?.includes(hours) || false}
                        onChange={() => handleReminderHoursChange(hours)}
                        className="sr-only"
                      />
                      <span className="text-sm font-medium">
                        {hours} jam
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Summary */}
              {(formData.reminders.days_before?.length > 0 || formData.reminders.hours_before?.length > 0) && (
                <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded-lg">
                  <p className="text-sm text-green-800 font-semibold mb-2"> Notifikasi akan dikirim:</p>
                  <ul className="text-sm text-green-700 space-y-1">
                    {formData.reminders.days_before?.length > 0 && (
                      <li> {formData.reminders.days_before.join(', ')} hari sebelum deadline</li>
                    )}
                    {formData.reminders.hours_before?.length > 0 && (
                      <li> {formData.reminders.hours_before.join(', ')} jam sebelum deadline</li>
                    )}
                    {formData.reminders.enable_email && (
                      <li> Via Email Gmail ke: {user?.email}</li>
                    )}
                    {formData.reminders.enable_popup && (
                      <li> Via Popup Notifikasi Google Calendar</li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex flex-col gap-3 pt-4 border-t">
            <div className="text-sm space-y-1 bg-blue-50 p-3 rounded-lg">
              <p className="text-gray-700 flex items-center gap-2">
                <span></span>
                <span>Akan otomatis tersinkron ke Google Calendar</span>
              </p>
              <p className="text-blue-700 flex items-center gap-2 font-medium">
                <span></span>
                <span>Notifikasi email akan dikirim ke Gmail Anda</span>
              </p>
              <p className="text-purple-700 flex items-center gap-2 font-medium">
                <span></span>
                <span>Popup reminder akan muncul di Google Calendar</span>
              </p>
            </div>
            
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    <span>Menyimpan...</span>
                  </>
                ) : (
                  <span>{taskToEdit ? 'Update Tugas' : 'Buat Tugas'}</span>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;












