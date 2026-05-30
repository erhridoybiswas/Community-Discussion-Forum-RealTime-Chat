import React, { useEffect, useState } from 'react';
import api from '../services/api';
import DiscussionCard from '../components/DiscussionCard';
import NotificationBadge from '../components/NotificationBadge';
import { useAuth } from '../context/AuthContext';
import socket from '../sockets/socket';

const Dashboard = () => {
  const [discussions, setDiscussions] = useState([]);
  const { user } = useAuth();
  const [newDiscussionAlert, setNewDiscussionAlert] = useState(false);

  useEffect(() => {
    fetchDiscussions();
    // Connect socket and listen for new discussions
    if (!socket.connected) socket.connect();
    socket.on('new_discussion', (discussion) => {
      setDiscussions(prev => [discussion, ...prev]);
      setNewDiscussionAlert(true);
    });
    return () => {
      socket.off('new_discussion');
    };
  }, []);

  const fetchDiscussions = async () => {
    try {
      const { data } = await api.get('/api/discussions');
      setDiscussions(data);
    } catch (error) {
      console.error('Failed to fetch discussions');
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <h1 className="text-2xl font-bold">Discussions</h1>
        <NotificationBadge show={newDiscussionAlert} onClear={() => setNewDiscussionAlert(false)} />
      </div>
      {discussions.map(d => (
        <DiscussionCard key={d._id} discussion={d} />
      ))}
    </div>
  );
};

export default Dashboard;