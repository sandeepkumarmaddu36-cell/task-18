// src/components/dashboard/MaintenanceStatus.jsx
import React, { useState } from 'react';
import './MaintenanceStatus.css';

const MaintenanceStatus = () => {
  const [maintenanceTasks, setMaintenanceTasks] = useState([
    { id: 1, equipment: 'Escalator - Platform 1', type: 'Electrical', 
      priority: 'High', status: 'In Progress', assignedTo: 'Ravi Kumar', 
      startDate: '2024-02-20', estCompletion: '2024-02-21', issues: 2 },
    { id: 2, equipment: 'Water Purifier - Waiting Hall', type: 'Plumbing', 
      priority: 'Medium', status: 'Scheduled', assignedTo: 'Suresh Patel', 
      startDate: '2024-02-22', estCompletion: '2024-02-22', issues: 1 },
    { id: 3, equipment: 'Ticket Vending Machine', type: 'Electronics', 
      priority: 'High', status: 'Pending', assignedTo: 'Amit Sharma', 
      startDate: '2024-02-19', estCompletion: '2024-02-20', issues: 3 },
    { id: 4, equipment: 'Platform Lighting - P2 & P3', type: 'Electrical', 
      priority: 'Low', status: 'Completed', assignedTo: 'Vikram Singh', 
      startDate: '2024-02-18', estCompletion: '2024-02-19', issues: 0 },
    { id: 5, equipment: 'Public Address System', type: 'Electronics', 
      priority: 'High', status: 'In Progress', assignedTo: 'Rajesh Nair', 
      startDate: '2024-02-20', estCompletion: '2024-02-21', issues: 4 },
    { id: 6, equipment: 'Restroom Facilities', type: 'Civil', 
      priority: 'Medium', status: 'Scheduled', assignedTo: 'Anil Gupta', 
      startDate: '2024-02-23', estCompletion: '2024-02-24', issues: 2 }
  ]);

  const [newTask, setNewTask] = useState({
    equipment: '',
    type: '',
    priority: 'Medium',
    assignedTo: ''
  });

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return '#ef4444';
      case 'Medium': return '#f59e0b';
      case 'Low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return '#10b981';
      case 'In Progress': return '#3b82f6';
      case 'Scheduled': return '#8b5cf6';
      case 'Pending': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const MaintenanceOverview = () => {
    const stats = {
      total: maintenanceTasks.length,
      inProgress: maintenanceTasks.filter(t => t.status === 'In Progress').length,
      completed: maintenanceTasks.filter(t => t.status === 'Completed').length,
      highPriority: maintenanceTasks.filter(t => t.priority === 'High').length
    };

    return (
      <div className="maintenance-overview">
        <div className="maintenance-stat-card">
          <div className="stat-icon">🔧</div>
          <div className="stat-content">
            <h3>Total Maintenance Tasks</h3>
            <div className="stat-value">{stats.total}</div>
          </div>
        </div>
        
        <div className="maintenance-stats-grid">
          <div className="stat-mini in-progress">
            <div className="stat-label">In Progress</div>
            <div className="stat-number">{stats.inProgress}</div>
          </div>
          <div className="stat-mini completed">
            <div className="stat-label">Completed</div>
            <div className="stat-number">{stats.completed}</div>
          </div>
          <div className="stat-mini high-priority">
            <div className="stat-label">High Priority</div>
            <div className="stat-number">{stats.highPriority}</div>
          </div>
        </div>

        <div className="maintenance-chart">
          <h4>Task Distribution</h4>
          <div className="chart-bars">
            {['Electrical', 'Electronics', 'Plumbing', 'Civil'].map(type => {
              const count = maintenanceTasks.filter(t => t.type === type).length;
              return (
                <div key={type} className="chart-bar">
                  <div className="bar-label">{type}</div>
                  <div className="bar-container">
                    <div 
                      className="bar-fill" 
                      style={{ 
                        width: `${(count / maintenanceTasks.length) * 100}%`,
                        backgroundColor: type === 'Electrical' ? '#4f46e5' :
                                       type === 'Electronics' ? '#8b5cf6' :
                                       type === 'Plumbing' ? '#3b82f6' : '#10b981'
                      }}
                    >
                      <span className="bar-count">{count}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const AddTaskForm = () => (
    <div className="add-task-form">
      <h3>Add New Maintenance Task</h3>
      <div className="form-grid">
        <input
          type="text"
          placeholder="Equipment Name"
          value={newTask.equipment}
          onChange={(e) => setNewTask({...newTask, equipment: e.target.value})}
        />
        <select
          value={newTask.type}
          onChange={(e) => setNewTask({...newTask, type: e.target.value})}
        >
          <option value="">Select Type</option>
          <option value="Electrical">Electrical</option>
          <option value="Electronics">Electronics</option>
          <option value="Plumbing">Plumbing</option>
          <option value="Civil">Civil</option>
          <option value="Mechanical">Mechanical</option>
        </select>
        <select
          value={newTask.priority}
          onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>
        <input
          type="text"
          placeholder="Assign to (Engineer Name)"
          value={newTask.assignedTo}
          onChange={(e) => setNewTask({...newTask, assignedTo: e.target.value})}
        />
        <button 
          className="btn-primary"
          onClick={() => {
            if (newTask.equipment && newTask.type && newTask.assignedTo) {
              const task = {
                id: maintenanceTasks.length + 1,
                ...newTask,
                status: 'Scheduled',
                startDate: new Date().toISOString().split('T')[0],
                estCompletion: new Date(Date.now() + 86400000).toISOString().split('T')[0],
                issues: 0
              };
              setMaintenanceTasks([...maintenanceTasks, task]);
              setNewTask({ equipment: '', type: '', priority: 'Medium', assignedTo: '' });
            }
          }}
        >
          Add Task
        </button>
      </div>
    </div>
  );

  return (
    <div className="maintenance-status">
      <div className="section-header">
        <h2>Maintenance & Facility Management</h2>
        <div className="header-actions">
          <button className="btn-secondary">📋 Generate Work Order</button>
          <button className="btn-primary">🔄 Update Status</button>
        </div>
      </div>

      <MaintenanceOverview />
      <AddTaskForm />

      <div className="maintenance-table-container">
        <table className="maintenance-table">
          <thead>
            <tr>
              <th>Task ID</th>
              <th>Equipment</th>
              <th>Type</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Assigned To</th>
              <th>Start Date</th>
              <th>Est. Completion</th>
              <th>Issues</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {maintenanceTasks.map((task) => (
              <tr key={task.id}>
                <td className="task-id">TASK-{task.id.toString().padStart(3, '0')}</td>
                <td className="equipment-name">
                  <div className="equipment-icon">
                    {task.type === 'Electrical' ? '⚡' :
                     task.type === 'Electronics' ? '💻' :
                     task.type === 'Plumbing' ? '🚰' : '🏗️'}
                  </div>
                  {task.equipment}
                </td>
                <td>
                  <span className="type-badge">{task.type}</span>
                </td>
                <td>
                  <span 
                    className="priority-badge"
                    style={{ backgroundColor: getPriorityColor(task.priority) }}
                  >
                    {task.priority}
                  </span>
                </td>
                <td>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(task.status) }}
                  >
                    {task.status}
                  </span>
                </td>
                <td className="assigned-to">
                  <div className="assignee">
                    <div className="avatar-sm">{task.assignedTo.charAt(0)}</div>
                    {task.assignedTo}
                  </div>
                </td>
                <td>{task.startDate}</td>
                <td>{task.estCompletion}</td>
                <td>
                  <div className="issues-count">
                    {task.issues > 0 ? (
                      <span className="issues-badge">{task.issues} issues</span>
                    ) : (
                      <span className="no-issues">✓</span>
                    )}
                  </div>
                </td>
                <td className="task-actions">
                  <button className="action-btn" title="Update Status">📝</button>
                  <button className="action-btn" title="View Details">👁️</button>
                  <button className="action-btn" title="Add Note">📎</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="maintenance-alerts">
        <h3>⚠️ Urgent Maintenance Required</h3>
        <div className="alerts-list">
          {maintenanceTasks
            .filter(task => task.priority === 'High' && task.status !== 'Completed')
            .map(task => (
              <div key={task.id} className="alert-card">
                <div className="alert-icon">🚨</div>
                <div className="alert-content">
                  <h4>{task.equipment}</h4>
                  <p>Priority: High | Status: {task.status} | Assigned to: {task.assignedTo}</p>
                </div>
                <button className="alert-action">Take Action</button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default MaintenanceStatus;