import React from 'react';
import './Reports.css';

const Reports = () => {
  const stationStats = {
    totalTrains: 45,
    onTimeTrains: 38,
    delayedTrains: 7,
    totalPassengers: 12560,
    staffOnDuty: 127,
    platformOccupancy: 85
  };

  const reports = [
    {
      id: 1,
      title: 'Daily Train Performance Report',
      date: '2023-10-01',
      status: 'Generated',
      summary: '45 trains operated with 84% on-time performance'
    },
    {
      id: 2,
      title: 'Passenger Traffic Analysis',
      date: '2023-10-01',
      status: 'Generated',
      summary: '12,560 passengers served with 12% increase from yesterday'
    },
    {
      id: 3,
      title: 'Staff Attendance Report',
      date: '2023-10-01',
      status: 'Generated',
      summary: '127 staff members on duty, 98% attendance rate'
    },
    {
      id: 4,
      title: 'Platform Utilization Report',
      date: '2023-10-01',
      status: 'Generated',
      summary: '85% average platform occupancy across all stations'
    },
    {
      id: 5,
      title: 'Maintenance Activities Report',
      date: '2023-10-01',
      status: 'Pending',
      summary: 'Scheduled maintenance completed for 15 track sections'
    }
  ];

  return (
    <div className="reports">
      <h2>Station Reports</h2>

      <div className="station-overview">
        <h3>Today's Overview</h3>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🚂</div>
            <div className="stat-content">
              <h4>Total Trains</h4>
              <span className="stat-value">{stationStats.totalTrains}</span>
              <span className="stat-change positive">↗ 2%</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <h4>On Time Trains</h4>
              <span className="stat-value">{stationStats.onTimeTrains}</span>
              <span className="stat-change positive">↗ 5%</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⚠️</div>
            <div className="stat-content">
              <h4>Delayed Trains</h4>
              <span className="stat-value">{stationStats.delayedTrains}</span>
              <span className="stat-change negative">↘ 1%</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h4>Total Passengers</h4>
              <span className="stat-value">{stationStats.totalPassengers.toLocaleString()}</span>
              <span className="stat-change positive">↗ 12%</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">👮</div>
            <div className="stat-content">
              <h4>Staff on Duty</h4>
              <span className="stat-value">{stationStats.staffOnDuty}</span>
              <span className="stat-change neutral">0</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📍</div>
            <div className="stat-content">
              <h4>Platform Occupancy</h4>
              <span className="stat-value">{stationStats.platformOccupancy}%</span>
              <span className="stat-change positive">↗ 3%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="reports-list">
        <h3>Generated Reports</h3>
        <div className="reports-table">
          <div className="reports-header">
            <span>Report Title</span>
            <span>Date</span>
            <span>Status</span>
            <span>Actions</span>
          </div>
          <div className="reports-body">
            {reports.map((report) => (
              <div key={report.id} className="report-item">
                <div className="report-info">
                  <h4>{report.title}</h4>
                  <p>{report.summary}</p>
                </div>
                <span className="report-date">{report.date}</span>
                <span className={`report-status ${report.status.toLowerCase()}`}>
                  {report.status}
                </span>
                <div className="report-actions">
                  <button className="view-btn">👁️ View</button>
                  <button className="download-btn">📥 Download</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="quick-reports">
        <h3>Quick Report Generation</h3>
        <div className="quick-report-buttons">
          <button className="generate-btn">
            <span>📊</span> Generate Daily Report
          </button>
          <button className="generate-btn">
            <span>🚂</span> Train Performance Report
          </button>
          <button className="generate-btn">
            <span>👥</span> Passenger Analysis Report
          </button>
          <button className="generate-btn">
            <span>👮</span> Staff Performance Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;
