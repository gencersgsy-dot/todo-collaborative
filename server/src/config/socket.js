import { Server } from 'socket.io';

let io;

export const initializeSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:3000',
      methods: ['GET', 'POST'],
      credentials: true
    }
  });

  // Track online users
  const onlineUsers = new Map();

  io.on('connection', (socket) => {
    console.log(`✅ User connected: ${socket.id}`);

    // User joins with their email/ID
    socket.on('user-online', (userData) => {
      onlineUsers.set(socket.id, userData);
      io.emit('users-online', Array.from(onlineUsers.values()));
    });

    // Join workspace/room
    socket.on('join-workspace', (workspaceId) => {
      socket.join(workspaceId);
      console.log(`User ${socket.id} joined workspace ${workspaceId}`);
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      onlineUsers.delete(socket.id);
      io.emit('users-online', Array.from(onlineUsers.values()));
      console.log(`❌ User disconnected: ${socket.id}`);
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized!');
  }
  return io;
};

export default { initializeSocket, getIO };
