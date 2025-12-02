// src/components/dashboard/Header.jsx
import React from 'react';
import './Header.css';

const Header = ({ userData }) => {
  const currentTime = new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <div className="logo-container">
          <span className="railway-icon">🚂</span>
          <h1>Indian Railways Dashboard</h1>
        </div>
        <div className="station-info">
          <span className="station-name">{userData.station}</span>
          <span className="current-time">🕒 {currentTime} IST</span>
        </div>
      </div>
      <div className="header-right">
        <div className="user-profile">
          <div className="user-avatar">
            {userData.name.charAt(0)}
          </div>
          <div className="user-info">
            <span className="user-name">{userData.name}</span>
            <span className="user-role">{userData.role}</span>
          </div>
          <div className="employee-id">ID: {userData.employeeId}</div>
        </div>
        <button className="notification-btn">
          <span className="notification-icon">🔔</span>
          <span className="notification-badge">3</span>
        </button>
      </div>
    </header>
  );
};

export default Header;