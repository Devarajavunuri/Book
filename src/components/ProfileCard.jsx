import React from 'react';

export default function ProfileCard({user}) {
  return (
    <div className="profile-card fade-in">
      <div className="profile-top">
        <img className="avatar" src={user.avatar} alt={user.name} />
        <div className="profile-info">
          <h2>{user.name}</h2>
          <div className="muted">{user.email}</div>
          <div className="muted">{user.contact}</div>
        </div>
      </div>

      <div className="vehicle-info">
        <h4>Vehicle</h4>
        <div className="muted">{user.vehicle}</div>
      </div>

      <div className="profile-actions">
        <button className="btn btn-outline">Settings</button>
        <button className="btn">Update</button>
        <button className="btn btn-ghost danger">Logout</button>
      </div>
    </div>
  );
}
