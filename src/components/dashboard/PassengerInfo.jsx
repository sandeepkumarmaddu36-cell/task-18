import React, { useState } from 'react';
import './PassengerInfo.css';

const PassengerInfo = () => {
  const [passengers, setPassengers] = useState([
    { id: 1, name: 'John Doe', ticketNo: 'TK123456', trainNo: '12501', destination: 'Delhi', status: 'Boarded' },
    { id: 2, name: 'Jane Smith', ticketNo: 'TK123457', trainNo: '12501', destination: 'Delhi', status: 'Waiting' },
    { id: 3, name: 'Bob Johnson', ticketNo: 'TK123458', trainNo: '12502', destination: 'Mumbai', status: 'Boarded' },
    { id: 4, name: 'Alice Brown', ticketNo: 'TK123459', trainNo: '12502', destination: 'Mumbai', status: 'Checked In' },
    { id: 5, name: 'Rajesh Kumar', ticketNo: 'TK123460', trainNo: '12503', destination: 'Chennai', status: 'Boarded' },
    { id: 6, name: 'Priya Sharma', ticketNo: 'TK123461', trainNo: '12504', destination: 'Kolkata', status: 'Waiting' },
    { id: 7, name: 'Amit Patel', ticketNo: 'TK123462', trainNo: '12505', destination: 'Pune', status: 'Checked In' },
    { id: 8, name: 'Sneha Reddy', ticketNo: 'TK123463', trainNo: '12506', destination: 'Hyderabad', status: 'Boarded' },
  ]);

  return (
    <div className="passenger-info">
      <div className="section-header">
        <h2>Passenger Information</h2>
        <div className="search-filter">
          <input type="text" placeholder="Search passengers..." className="search-input" />
          <select className="filter-select">
            <option value="all">All Status</option>
            <option value="waiting">Waiting</option>
            <option value="checked-in">Checked In</option>
            <option value="boarded">Boarded</option>
          </select>
        </div>
      </div>

      <div className="passenger-table-container">
        <table className="passenger-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Ticket No</th>
              <th>Train No</th>
              <th>Destination</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {passengers.map(passenger => (
              <tr key={passenger.id}>
                <td>{passenger.name}</td>
                <td>{passenger.ticketNo}</td>
                <td>{passenger.trainNo}</td>
                <td>{passenger.destination}</td>
                <td>
                  <span className={`status-badge status-${passenger.status.toLowerCase().replace(' ', '-')}`}>
                    {passenger.status}
                  </span>
                </td>
                <td>
                  <button className="action-btn">View Details</button>
                  <button className="action-btn">Contact</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PassengerInfo;
