import React from 'react';

export default function NotificationItem({note, index}) {
  const typeClass = note.type === 'success' ? 'note-success' : note.type === 'info' ? 'note-info' : 'note-default';
  return (
    <div className={`notification-item slide-in-left`} style={{animationDelay: `${index * 60}ms`}}>
      <div className={`note-left ${typeClass}`}>
        <div className="dot" />
      </div>
      <div className="note-body">
        <div className="note-message">{note.message}</div>
        <div className="note-ts">{note.time}</div>
      </div>
    </div>
  );
}
