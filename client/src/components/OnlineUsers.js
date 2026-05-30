import React from 'react';

const OnlineUsers = ({ users, currentUserId }) => {
  return (
    <div className="w-48 border rounded p-2">
      <h3 className="font-bold mb-2">Online Users</h3>
      {users.length === 0 ? (
        <p className="text-sm text-gray-500">No other users</p>
      ) : (
        <ul className="list-disc list-inside">
          {users.map(u => (
            <li key={u.userId} className="text-sm">
              {u.username} {u.userId === currentUserId ? '(You)' : ''}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default OnlineUsers;