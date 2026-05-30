import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import CommentSection from '../components/CommentSection';
import ChatRoom from '../components/ChatRoom';
import { useAuth } from '../context/AuthContext';

const DiscussionDetail = () => {
  const { id } = useParams();
  const [discussion, setDiscussion] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const fetchDiscussion = async () => {
      try {
        const { data } = await api.get(`/api/discussions/${id}`);
        setDiscussion(data);
      } catch (error) {
        console.error('Failed to load discussion');
      }
    };
    fetchDiscussion();
  }, [id]);

  if (!discussion) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold">{discussion.title}</h1>
      <p className="text-gray-600">by {discussion.author?.username} on {new Date(discussion.createdAt).toLocaleString()}</p>
      <div className="my-4 whitespace-pre-wrap">{discussion.content}</div>

      <div className="border-t pt-4 mt-4">
        <h2 className="text-xl font-semibold mb-2">Comments</h2>
        <CommentSection discussionId={id} />
      </div>

      <div className="border-t pt-4 mt-4">
        <h2 className="text-xl font-semibold mb-2">Live Chat</h2>
        <ChatRoom discussionId={id} userId={user._id} username={user.username} />
      </div>
    </div>
  );
};

export default DiscussionDetail;