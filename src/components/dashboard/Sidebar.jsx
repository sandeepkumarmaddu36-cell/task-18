// src/components/dashboard/Sidebar.jsx
import React from 'react';
import './Sidebar.css';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'overview', label: 'Dashboard', icon: '📊' },
    { id: 'schedule', label: 'Train Schedule', icon: '🚂' },
    { id: 'employees', label: 'Employees', icon: '👥' },
    { id: 'passengers', label: 'Passengers', icon: '👨‍👩‍👧‍👦' },
    { id: 'announcements', label: 'Announcements', icon: '📢' },
    { id: 'maintenance', label: 'Maintenance', icon: '🔧' },
    { id: 'reports', label: 'Reports', icon: '📈' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <button className="quick-action-btn" onClick={() => setActiveTab('emergency')}>
          <span>🚨</span> Emergency Alert
        </button>
        <button className="quick-action-btn" onClick={() => setActiveTab('create-report')}>
          <span>📝</span> Create Report
        </button>
        <button className="quick-action-btn" onClick={() => setActiveTab('duty-roster')}>
          <span>📋</span> Duty Roster
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;