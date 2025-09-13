import React from 'react';
import NotificationItem from '../components/NotificationItem';

/* Mock notifications */
const mockNotifications = [
  { id: 1, message: 'Your basic car wash is scheduled for Sep 6, 6:00 AM', time: '2 hours ago', type: 'info' },
  { id: 2, message: 'Technician on the way for your bike wash', time: '1 hour ago', type: 'success' },
  { id: 3, message: 'Promo: Get 20% off on premium detailing this weekend', time: 'Yesterday', type: 'info' },
];

export default function Notifications() {
  return (
    <section className="page notifications">
      <div className="page-header">
        <h1>Notifications</h1>
        <p className="muted">Recent updates and alerts</p>
      </div>

      <div className="notes">
        {mockNotifications.length === 0 && (
          <div className="empty-state fade-in">
            <img src="https://www.svgrepo.com/show/331997/bell.svg" alt="bell" />
            <h3>You're all caught up</h3>
            <p className="muted">No new notifications for now — we'll let you know when something comes up.</p>
          </div>
        )}

        {mockNotifications.map((n, i) => (
          <NotificationItem key={n.id} note={n} index={i} />
        ))}
      </div>
    </section>
  );
}
