import { format, formatDistanceToNow, isPast, isFuture, differenceInHours } from 'date-fns';

export const formatDate = (date) => {
  if (!date) return '';
  return format(new Date(date), 'MMM dd, yyyy');
};

export const formatTime = (time) => {
  if (!time) return '';
  return time;
};

export const formatDateTime = (date) => {
  if (!date) return '';
  return format(new Date(date), 'MMM dd, yyyy HH:mm');
};

export const formatRelativeTime = (date) => {
  if (!date) return '';
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

export const isOverdue = (dueDate) => {
  return isPast(new Date(dueDate));
};

export const isDueSoon = (dueDate) => {
  const hours = differenceInHours(new Date(dueDate), new Date());
  return hours > 0 && hours <= 24;
};

export const combineDateAndTime = (date, time) => {
  const dateObj = new Date(date);
  if (time) {
    const [hours, minutes] = time.split(':');
    dateObj.setHours(parseInt(hours), parseInt(minutes), 0);
  }
  return dateObj;
};

export default {
  formatDate,
  formatTime,
  formatDateTime,
  formatRelativeTime,
  isOverdue,
  isDueSoon,
  combineDateAndTime
};
