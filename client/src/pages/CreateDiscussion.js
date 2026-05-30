import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const CreateDiscussion = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/api/discussions', { title, content });
      navigate(`/discussion/${data._id}`);
    } catch (error) {
      alert('Failed to create discussion');
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Create New Discussion</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Title" className="w-full border p-2" value={title}
          onChange={e => setTitle(e.target.value)} required />
        <textarea placeholder="Content" className="w-full border p-2 h-32" value={content}
          onChange={e => setContent(e.target.value)} required></textarea>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Post Discussion</button>
      </form>
    </div>
  );
};

export default CreateDiscussion;