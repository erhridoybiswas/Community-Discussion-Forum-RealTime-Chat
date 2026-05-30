import React from 'react';
import { Link } from 'react-router-dom';

const DiscussionCard = ({ discussion }) => {
  return (
    <div className="border p-4 mb-2 rounded hover:bg-gray-50">
      <Link to={`/discussion/${discussion._id}`} className="text-lg font-semibold text-blue-600">
        {discussion.title}
      </Link>
      <p className="text-sm text-gray-600">by {discussion.author?.username} | {new Date(discussion.createdAt).toLocaleString()}</p>
      <p className="mt-1">{discussion.content.substring(0, 100)}...</p>
    </div>
  );
};

export default DiscussionCard;