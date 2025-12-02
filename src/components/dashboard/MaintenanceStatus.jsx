import React, { useState } from 'react';
import './MaintenanceStatus.css';

const MaintenanceStatus = () => {
  const [maintenanceItems, setMaintenanceItems] = useState([
    { id: 1, item: 'Platform 2 Lighting', status: 'In Progress', priority: 'High', assignedTo: 'Maintenance Team A', eta: '2 hours' },
    { id: 2, item: 'Ticket Machine 5', status: 'Completed', priority: 'Medium', assignedTo: 'Tech Support', eta: 'Done' },
    { id: 3, item: 'Elevator 1', status: 'Scheduled', priority: 'High', assignedTo: 'Maintenance Team B', eta: 'Tomorrow' },
    { id: 4, item: 'Security Camera 7', status: 'Pending', priority: 'Low', assignedTo: 'Security Team', eta: 'Next Week' },
  ]);

  return (
    <div className="maintenance-status">
      <div className="section-header">
        <h2>Maintenance Status</h2>
        <button className="btn-primary">Report Issue</button>
      </div>

      <div className="maintenance-table-container">
        <table className="maintenance-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Assigned To</th>
              <th>ETA</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {maintenanceItems.map(item => (
              <tr key={item.id}>
                <td>{item.item}</td>
                <td>
                  <span className={`status-badge status-${item.status.toLowerCase().replace(' ', '-')}`}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <span className={`priority-badge priority-${item.priority.toLowerCase()}`}>
                    {item.priority}
                  </span>
                </td>
                <td>{item.assignedTo}</td>
                <td>{item.eta}</td>
                <td>
                  <button className="action-btn">Update</button>
                  <button className="action-btn">Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MaintenanceStatus;
