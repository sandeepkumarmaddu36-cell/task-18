// src/components/dashboard/EmployeeManagement.jsx
import React, { useState } from 'react';
import './EmployeeManagement.css';

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([
    { id: 1, name: 'Ravi Sharma', role: 'Ticket Collector', department: 'Ticketing', shift: 'Morning (6AM-2PM)', status: 'Active', contact: '9876543210' },
    { id: 2, name: 'Priya Patel', role: 'Platform Inspector', department: 'Operations', shift: 'Evening (2PM-10PM)', status: 'Active', contact: '9876543211' },
    { id: 3, name: 'Amit Kumar', role: 'Driver', department: 'Locomotive', shift: 'Night (10PM-6AM)', status: 'On Leave', contact: '9876543212' },
    { id: 4, name: 'Sneha Reddy', role: 'Station Manager', department: 'Administration', shift: 'Morning (6AM-2PM)', status: 'Active', contact: '9876543213' },
    { id: 5, name: 'Vikram Singh', role: 'Security Guard', department: 'Security', shift: 'Evening (2PM-10PM)', status: 'Active', contact: '9876543214' },
    { id: 6, name: 'Anjali Mehta', role: 'Cleaner', department: 'Housekeeping', shift: 'Morning (6AM-2PM)', status: 'On Duty', contact: '9876543215' }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    role: '',
    department: '',
    shift: '',
    contact: ''
  });

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddEmployee = (e) => {
    e.preventDefault();
    const newEmp = {
      id: employees.length + 1,
      ...newEmployee,
      status: 'Active'
    };
    setEmployees([...employees, newEmp]);
    setNewEmployee({ name: '', role: '', department: '', shift: '', contact: '' });
    setShowAddForm(false);
  };

  const handleStatusChange = (id, newStatus) => {
    setEmployees(employees.map(emp =>
      emp.id === id ? { ...emp, status: newStatus } : emp
    ));
  };

  return (
    <div className="employee-management">
      <div className="employee-header">
        <h2>Employee Management</h2>
        <div className="employee-actions">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search employees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>
          <button className="btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
            + Add Employee
          </button>
        </div>
      </div>

      {showAddForm && (
        <div className="add-employee-form">
          <h3>Add New Employee</h3>
          <form onSubmit={handleAddEmployee}>
            <div className="form-row">
              <input
                type="text"
                placeholder="Full Name"
                value={newEmployee.name}
                onChange={(e) => setNewEmployee({...newEmployee, name: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Role/Designation"
                value={newEmployee.role}
                onChange={(e) => setNewEmployee({...newEmployee, role: e.target.value})}
                required
              />
            </div>
            <div className="form-row">
              <select
                value={newEmployee.department}
                onChange={(e) => setNewEmployee({...newEmployee, department: e.target.value})}
                required
              >
                <option value="">Select Department</option>
                <option value="Ticketing">Ticketing</option>
                <option value="Operations">Operations</option>
                <option value="Locomotive">Locomotive</option>
                <option value="Security">Security</option>
                <option value="Housekeeping">Housekeeping</option>
                <option value="Administration">Administration</option>
              </select>
              <select
                value={newEmployee.shift}
                onChange={(e) => setNewEmployee({...newEmployee, shift: e.target.value})}
                required
              >
                <option value="">Select Shift</option>
                <option value="Morning (6AM-2PM)">Morning (6AM-2PM)</option>
                <option value="Evening (2PM-10PM)">Evening (2PM-10PM)</option>
                <option value="Night (10PM-6AM)">Night (10PM-6AM)</option>
              </select>
            </div>
            <div className="form-row">
              <input
                type="tel"
                placeholder="Contact Number"
                value={newEmployee.contact}
                onChange={(e) => setNewEmployee({...newEmployee, contact: e.target.value})}
                required
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">Save Employee</button>
              <button type="button" className="btn-secondary" onClick={() => setShowAddForm(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="employee-stats">
        <div className="stat-card">
          <div className="stat-value">{employees.length}</div>
          <div className="stat-label">Total Employees</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{employees.filter(e => e.status === 'Active').length}</div>
          <div className="stat-label">Active Now</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{employees.filter(e => e.shift.includes('Morning')).length}</div>
          <div className="stat-label">Morning Shift</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{employees.filter(e => e.department === 'Operations').length}</div>
          <div className="stat-label">Operations Staff</div>
        </div>
      </div>

      <div className="employees-table-container">
        <table className="employees-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Role</th>
              <th>Department</th>
              <th>Shift</th>
              <th>Status</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((employee) => (
              <tr key={employee.id}>
                <td className="employee-id">EMP{employee.id.toString().padStart(4, '0')}</td>
                <td className="employee-name">
                  <div className="name-avatar">
                    <div className="avatar">{employee.name.charAt(0)}</div>
                    <span>{employee.name}</span>
                  </div>
                </td>
                <td>{employee.role}</td>
                <td>
                  <span className={`dept-badge dept-${employee.department.toLowerCase()}`}>
                    {employee.department}
                  </span>
                </td>
                <td>{employee.shift}</td>
                <td>
                  <div className="status-container">
                    <select
                      value={employee.status}
                      onChange={(e) => handleStatusChange(employee.id, e.target.value)}
                      className={`status-select status-${employee.status.toLowerCase().replace(' ', '-')}`}
                    >
                      <option value="Active">Active</option>
                      <option value="On Duty">On Duty</option>
                      <option value="On Leave">On Leave</option>
                      <option value="Off Duty">Off Duty</option>
                    </select>
                  </div>
                </td>
                <td className="contact-info">
                  <span className="phone-icon">📱</span>
                  {employee.contact}
                </td>
                <td className="employee-actions">
                  <button className="action-btn" title="View Details">👁️</button>
                  <button className="action-btn" title="Edit">✏️</button>
                  <button className="action-btn" title="Send Message">💬</button>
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