import React from 'react';

const NotificationBadge = ({ show, onClear }) => {
  if (!show) return null;
  return (
    <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs cursor-pointer" onClick={onClear}>
      New discussion available! Click to dismiss
    </span>
  );
};

export default NotificationBadge;