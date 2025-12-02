import React, { useState } from 'react';
import './DutyRoster.css';

const DutyRoster = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [shifts, setShifts] = useState([
    { id: 1, time: '06:00 - 14:00', employee: 'Rajesh Kumar', role: 'Station Master' },
    { id: 2, time: '14:00 - 22:00', employee: 'Priya Sharma', role: 'Ticket Collector' },
    { id: 3, time: '22:00 - 06:00', employee: 'Amit Singh', role: 'Security Guard' }
  ]);

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    // In a real app, this would fetch roster data for the selected date
  };

  const handleAssignShift = (shiftId) => {
    // Handle shift assignment logic
    alert(`Assign shift ${shiftId}`);
  };

  return (
    <div className="duty-roster">
      <h2>📋 Duty Roster</h2>
      <div className="roster-controls">
        <div className="date-selector">
          <label htmlFor="roster-date">Select Date:</label>
          <input
            type="date"
            id="roster-date"
            value={selectedDate}
            onChange={handleDateChange}
          />
        </div>
        <button className="generate-btn">Generate Roster</button>
      </div>

      <div className="shifts-table">
        <h3>Shifts for {new Date(selectedDate).toLocaleDateString()}</h3>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Employee</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {shifts.map((shift) => (
              <tr key={shift.id}>
                <td>{shift.time}</td>
                <td>{shift.employee}</td>
                <td>{shift.role}</td>
                <td>
                  <button
                    className="assign-btn"
                    onClick={() => handleAssignShift(shift.id)}
                  >
                    Reassign
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="roster-summary">
        <h3>Roster Summary</h3>
        <div className="summary-stats">
          <div className="stat">
            <span className="stat-label">Total Shifts:</span>
            <span className="stat-value">{shifts.length}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Staff on Duty:</span>
            <span className="stat-value">{shifts.length}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Coverage:</span>
            <span className="stat-value">100%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DutyRoster;
