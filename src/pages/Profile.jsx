import React from "react";
import { useNavigate } from "react-router-dom";

/* Small inline SVG icons (no extra dependency) */
const IconCard = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
    <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.6"/>
    <rect x="2" y="9" width="20" height="2" fill="currentColor" opacity="0.06"/>
  </svg>
);
const IconHeadphones = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M4 13v-1a8 8 0 0116 0v1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="3" y="13" width="4" height="6" rx="1" stroke="currentColor" strokeWidth="1.6"/>
    <rect x="17" y="13" width="4" height="6" rx="1" stroke="currentColor" strokeWidth="1.6"/>
  </svg>
);
const IconAlert = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94A2 2 0 0022.18 18L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M12 9v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="12" cy="17" r="0.6" fill="currentColor" />
  </svg>
);
const IconSettings = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.19a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.65 1.65 0 005 15a1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.19A1.65 1.65 0 005 8a1.65 1.65 0 00.33-1.82L5.27 6.12A2 2 0 118.1 3.29l.06.06a1.65 1.65 0 001.82.33H10a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.19c0 .6.38 1.12 1 1.51h.19a1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.6 0 1.12.38 1.51 1H21a2 2 0 110 4h-.19c-.39.62-.91 1-1.41 1z" stroke="currentColor" strokeWidth="0.9"/>
  </svg>
);
const IconLogout = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 17l5-5-5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 12H9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function Profile() {
  const navigate = useNavigate?.() || (() => {});
  const user = {
    name: "Thomas Knoll",
    email: "thomasknol@gmail.com",
    phone: "+91 8807635618",
    avatar: "https://i.pravatar.cc/150", // replace with your URL or keep remote (e.g. https://i.pravatar.cc/150)
  };

  const menuItems = [
    { icon: <IconCard />, label: "Payment History", onClick: () => navigate("/upcoming") },
    { icon: <IconHeadphones />, label: "Help & Support", onClick: () => navigate("/help") },
    { icon: <IconAlert />, label: "Report an issue", onClick: () => navigate("/report") },
    { icon: <IconSettings />, label: "Settings", onClick: () => navigate("/settings") },
    { icon: <IconLogout />, label: "Logout", onClick: () => { console.log("Logout clicked"); /* add auth logout logic here */ } },
  ];

  return (
    <section className="profile-page" style={{ padding: "20px" }}>
      {/* Profile card (avatar left, stacked details on right) */}
      <div className="profile-card-row" role="group" aria-label="Profile">
        <img className="profile-avatar" src={user.avatar} alt={user.name} />
        <div className="profile-meta">
          <div className="profile-name">{user.name}</div>
          <div className="profile-email">{user.email}</div>
          <div className="profile-phone">{user.phone}</div>
        </div>
      </div>

      {/* Vertical column menu (one item per row, like your screenshot) */}
      <div className="profile-menu">
        {menuItems.map((m, idx) => (
          <button
            key={idx}
            className="menu-row"
            type="button"
            onClick={m.onClick}
            aria-label={m.label}
          >
            <span className="menu-icon">{m.icon}</span>
            <span className="menu-text">{m.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
