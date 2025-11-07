import { useEffect, useState } from 'react';
import { getSocket } from '../services/socket';

export const useSocket = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    try {
      const socket = getSocket();

      // Set initial connection status
      setIsConnected(socket.connected);

      socket.on('connect', () => {
        setIsConnected(true);
        console.log('✅ Socket connected:', socket.id);
      });

      socket.on('disconnect', (reason) => {
        setIsConnected(false);
        console.log('❌ Socket disconnected:', reason);
        
        // Auto reconnect jika disconnect bukan karena logout
        if (reason === 'io server disconnect') {
          // Server forced disconnect, reconnect manually
          setTimeout(() => {
            socket.connect();
          }, 1000);
        }
      });

      socket.on('reconnect', (attemptNumber) => {
        setIsConnected(true);
        console.log('🔄 Socket reconnected after', attemptNumber, 'attempts');
      });

      socket.on('reconnect_attempt', (attemptNumber) => {
        console.log('🔄 Reconnection attempt', attemptNumber);
      });

      socket.on('reconnect_error', (error) => {
        console.error('❌ Reconnection error:', error.message);
      });

      socket.on('reconnect_failed', () => {
        console.error('❌ Failed to reconnect');
      });

      socket.on('users-online', (users) => {
        setOnlineUsers(users);
      });

      // Try to connect if not already connected
      if (!socket.connected) {
        socket.connect();
      }

      return () => {
        socket.off('connect');
        socket.off('disconnect');
        socket.off('reconnect');
        socket.off('reconnect_attempt');
        socket.off('reconnect_error');
        socket.off('reconnect_failed');
        socket.off('users-online');
      };
    } catch (error) {
      console.error('Socket hook error:', error);
    }
  }, []);

  return {
    isConnected,
    onlineUsers
  };
};

export default useSocket;
