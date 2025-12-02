import React, { useState, useEffect } from 'react';
import './SecurityMonitoring.css';

const SecurityMonitoring = () => {
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'Intrusion', location: 'Platform 3', severity: 'High', time: '10:30 AM', status: 'Active' },
    { id: 2, type: 'Suspicious Activity', location: 'Entrance A', severity: 'Medium', time: '10:15 AM', status: 'Resolved' },
    { id: 3, type: 'Camera Malfunction', location: 'Platform 1', severity: 'Low', time: '09:45 AM', status: 'Active' },
    { id: 4, type: 'Unauthorized Access', location: 'Control Room', severity: 'High', time: '09:30 AM', status: 'Resolved' }
  ]);

  const [cameras, setCameras] = useState([
    { id: 1, location: 'Platform 1', status: 'Online', lastActivity: '10:32 AM' },
    { id: 2, location: 'Platform 2', status: 'Online', lastActivity: '10:31 AM' },
    { id: 3, location: 'Platform 3', status: 'Offline', lastActivity: '10:00 AM' },
    { id: 4, location: 'Entrance A', status: 'Online', lastActivity: '10:30 AM' },
    { id: 5, location: 'Entrance B', status: 'Online', lastActivity: '10:29 AM' },
    { id: 6, location: 'Control Room', status: 'Online', lastActivity: '10:32 AM' }
  ]);

  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'High': return 'severity-high';
      case 'Medium': return 'severity-medium';
      case 'Low': return 'severity-low';
      default: return '';
    }
  };

  const getStatusClass = (status) => {
    return status === 'Online' ? 'status-online' : 'status-offline';
  };

  const activeAlerts = alerts.filter(alert => alert.status === 'Active').length;

  return (
    <div className="security-monitoring">
      <h2>Security Monitoring</h2>
      <div className="security-overview">
        <div className="overview-card">
          <h3>Active Alerts</h3>
          <p className="alert-count">{activeAlerts}</p>
        </div>
        <div className="overview-card">
          <h3>Total Cameras</h3>
          <p>{cameras.length}</p>
        </div>
        <div className="overview-card">
          <h3>Online Cameras</h3>
          <p>{cameras.filter(cam => cam.status === 'Online').length}</p>
        </div>
      </div>
      <div className="security-content">
        <div className="alerts-section">
          <h3>Security Alerts</h3>
          <div className="alerts-list">
            {alerts.map(alert => (
              <div key={alert.id} className="alert-item">
                <div className="alert-info">
                  <span className={`severity-badge ${getSeverityClass(alert.severity)}`}>
                    {alert.severity}
                  </span>
                  <span className="alert-type">{alert.type}</span>
                  <span className="alert-location">{alert.location}</span>
                </div>
                <div className="alert-meta">
                  <span className="alert-time">{alert.time}</span>
                  <span className={`alert-status ${alert.status.toLowerCase()}`}>
                    {alert.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="cameras-section">
          <h3>Camera Status</h3>
          <div className="cameras-grid">
            {cameras.map(camera => (
              <div key={camera.id} className="camera-item">
                <div className="camera-header">
                  <span className="camera-location">{camera.location}</span>
                  <span className={`camera-status ${getStatusClass(camera.status)}`}>
                    {camera.status}
                  </span>
                </div>
                <div className="camera-details">
                  <p>Last Activity: {camera.lastActivity}</p>
                </div>
                <button className="view-camera-btn">View Feed</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityMonitoring;
