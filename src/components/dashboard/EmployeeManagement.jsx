import React, { useState } from 'react';
import './EmployeeManagement.css';

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([
    { id: 1, name: 'Rajesh Kumar', role: 'Station Master', status: 'On Duty', shift: 'Morning', hoursWorked: 0, tasksCompleted: 0, activityLogs: [] },
    { id: 2, name: 'Priya Sharma', role: 'Ticket Collector', status: 'On Duty', shift: 'Morning', hoursWorked: 0, tasksCompleted: 0, activityLogs: [] },
    { id: 3, name: 'Amit Singh', role: 'Security Guard', status: 'Off Duty', shift: 'Evening', hoursWorked: 0, tasksCompleted: 0, activityLogs: [] },
    { id: 4, name: 'Sunita Patel', role: 'Platform Supervisor', status: 'On Duty', shift: 'Morning', hoursWorked: 0, tasksCompleted: 0, activityLogs: [] },
    { id: 5, name: 'Vikram Joshi', role: 'Train Driver', status: 'On Duty', shift: 'Night', hoursWorked: 8, tasksCompleted: 5, activityLogs: ['Drove train from Station A to B', 'Handled emergency stop'] },
    { id: 6, name: 'Meera Gupta', role: 'Booking Clerk', status: 'On Duty', shift: 'Evening', hoursWorked: 0, tasksCompleted: 0, activityLogs: [] },
    { id: 7, name: 'Suresh Reddy', role: 'Maintenance Engineer', status: 'On Duty', shift: 'Morning', hoursWorked: 0, tasksCompleted: 0, activityLogs: [] },
    { id: 8, name: 'Kavita Nair', role: 'Information Officer', status: 'On Duty', shift: 'Evening', hoursWorked: 0, tasksCompleted: 0, activityLogs: [] },
    { id: 9, name: 'Rohan Mehta', role: 'Porter', status: 'Off Duty', shift: 'Night', hoursWorked: 0, tasksCompleted: 0, activityLogs: [] },
    { id: 10, name: 'Anjali Desai', role: 'Catering Manager', status: 'On Duty', shift: 'Morning', hoursWorked: 0, tasksCompleted: 0, activityLogs: [] },
    { id: 11, name: 'Deepak Verma', role: 'Signal Operator', status: 'On Duty', shift: 'Evening', hoursWorked: 6, tasksCompleted: 3, activityLogs: ['Monitored signals for Train 101', 'Coordinated with drivers'] },
    { id: 12, name: 'Poonam Agarwal', role: 'Housekeeping Supervisor', status: 'On Duty', shift: 'Morning', hoursWorked: 0, tasksCompleted: 0, activityLogs: [] },
    { id: 13, name: 'Arun Kumar', role: 'Track Inspector', status: 'Off Duty', shift: 'Night', hoursWorked: 0, tasksCompleted: 0, activityLogs: [] },
    { id: 14, name: 'Sneha Kapoor', role: 'Customer Service Representative', status: 'On Duty', shift: 'Evening', hoursWorked: 0, tasksCompleted: 0, activityLogs: [] },
    { id: 15, name: 'Manoj Tiwari', role: 'Electrical Technician', status: 'On Duty', shift: 'Morning', hoursWorked: 0, tasksCompleted: 0, activityLogs: [] }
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
                <td>{employee.hoursWorked}</td>
                <td>{employee.tasksCompleted}</td>
                <td>
                  <ul>
                    {employee.activityLogs.map((log, index) => (
                      <li key={index}>{log}</li>
                    ))}
                  </ul>
                </td>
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
