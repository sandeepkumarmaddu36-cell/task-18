// src/components/dashboard/StatsOverview.jsx
import React, { useState, useEffect } from 'react';
import './StatsOverview.css';

const StatsOverview = () => {
  const [stats, setStats] = useState({
    totalTrains: 45,
    onTimeTrains: 38,
    delayedTrains: 7,
    totalPassengers: 12560,
    staffOnDuty: 127,
    platformOccupancy: 85
  });

  const StatCard = ({ title, value, change, icon, color }) => (
    <div className="stat-card">
      <div className="stat-icon" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div className="stat-content">
        <h3>{title}</h3>
        <div className="stat-value">{value}</div>
        {change && (
          <div className={`stat-change ${change >= 0 ? 'positive' : 'negative'}`}>
            {change >= 0 ? '↗' : '↘'} {Math.abs(change)}%
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="stats-overview">
      <div className="section-header">
        <h2>Station Overview</h2>
        <div className="time-filter">
          <select defaultValue="today">
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard 
          title="Total Trains" 
          value={stats.totalTrains} 
          icon="🚂"
          color="#4f46e5"
          change={2}
        />
        <StatCard 
          title="On Time Trains" 
          value={stats.onTimeTrains} 
          icon="✅"
          color="#10b981"
          change={5}
        />
        <StatCard 
          title="Delayed Trains" 
          value={stats.delayedTrains} 
          icon="⚠️"
          color="#f59e0b"
          change={-1}
        />
        <StatCard 
          title="Total Passengers" 
          value={stats.totalPassengers.toLocaleString()} 
          icon="👥"
          color="#8b5cf6"
          change={12}
        />
        <StatCard 
          title="Staff on Duty" 
          value={stats.staffOnDuty} 
          icon="👮"
          color="#3b82f6"
          change={0}
        />
        <StatCard 
          title="Platform Occupancy" 
          value={`${stats.platformOccupancy}%`} 
          icon="📍"
          color="#ef4444"
          change={3}
        />
      </div>
    </div>
  );
};

export default StatsOverview;