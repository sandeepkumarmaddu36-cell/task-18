import React, { useState, useEffect } from 'react';
import './TicketSales.css';

const TicketSales = () => {
  const [salesData, setSalesData] = useState([
    { id: 1, type: 'Regular', sold: 1250, revenue: 25000, date: '2023-10-01' },
    { id: 2, type: 'Express', sold: 850, revenue: 34000, date: '2023-10-01' },
    { id: 3, type: 'Season', sold: 320, revenue: 19200, date: '2023-10-01' },
    { id: 4, type: 'Student', sold: 450, revenue: 9000, date: '2023-10-01' }
  ]);

  const [timeRange, setTimeRange] = useState('today');

  const totalSold = salesData.reduce((sum, item) => sum + item.sold, 0);
  const totalRevenue = salesData.reduce((sum, item) => sum + item.revenue, 0);

  const chartData = salesData.map(item => ({
    type: item.type,
    sold: item.sold,
    percentage: ((item.sold / totalSold) * 100).toFixed(1)
  }));

  return (
    <div className="ticket-sales">
      <h2>Ticket Sales Analytics</h2>
      <div className="sales-controls">
        <div className="time-range-selector">
          <button
            className={timeRange === 'today' ? 'active' : ''}
            onClick={() => setTimeRange('today')}
          >
            Today
          </button>
          <button
            className={timeRange === 'week' ? 'active' : ''}
            onClick={() => setTimeRange('week')}
          >
            This Week
          </button>
          <button
            className={timeRange === 'month' ? 'active' : ''}
            onClick={() => setTimeRange('month')}
          >
            This Month
          </button>
        </div>
        <button className="export-btn">Export Report</button>
      </div>
      <div className="sales-overview">
        <div className="overview-card">
          <h3>Total Tickets Sold</h3>
          <p className="metric">{totalSold.toLocaleString()}</p>
        </div>
        <div className="overview-card">
          <h3>Total Revenue</h3>
          <p className="metric">₹{totalRevenue.toLocaleString()}</p>
        </div>
        <div className="overview-card">
          <h3>Average Price</h3>
          <p className="metric">₹{(totalRevenue / totalSold).toFixed(2)}</p>
        </div>
      </div>
      <div className="sales-content">
        <div className="sales-chart">
          <h3>Sales Distribution</h3>
          <div className="chart-container">
            {chartData.map((item, index) => (
              <div key={index} className="chart-bar">
                <div className="bar-label">
                  <span>{item.type}</span>
                  <span>{item.percentage}%</span>
                </div>
                <div className="bar">
                  <div
                    className="bar-fill"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="sales-table">
          <h3>Detailed Sales</h3>
          <table>
            <thead>
              <tr>
                <th>Ticket Type</th>
                <th>Sold</th>
                <th>Revenue</th>
                <th>Avg Price</th>
              </tr>
            </thead>
            <tbody>
              {salesData.map(item => (
                <tr key={item.id}>
                  <td>{item.type}</td>
                  <td>{item.sold}</td>
                  <td>₹{item.revenue.toLocaleString()}</td>
                  <td>₹{(item.revenue / item.sold).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="sales-trends">
        <h3>Sales Trends</h3>
        <div className="trend-chart">
          <div className="trend-placeholder">
            <p>Trend chart will be displayed here</p>
            <small>Integration with charting library needed</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketSales;
