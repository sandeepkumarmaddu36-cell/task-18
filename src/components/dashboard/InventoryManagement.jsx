import React, { useState, useEffect } from 'react';
import './InventoryManagement.css';

const InventoryManagement = () => {
  const [inventory, setInventory] = useState([
    { id: 1, item: 'Tickets', quantity: 5000, status: 'In Stock', lastUpdated: '2023-10-01' },
    { id: 2, item: 'Cleaning Supplies', quantity: 200, status: 'Low Stock', lastUpdated: '2023-09-28' },
    { id: 3, item: 'Safety Equipment', quantity: 150, status: 'In Stock', lastUpdated: '2023-09-30' },
    { id: 4, item: 'Food Items', quantity: 300, status: 'In Stock', lastUpdated: '2023-10-02' },
    { id: 5, item: 'Maintenance Tools', quantity: 50, status: 'Low Stock', lastUpdated: '2023-09-25' }
  ]);

  const [filter, setFilter] = useState('all');

  const filteredInventory = inventory.filter(item => {
    if (filter === 'all') return true;
    return item.status.toLowerCase() === filter;
  });

  const getStatusClass = (status) => {
    switch (status) {
      case 'In Stock': return 'status-in-stock';
      case 'Low Stock': return 'status-low-stock';
      case 'Out of Stock': return 'status-out-of-stock';
      default: return '';
    }
  };

  return (
    <div className="inventory-management">
      <h2>Inventory Management</h2>
      <div className="inventory-controls">
        <div className="filter-buttons">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            All Items
          </button>
          <button
            className={filter === 'in stock' ? 'active' : ''}
            onClick={() => setFilter('in stock')}
          >
            In Stock
          </button>
          <button
            className={filter === 'low stock' ? 'active' : ''}
            onClick={() => setFilter('low stock')}
          >
            Low Stock
          </button>
        </div>
        <button className="add-item-btn">Add New Item</button>
      </div>
      <div className="inventory-table">
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Quantity</th>
              <th>Status</th>
              <th>Last Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInventory.map(item => (
              <tr key={item.id}>
                <td>{item.item}</td>
                <td>{item.quantity}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(item.status)}`}>
                    {item.status}
                  </span>
                </td>
                <td>{item.lastUpdated}</td>
                <td>
                  <button className="edit-btn">Edit</button>
                  <button className="delete-btn">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="inventory-summary">
        <div className="summary-card">
          <h3>Total Items</h3>
          <p>{inventory.length}</p>
        </div>
        <div className="summary-card">
          <h3>Low Stock Items</h3>
          <p>{inventory.filter(item => item.status === 'Low Stock').length}</p>
        </div>
        <div className="summary-card">
          <h3>In Stock Items</h3>
          <p>{inventory.filter(item => item.status === 'In Stock').length}</p>
        </div>
      </div>
    </div>
  );
};

export default InventoryManagement;
