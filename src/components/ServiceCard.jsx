import React from 'react';

export default function ServiceCard({service, index}) {
  const statusClass = {
    Pending: 'badge-pending',
    'In Progress': 'badge-progress',
    Completed: 'badge-completed',
  }[service.status] || 'badge-pending';

  return (
    <article className={`service-card slide-up fade-in`} style={{animationDelay: `${index * 80}ms`}}>
      <header className="service-head">
        <div className="service-type">
          <strong>{service.type}</strong>
          <span className="vehicle">{service.vehicle}</span>
        </div>
        <div className={`status-badge ${statusClass}`}>{service.status}</div>
      </header>

      <div className="service-body">
        <div className="datetime">{service.date} · {service.time}</div>
        <div className="address">{service.location}</div>
      </div>

      <footer className="service-actions">
        <button className="btn btn-outline">View Details</button>
        <button className="btn btn-primary">Track Order</button>
      </footer>
    </article>
  );
}
