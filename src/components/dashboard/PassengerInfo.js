// src/components/dashboard/PassengerInfo.jsx
import React, { useState } from 'react';
import './PassengerInfo.css';

const PassengerInfo = () => {
  const [passengerData, setPassengerData] = useState({
    totalToday: 2450,
    waitingList: 120,
    confirmed: 1980,
    cancelled: 350,
    platformDensity: {
      platform1: 320,
      platform2: 280,
      platform3: 450,
      platform4: 310,
      platform5: 380,
      platform6: 220
    }
  });

  const [bookings, setBookings] = useState([
    { id: 'PNR001234', name: 'Rajesh Kumar', train: '12009', from: 'Mumbai', to: 'Ahmedabad', 
      date: '2024-02-20', coach: 'B3', seat: '45', status: 'Confirmed', fare: 850 },
    { id: 'PNR001235', name: 'Priya Sharma', train: '12951', from: 'Delhi', to: 'Mumbai', 
      date: '2024-02-20', coach: 'A1', seat: '12', status: 'Waiting (WL3)', fare: 1200 },
    { id: 'PNR001236', name: 'Amit Patel', train: '11077', from: 'Pune', to: 'Delhi', 
      date: '2024-02-20', coach: 'S5', seat: '78', status: 'Confirmed', fare: 650 },
    { id: 'PNR001237', name: 'Sneha Reddy', train: '12137', from: 'Mumbai', to: 'Amritsar', 
      date: '2024-02-21', coach: 'B2', seat: '23', status: 'Cancelled', fare: 950 },
    { id: 'PNR001238', name: 'Vikram Singh', train: '12289', from: 'Bangalore', to: 'Delhi', 
      date: '2024-02-21', coach: 'A3', seat: '56', status: 'Confirmed', fare: 1400 }
  ]);

  const [searchPNR, setSearchPNR] = useState('');

  const PassengerStats = () => (
    <div className="passenger-stats-grid">
      <div className="stat-card-large">
        <div className="stat-icon">👥</div>
        <div className="stat-content">
          <h3>Total Passengers Today</h3>
          <div className="stat-value">{passengerData.totalToday.toLocaleString()}</div>
          <div className="stat-trend positive">↑ 12% from yesterday</div>
        </div>
      </div>
      
      <div className="stat-card-medium">
        <div className="stat-row">
          <span className="stat-label">Confirmed Bookings</span>
          <span className="stat-number">{passengerData.confirmed}</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Waiting List</span>
          <span className="stat-number waiting">{passengerData.waitingList}</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Cancelled</span>
          <span className="stat-number cancelled">{passengerData.cancelled}</span>
        </div>
      </div>

      <div className="platform-density">
        <h3>Platform Density</h3>
        <div className="platform-bars">
          {Object.entries(passengerData.platformDensity).map(([platform, count]) => (
            <div key={platform} className="platform-bar">
              <div className="platform-label">{platform.replace('platform', 'Platform ')}</div>
              <div className="bar-container">
                <div 
                  className="bar-fill" 
                  style={{ width: `${(count / 500) * 100}%` }}
                >
                  <span className="bar-count">{count}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const PNRSearch = () => (
    <div className="pnr-search-section">
      <h3>PNR Status Check</h3>
      <div className="search-container">
        <input
          type="text"
          placeholder="Enter PNR Number"
          value={searchPNR}
          onChange={(e) => setSearchPNR(e.target.value)}
          maxLength="10"
        />
        <button className="btn-primary">Check Status</button>
        <button className="btn-secondary">📋 Bulk Check</button>
      </div>
    </div>
  );

  const BookingTable = () => (
    <div className="bookings-table-container">
      <div className="table-header">
        <h3>Recent Bookings</h3>
        <div className="table-actions">
          <button className="btn-secondary">📤 Export</button>
          <button className="btn-secondary">🔍 Filter</button>
        </div>
      </div>
      <table className="bookings-table">
        <thead>
          <tr>
            <th>PNR No.</th>
            <th>Passenger Name</th>
            <th>Train & Route</th>
            <th>Date</th>
            <th>Coach/Seat</th>
            <th>Status</th>
            <th>Fare (₹)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id}>
              <td className="pnr-number">
                <strong>{booking.id}</strong>
              </td>
              <td className="passenger-name">
                <div className="name-with-avatar">
                  <div className="avatar-sm">{booking.name.charAt(0)}</div>
                  {booking.name}
                </div>
              </td>
              <td className="train-info">
                <div className="train-number">{booking.train}</div>
                <div className="train-route">{booking.from} → {booking.to}</div>
              </td>
              <td className="booking-date">{booking.date}</td>
              <td className="coach-seat">
                <span className="coach-badge">{booking.coach}</span>
                <span className="seat-badge">Seat {booking.seat}</span>
              </td>
              <td>
                <span className={`booking-status status-${booking.status.includes('Confirmed') ? 'confirmed' : 
                  booking.status.includes('Waiting') ? 'waiting' : 'cancelled'}`}>
                  {booking.status}
                </span>
              </td>
              <td className="booking-fare">₹{booking.fare}</td>
              <td className="booking-actions">
                <button className="action-btn" title="View Details">👁️</button>
                <button className="action-btn" title="Print Ticket">🖨️</button>
                <button className="action-btn" title="Send SMS">📱</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="passenger-info">
      <div className="section-header">
        <h2>Passenger Information System</h2>
        <div className="header-actions">
          <span className="last-update">Last updated: Today 14:30</span>
          <button className="btn-primary">📊 Generate Report</button>
        </div>
      </div>

      <PassengerStats />
      <PNRSearch />
      <BookingTable />

      <div className="passenger-insights">
        <h3>Passenger Insights</h3>
        <div className="insights-grid">
          <div className="insight-card">
            <div className="insight-icon">📈</div>
            <div className="insight-content">
              <h4>Peak Hours</h4>
              <p>7:00 AM - 10:00 AM & 5:00 PM - 8:00 PM</p>
            </div>
          </div>
          <div className="insight-card">
            <div className="insight-icon">🎫</div>
            <div className="insight-content">
              <h4>Most Booked Train</h4>
              <p>12951 - Rajdhani Express</p>
            </div>
          </div>
          <div className="insight-card">
            <div className="insight-icon">👴</div>
            <div className="insight-content">
              <h4>Senior Citizens</h4>
              <p>15% of total passengers</p>
            </div>
          </div>
          <div className="insight-card">
            <div className="insight-icon">🎒</div>
            <div className="insight-content">
              <h4>Luggage Count</h4>
              <p>2,340 pieces today</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PassengerInfo;