import React, { useEffect, useState, useRef } from 'react';
import socket from '../sockets/socket';
import OnlineUsers from './OnlineUsers';

const ChatRoom = ({ discussionId, userId, username }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUser, setTypingUser] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Join room
    socket.emit('join_room', { discussionId, userId, username });

    // Listeners
    socket.on('chat_history', (history) => {
      setMessages(history);
    });

    socket.on('new_message', (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    socket.on('online_users', (users) => {
      setOnlineUsers(users);
    });

    socket.on('user_joined', ({ username }) => {
      // We could show a join notification, but just update online list handled below
    });

    socket.on('user_left', (userIdLeft) => {
      setOnlineUsers(prev => prev.filter(u => u.userId !== userIdLeft));
    });

    socket.on('user_typing', (user) => {
      setTypingUser(user);
    });

    socket.on('user_stop_typing', () => {
      setTypingUser('');
    });

    // Update online users when a new user joins (optimistic)
    socket.on('user_joined', ({ userId: id, username: name }) => {
      setOnlineUsers(prev => [...prev.filter(u => u.userId !== id), { userId: id, username: name }]);
    });

    return () => {
      socket.emit('leave_room', discussionId);
      socket.off('chat_history');
      socket.off('new_message');
      socket.off('online_users');
      socket.off('user_joined');
      socket.off('user_left');
      socket.off('user_typing');
      socket.off('user_stop_typing');
    };
  }, [discussionId, userId, username]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    socket.emit('chat_message', { discussionId, content: input, userId, username });
    setInput('');
    socket.emit('stop_typing', { discussionId });
  };

  const handleTyping = () => {
    socket.emit('typing', { discussionId, username });
    clearTimeout(window.typingTimer);
    window.typingTimer = setTimeout(() => {
      socket.emit('stop_typing', { discussionId });
    }, 2000);
  };

  return (
    <div className="flex gap-4">
      <div className="flex-1 border rounded p-4">
        <div className="h-64 overflow-y-auto mb-2">
          {messages.map((msg, idx) => (
            <div key={idx} className={`mb-1 ${msg.sender?._id === userId ? 'text-right' : ''}`}>
              <span className="font-semibold">{msg.sender?.username || msg.sender?.username}: </span>
              {msg.content}
            </div>
          ))}
          {typingUser && <div className="italic text-gray-500">{typingUser} is typing...</div>}
          <div ref={messagesEndRef} />
        </div>
        <form onSubmit={sendMessage} className="flex gap-2">
          <input type="text" className="flex-1 border p-2" placeholder="Type a message..."
            value={input}
            onChange={(e) => { setInput(e.target.value); handleTyping(); }}
            required />
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Send</button>
        </form>
      </div>
      <OnlineUsers users={onlineUsers} currentUserId={userId} />
    </div>
  );
};

export default ChatRoom;