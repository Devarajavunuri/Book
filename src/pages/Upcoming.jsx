import React, { useState } from 'react';
import ServiceCard from '../components/ServiceCard';
import Modal from '../components/model';
import TrackOrder from '../components/TrackOrder';

/* Mock data: array of service bookings */
const mockServices = [
  {
    id: 1,
    type: 'Basic Car Wash',
    vehicle: 'Hyundai i20',
    date: 'Sep 6, 2025',
    time: '6:00 AM',
    location: 'Home - Sector 14',
    status: 'Pending',
  },
  {
    id: 2,
    type: 'Premium Bike Wash',
    vehicle: 'Royal Enfield',
    date: 'Sep 8, 2025',
    time: '10:00 AM',
    location: 'Workshop - Central Mall',
    status: 'In Progress',
  },
  {
    id: 3,
    type: 'Premium Car Detailing',
    vehicle: 'Honda Civic',
    date: 'Sep 12, 2025',
    time: '2:00 PM',
    location: 'Home - Lakeview',
    status: 'Completed',
  },
];

export default function Upcoming() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="page upcoming">
      <div className="page-header">
        <h1>Upcoming</h1>
        <p className="muted">Your booked services</p>
      </div>

      <div className="cards">
        {mockServices.map((s, i) => (
          <ServiceCard
            key={s.id}
            service={s}
            index={i}
            onViewDetails={() => setSelected(s)}
          />
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <div>
            <h2>{selected.type}</h2>
            <p><strong>Vehicle:</strong> {selected.vehicle}</p>
            <p><strong>Date:</strong> {selected.date} at {selected.time}</p>
            <p><strong>Location:</strong> {selected.location}</p>
            <p><strong>Status:</strong> {selected.status}</p>

            <h3 className="mt-3">Track Order</h3>
            <TrackOrder status={selected.status} />
          </div>
        )}
      </Modal>
    </section>
  );
}
