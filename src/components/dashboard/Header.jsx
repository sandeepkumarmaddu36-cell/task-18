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
          <div className="railway-logo">
            <div className="logo-circle">
              <div className="indian-flag">
                <div className="flag-saffron"></div>
                <div className="flag-white">
                  <div className="ashoka-chakra">
                    <div className="chakra-center"></div>
                    <div className="chakra-spokes">
                      <div className="spoke spoke-1"></div>
                      <div className="spoke spoke-2"></div>
                      <div className="spoke spoke-3"></div>
                      <div className="spoke spoke-4"></div>
                      <div className="spoke spoke-5"></div>
                      <div className="spoke spoke-6"></div>
                      <div className="spoke spoke-7"></div>
                      <div className="spoke spoke-8"></div>
                      <div className="spoke spoke-9"></div>
                      <div className="spoke spoke-10"></div>
                      <div className="spoke spoke-11"></div>
                      <div className="spoke spoke-12"></div>
                      <div className="spoke spoke-13"></div>
                      <div className="spoke spoke-14"></div>
                      <div className="spoke spoke-15"></div>
                      <div className="spoke spoke-16"></div>
                      <div className="spoke spoke-17"></div>
                      <div className="spoke spoke-18"></div>
                      <div className="spoke spoke-19"></div>
                      <div className="spoke spoke-20"></div>
                      <div className="spoke spoke-21"></div>
                      <div className="spoke spoke-22"></div>
                      <div className="spoke spoke-23"></div>
                      <div className="spoke spoke-24"></div>
                    </div>
                  </div>
                </div>
                <div className="flag-green"></div>
              </div>
              <div className="train-icon">🚂</div>
            </div>
            <div className="logo-text">
              <h1>भारतीय रेल</h1>
              <span className="logo-subtitle">Indian Railways</span>
              <span className="logo-subtitle">Dashboard System</span>
            </div>
          </div>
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