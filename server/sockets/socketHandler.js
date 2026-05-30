const Message = require('../models/Message');
const User = require('../models/User');

const onlineUsers = new Map(); // socketId -> { userId, username, currentRoom }

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    // User joins a discussion room and sends their info
    socket.on('join_room', async ({ discussionId, userId, username }) => {
      socket.join(discussionId);
      socket.currentRoom = discussionId;
      onlineUsers.set(socket.id, { userId, username, room: discussionId });

      // Get all online users in this room
      const usersInRoom = [];
      onlineUsers.forEach((value, key) => {
        if (value.room === discussionId && key !== socket.id) {
          usersInRoom.push({ userId: value.userId, username: value.username });
        }
      });

      // Send existing online users to the newly joined
      socket.emit('online_users', usersInRoom);

      // Broadcast to others that a new user joined
      socket.to(discussionId).emit('user_joined', { userId, username });

      // Send recent chat history (last 50 messages)
      const history = await Message.find({ discussionId })
        .populate('sender', 'username')
        .sort({ createdAt: 1 })
        .limit(50);
      socket.emit('chat_history', history);
    });

    // Handle incoming chat message
    socket.on('chat_message', async ({ discussionId, content, userId, username }) => {
      const msg = await Message.create({
        discussionId,
        sender: userId,
        content,
      });
      // Populate sender for the response
      const populatedMsg = { ...msg.toObject(), sender: { _id: userId, username } };
      io.to(discussionId).emit('new_message', populatedMsg);
    });

    // Typing indicator (optional)
    socket.on('typing', ({ discussionId, username }) => {
      socket.to(discussionId).emit('user_typing', username);
    });

    socket.on('stop_typing', ({ discussionId }) => {
      socket.to(discussionId).emit('user_stop_typing');
    });

    // Leave room explicitly
    socket.on('leave_room', (discussionId) => {
      socket.leave(discussionId);
      onlineUsers.delete(socket.id);
      // Inform others
      const user = onlineUsers.get(socket.id);
      if (user) {
        socket.to(discussionId).emit('user_left', user.userId);
      }
    });

    // Disconnect
    socket.on('disconnect', () => {
      const user = onlineUsers.get(socket.id);
      if (user) {
        socket.to(user.room).emit('user_left', user.userId);
        onlineUsers.delete(socket.id);
      }
      console.log('Client disconnected:', socket.id);
    });
  });
};