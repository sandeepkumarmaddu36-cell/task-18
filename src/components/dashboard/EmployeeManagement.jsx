import React, { useState } from 'react';
import './EmployeeManagement.css';

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([
    { id: 1, name: 'Rajesh Kumar', role: 'Station Master', status: 'On Duty', shift: 'Morning' },
    { id: 2, name: 'Priya Sharma', role: 'Ticket Collector', status: 'On Duty', shift: 'Morning' },
    { id: 3, name: 'Amit Singh', role: 'Security Guard', status: 'Off Duty', shift: 'Evening' },
    { id: 4, name: 'Sunita Patel', role: 'Platform Supervisor', status: 'On Duty', shift: 'Morning' },
  ]);

  return (
    <div className="employee-management">
      <div className="section-header">
        <h2>Employee Management</h2>
        <button className="btn-primary">Add Employee</button>
      </div>

      <div className="employee-table-container">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Status</th>
              <th>Shift</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(employee => (
              <tr key={employee.id}>
                <td>{employee.name}</td>
                <td>{employee.role}</td>
                <td>
                  <span className={`status-badge ${employee.status === 'On Duty' ? 'status-active' : 'status-inactive'}`}>
                    {employee.status}
                  </span>
                </td>
                <td>{employee.shift}</td>
                <td>
                  <button className="action-btn">Edit</button>
                  <button className="action-btn">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeManagement;
