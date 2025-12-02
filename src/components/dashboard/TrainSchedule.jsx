// src/components/dashboard/TrainSchedule.jsx
import React, { useState } from 'react';
import './TrainSchedule.css';

const TrainSchedule = () => {
  const [trains, setTrains] = useState([
    { id: 1, number: '12009', name: 'Shatabdi Express', from: 'Mumbai', to: 'Ahmedabad',
      scheduled: '14:30', actual: '14:25', status: 'On Time', platform: 3 },
    { id: 2, number: '12951', name: 'Rajdhani Express', from: 'Delhi', to: 'Mumbai',
      scheduled: '15:45', actual: '16:10', status: 'Delayed', platform: 1, delay: '25 min' },
    { id: 3, number: '11077', name: 'Jhelum Express', from: 'Pune', to: 'Delhi',
      scheduled: '16:20', actual: '16:20', status: 'On Time', platform: 5 },
    { id: 4, number: '12137', name: 'Punjab Mail', from: 'Mumbai', to: 'Amritsar',
      scheduled: '17:10', actual: '17:30', status: 'Delayed', platform: 2, delay: '20 min' },
    { id: 5, number: '12289', name: 'Duronto Express', from: 'Bangalore', to: 'Delhi',
      scheduled: '18:05', actual: '18:05', status: 'On Time', platform: 4 },
    { id: 6, number: '12627', name: 'Karnataka Express', from: 'Bangalore', to: 'Delhi',
      scheduled: '19:15', actual: '19:15', status: 'On Time', platform: 6 },
    { id: 7, number: '12511', name: 'Rapti Sagar Express', from: 'Lucknow', to: 'Amritsar',
      scheduled: '20:30', actual: '20:45', status: 'Delayed', platform: 7, delay: '15 min' },
    { id: 8, number: '12301', name: 'Howrah Rajdhani', from: 'Howrah', to: 'Delhi',
      scheduled: '21:00', actual: '21:00', status: 'On Time', platform: 8 },
    { id: 9, number: '12423', name: 'Dibrugarh Rajdhani', from: 'Dibrugarh', to: 'Delhi',
      scheduled: '22:15', actual: '22:30', status: 'Delayed', platform: 9, delay: '15 min' },
    { id: 10, number: '12859', name: 'Gitanjali Express', from: 'Mumbai', to: 'Howrah',
      scheduled: '23:00', actual: '23:00', status: 'On Time', platform: 10 },
    { id: 11, number: '13007', name: 'Udyan Abha Toofan Express', from: 'Howrah', to: 'Sri Ganganagar',
      scheduled: '06:00', actual: '06:00', status: 'On Time', platform: 1 },
    { id: 12, number: '13185', name: 'Ganga Sagar Express', from: 'Jaynagar', to: 'Sealdah',
      scheduled: '07:30', actual: '07:45', status: 'Delayed', platform: 2, delay: '15 min' },
    { id: 13, number: '14037', name: 'Pathankot Express', from: 'Delhi', to: 'Pathankot',
      scheduled: '08:45', actual: '08:45', status: 'On Time', platform: 3 },
    { id: 14, number: '15011', name: 'Lucknow Junction - Chandigarh Express', from: 'Lucknow', to: 'Chandigarh',
      scheduled: '09:20', actual: '09:35', status: 'Delayed', platform: 4, delay: '15 min' },
    { id: 15, number: '16031', name: 'Andaman Express', from: 'Chennai', to: 'Jammu Tawi',
      scheduled: '10:10', actual: '10:10', status: 'On Time', platform: 5 }
  ]);

  const getStatusClass = (status) => {
    switch(status) {
      case 'On Time': return 'status-ontime';
      case 'Delayed': return 'status-delayed';
      case 'Cancelled': return 'status-cancelled';
      case 'Arrived': return 'status-arrived';
      default: return '';
    }
  };

  return (
    <div className="train-schedule">
      <div className="schedule-header">
        <h2>Train Schedule - Today</h2>
        <div className="schedule-actions">
          <button className="btn-primary">Add New Train</button>
          <button className="btn-secondary">Filter</button>
        </div>
      </div>

      <div className="schedule-table-container">
        <table className="schedule-table">
          <thead>
            <tr>
              <th>Train No.</th>
              <th>Train Name</th>
              <th>Route</th>
              <th>Scheduled</th>
              <th>Actual</th>
              <th>Status</th>
              <th>Platform</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {trains.map((train) => (
              <tr key={train.id}>
                <td className="train-number">{train.number}</td>
                <td className="train-name">{train.name}</td>
                <td className="train-route">
                  <div>{train.from} → {train.to}</div>
                </td>
                <td className="train-time">{train.scheduled}</td>
                <td className="train-time">
                  {train.actual}
                  {train.delay && <span className="delay-badge">+{train.delay}</span>}
                </td>
                <td>
                  <span className={`status-badge ${getStatusClass(train.status)}`}>
                    {train.status}
                  </span>
                </td>
                <td>
                  <span className="platform-badge">Platform {train.platform}</span>
                </td>
                <td className="train-actions">
                  <button className="action-btn" title="Update Status">✏️</button>
                  <button className="action-btn" title="View Details">👁️</button>
                  <button className="action-btn" title="Make Announcement">📢</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TrainSchedule;