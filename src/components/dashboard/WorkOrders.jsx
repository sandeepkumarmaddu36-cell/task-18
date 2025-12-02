import React, { useState } from 'react';
import './WorkOrders.css';

const WorkOrders = () => {
  const [workOrders, setWorkOrders] = useState([
    {
      id: 'WO-2023-001',
      title: 'Platform 3 Escalator Maintenance',
      description: 'Repair malfunctioning escalator at Platform 3, Mumbai Central',
      priority: 'High',
      status: 'In Progress',
      assignedTo: 'Maintenance Team A',
      createdDate: '2023-10-01',
      dueDate: '2023-10-03',
      category: 'Maintenance'
    },
    {
      id: 'WO-2023-002',
      title: 'Signal System Update',
      description: 'Update signal control system at Vijayawada Junction',
      priority: 'Medium',
      status: 'Pending',
      assignedTo: 'Signal Team',
      createdDate: '2023-10-01',
      dueDate: '2023-10-05',
      category: 'Technical'
    },
    {
      id: 'WO-2023-003',
      title: 'Passenger Information Display Repair',
      description: 'Fix LED display screen at Chennai Central information desk',
      priority: 'Low',
      status: 'Completed',
      assignedTo: 'IT Support',
      createdDate: '2023-09-28',
      dueDate: '2023-10-01',
      category: 'IT'
    },
    {
      id: 'WO-2023-004',
      title: 'Track Inspection - Section 45',
      description: 'Conduct routine track inspection between Kanpur and Lucknow',
      priority: 'High',
      status: 'Scheduled',
      assignedTo: 'Track Inspection Team',
      createdDate: '2023-10-01',
      dueDate: '2023-10-02',
      category: 'Safety'
    },
    {
      id: 'WO-2023-005',
      title: 'Cleanliness Drive - Waiting Area',
      description: 'Deep cleaning of waiting area at Delhi Junction',
      priority: 'Medium',
      status: 'In Progress',
      assignedTo: 'Housekeeping Staff',
      createdDate: '2023-09-30',
      dueDate: '2023-10-02',
      category: 'Housekeeping'
    }
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newWorkOrder, setNewWorkOrder] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    category: 'Maintenance',
    assignedTo: '',
    dueDate: ''
  });

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed': return '#10b981';
      case 'in progress': return '#f59e0b';
      case 'pending': return '#ef4444';
      case 'scheduled': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const updateWorkOrderStatus = (id, newStatus) => {
    setWorkOrders(orders =>
      orders.map(order =>
        order.id === id ? { ...order, status: newStatus } : order
      )
    );
  };

  const generateWorkOrder = () => {
    const id = `WO-2023-${String(workOrders.length + 1).padStart(3, '0')}`;
    const workOrder = {
      id,
      title: newWorkOrder.title,
      description: newWorkOrder.description,
      priority: newWorkOrder.priority,
      status: 'Pending',
      assignedTo: newWorkOrder.assignedTo,
      createdDate: new Date().toISOString().split('T')[0],
      dueDate: newWorkOrder.dueDate,
      category: newWorkOrder.category
    };

    setWorkOrders([workOrder, ...workOrders]);
    setNewWorkOrder({
      title: '',
      description: '',
      priority: 'Medium',
      category: 'Maintenance',
      assignedTo: '',
      dueDate: ''
    });
    setShowCreateForm(false);
  };

  return (
    <div className="work-orders">
      <div className="work-orders-header">
        <h2>Work Orders Management</h2>
        <button
          className="generate-btn"
          onClick={() => setShowCreateForm(!showCreateForm)}
        >
          <span>📋</span> Generate Work Order
        </button>
      </div>

      {showCreateForm && (
        <div className="create-form">
          <h3>Create New Work Order</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                value={newWorkOrder.title}
                onChange={(e) => setNewWorkOrder({...newWorkOrder, title: e.target.value})}
                placeholder="Enter work order title"
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={newWorkOrder.description}
                onChange={(e) => setNewWorkOrder({...newWorkOrder, description: e.target.value})}
                placeholder="Enter detailed description"
                rows="3"
              />
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select
                value={newWorkOrder.priority}
                onChange={(e) => setNewWorkOrder({...newWorkOrder, priority: e.target.value})}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div className="form-group">
              <label>Category</label>
              <select
                value={newWorkOrder.category}
                onChange={(e) => setNewWorkOrder({...newWorkOrder, category: e.target.value})}
              >
                <option value="Maintenance">Maintenance</option>
                <option value="Technical">Technical</option>
                <option value="IT">IT</option>
                <option value="Safety">Safety</option>
                <option value="Housekeeping">Housekeeping</option>
              </select>
            </div>
            <div className="form-group">
              <label>Assigned To</label>
              <input
                type="text"
                value={newWorkOrder.assignedTo}
                onChange={(e) => setNewWorkOrder({...newWorkOrder, assignedTo: e.target.value})}
                placeholder="Enter team/person name"
              />
            </div>
            <div className="form-group">
              <label>Due Date</label>
              <input
                type="date"
                value={newWorkOrder.dueDate}
                onChange={(e) => setNewWorkOrder({...newWorkOrder, dueDate: e.target.value})}
              />
            </div>
          </div>
          <div className="form-actions">
            <button className="cancel-btn" onClick={() => setShowCreateForm(false)}>
              Cancel
            </button>
            <button className="submit-btn" onClick={generateWorkOrder}>
              Generate Work Order
            </button>
          </div>
        </div>
      )}

      <div className="work-orders-stats">
        <div className="stat-card">
          <h4>Total Work Orders</h4>
          <span className="stat-value">{workOrders.length}</span>
        </div>
        <div className="stat-card">
          <h4>In Progress</h4>
          <span className="stat-value">
            {workOrders.filter(wo => wo.status === 'In Progress').length}
          </span>
        </div>
        <div className="stat-card">
          <h4>Completed</h4>
          <span className="stat-value">
            {workOrders.filter(wo => wo.status === 'Completed').length}
          </span>
        </div>
        <div className="stat-card">
          <h4>Pending</h4>
          <span className="stat-value">
            {workOrders.filter(wo => wo.status === 'Pending').length}
          </span>
        </div>
      </div>

      <div className="work-orders-table">
        <div className="table-header">
          <span>Work Order ID</span>
          <span>Title</span>
          <span>Priority</span>
          <span>Status</span>
          <span>Assigned To</span>
          <span>Due Date</span>
          <span>Actions</span>
        </div>
        <div className="table-body">
          {workOrders.map((order) => (
            <div key={order.id} className="work-order-row">
              <div className="work-order-id">{order.id}</div>
              <div className="work-order-info">
                <h4>{order.title}</h4>
                <p>{order.description}</p>
                <span className="category">{order.category}</span>
              </div>
              <div className="work-order-priority">
                <span
                  className="priority-badge"
                  style={{ backgroundColor: getPriorityColor(order.priority) }}
                >
                  {order.priority}
                </span>
              </div>
              <div className="work-order-status">
                <span
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(order.status) }}
                >
                  {order.status}
                </span>
              </div>
              <div className="work-order-assigned">{order.assignedTo}</div>
              <div className="work-order-due">{order.dueDate}</div>
              <div className="work-order-actions">
                <select
                  value={order.status}
                  onChange={(e) => updateWorkOrderStatus(order.id, e.target.value)}
                  className="status-select"
                >
                  <option value="Pending">Pending</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
                <button className="update-btn">
                  <span>🔄</span> Update Status
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkOrders;
