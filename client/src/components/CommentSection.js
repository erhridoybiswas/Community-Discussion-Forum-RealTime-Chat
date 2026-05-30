import React, { useEffect, useState, useCallback } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import socket from '../sockets/socket';

const CommentSection = ({ discussionId }) => {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
  const { user } = useAuth();

  const fetchComments = useCallback(async () => {
    try {
      const { data } = await api.get(`/api/discussions/${discussionId}/comments`);
      setComments(data);
    } catch (err) {
      console.error('Error fetching comments');
    }
  }, [discussionId]);

  useEffect(() => {
    fetchComments();
    // Listen for new comments via socket
    socket.on('new_comment', (comment) => {
      setComments(prev => [...prev, comment]);
    });
    return () => {
      socket.off('new_comment');
    };
  }, [fetchComments]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const { data } = await api.post(`/api/discussions/${discussionId}/comments`, { text });
      setComments([...comments, data]);
      setText('');
    } catch (err) {
      alert('Failed to post comment');
    }
  };

  return (
    <div>
      <div className="space-y-2 mb-4">
        {comments.map(c => (
          <div key={c._id} className="border p-2 rounded">
            <strong>{c.user?.username}</strong>: {c.text}
            <div className="text-xs text-gray-500">{new Date(c.createdAt).toLocaleString()}</div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input type="text" placeholder="Add a comment..." className="flex-1 border p-2" value={text}
          onChange={e => setText(e.target.value)} required />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Post</button>
      </form>
    </div>
  );
};

export default CommentSection;