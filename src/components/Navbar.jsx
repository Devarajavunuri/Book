import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

export default function Navbar() {
  return (
    <div>
      <nav className="nav">
        <div className="nav-inner container">
          <div className="brand">Dr.scrumb</div>
          <ul className="nav-links">
            <li>
              <NavLink
                to="upcoming"
                className={({ isActive }) => "nav-link " + (isActive ? "active" : "")}
              >
                Upcoming
              </NavLink>
            </li>
            <li>
              <NavLink
                to="notifications"
                className={({ isActive }) => "nav-link " + (isActive ? "active" : "")}
              >
                Notifications
              </NavLink>
            </li>
            <li>
              <NavLink
                to="profile"
                className={({ isActive }) => "nav-link " + (isActive ? "active" : "")}
              >
                Profile
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>

      {/* This is where nested routes will render */}
      <Outlet />
    </div>
  );
}
