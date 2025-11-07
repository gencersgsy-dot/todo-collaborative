export const setupTaskSocket = (io) => {
  io.on('connection', (socket) => {
    console.log(`✅ Socket connected: ${socket.id}`);

    // User joins workspace
    socket.on('join-workspace', (workspaceId) => {
      socket.join(workspaceId);
      console.log(`User ${socket.id} joined workspace: ${workspaceId}`);
      
      // Notify others in workspace
      socket.to(workspaceId).emit('user-joined', {
        socketId: socket.id,
        timestamp: new Date()
      });
    });

    // User is editing a task (cursor awareness)
    socket.on('editing-task', (data) => {
      const { taskId, userEmail, userName } = data;
      socket.to(data.workspaceId || 'default').emit('user-editing', {
        taskId,
        userEmail,
        userName,
        socketId: socket.id
      });
    });

    // User stopped editing
    socket.on('stop-editing', (data) => {
      socket.to(data.workspaceId || 'default').emit('user-stopped-editing', {
        taskId: data.taskId,
        socketId: socket.id
      });
    });

    // Broadcast typing indicator
    socket.on('typing', (data) => {
      socket.to(data.workspaceId || 'default').emit('user-typing', {
        taskId: data.taskId,
        userEmail: data.userEmail,
        userName: data.userName
      });
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log(`❌ Socket disconnected: ${socket.id}`);
    });
  });
};

export default setupTaskSocket;
