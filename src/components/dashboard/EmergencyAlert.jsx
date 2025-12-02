import React, { useState } from 'react';
import './EmergencyAlert.css';

const EmergencyAlert = () => {
  const [alertType, setAlertType] = useState('');
  const [description, setDescription] = useState('');
  const [isActive, setIsActive] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle emergency alert submission
    alert(`Emergency Alert Submitted: ${alertType} - ${description}`);
    setAlertType('');
    setDescription('');
  };

  const toggleAlert = () => {
    setIsActive(!isActive);
  };

  return (
    <div className="emergency-alert">
      <h2>🚨 Emergency Alert System</h2>
      <div className="alert-status">
        <button
          className={`alert-toggle ${isActive ? 'active' : ''}`}
          onClick={toggleAlert}
        >
          {isActive ? 'Deactivate Alert' : 'Activate Emergency Alert'}
        </button>
        <span className={`status-indicator ${isActive ? 'active' : ''}`}>
          Status: {isActive ? 'ACTIVE' : 'INACTIVE'}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="alert-form">
        <div className="form-group">
          <label htmlFor="alertType">Alert Type:</label>
          <select
            id="alertType"
            value={alertType}
            onChange={(e) => setAlertType(e.target.value)}
            required
          >
            <option value="">Select Alert Type</option>
            <option value="Medical Emergency">Medical Emergency</option>
            <option value="Security Threat">Security Threat</option>
            <option value="Technical Failure">Technical Failure</option>
            <option value="Weather Emergency">Weather Emergency</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Provide details about the emergency..."
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Send Alert
        </button>
      </form>

      <div className="recent-alerts">
        <h3>Recent Alerts</h3>
        <ul>
          <li>Medical Emergency - Platform 3, 10:30 AM</li>
          <li>Security Threat - Entrance A, 9:15 AM</li>
        </ul>
      </div>
    </div>
  );
};

export default EmergencyAlert;
