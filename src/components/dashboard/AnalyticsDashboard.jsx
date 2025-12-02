import React, { useState, useEffect } from 'react';
import './AnalyticsDashboard.css';

const AnalyticsDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate fetching analytics data
    const fetchAnalytics = async () => {
      try {
        // In a real app, you would fetch from an API
        // For demo purposes, using mock data
        const mockAnalytics = {
          totalPassengers: 15420,
          trainsOnTime: 87,
          averageDelay: 3.2,
          maintenanceCompleted: 12,
          revenue: 245000,
          customerSatisfaction: 4.2,
          peakHours: '8-10 AM, 5-7 PM',
          busiestStation: 'Mumbai Central'
        };
        setTimeout(() => {
          setAnalytics(mockAnalytics);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to fetch analytics data');
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) return <div className="analytics-loading">Loading analytics...</div>;
  if (error) return <div className="analytics-error">{error}</div>;

  return (
    <div className="analytics-dashboard">
      <div className="analytics-header">
        <h2>Analytics Dashboard</h2>
        <div className="date-range-selector">
          <select>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 3 months</option>
            <option>Last year</option>
          </select>
          <input type="date" />
          <input type="date" />
        </div>
      </div>

      <div className="analytics-overview">
        <div className="overview-card">
          <h3>Key Metrics</h3>
          <div className="metric-item">
            <span className="metric-label">Total Passengers</span>
            <span className="metric-value">{analytics.totalPassengers.toLocaleString()}</span>
            <span className="metric-change positive">+12%</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">On-Time Performance</span>
            <span className="metric-value">{analytics.trainsOnTime}%</span>
            <span className="metric-change positive">+2%</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Average Delay</span>
            <span className="metric-value">{analytics.averageDelay} min</span>
            <span className="metric-change negative">-0.5 min</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Maintenance Completed</span>
            <span className="metric-value">{analytics.maintenanceCompleted}</span>
            <span className="metric-change positive">+3</span>
          </div>
        </div>

        <div className="overview-card">
          <h3>Financial Overview</h3>
          <div className="metric-item">
            <span className="metric-label">Revenue</span>
            <span className="metric-value">₹{analytics.revenue.toLocaleString()}</span>
            <span className="metric-change positive">+8%</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Customer Satisfaction</span>
            <span className="metric-value">{analytics.customerSatisfaction}/5</span>
            <span className="metric-change positive">+0.1</span>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">Passenger Traffic Trends</h3>
            <div className="chart-legend">
              <div className="legend-item">
                <div className="legend-color" style={{ backgroundColor: '#3b82f6' }}></div>
                <span>Daily Passengers</span>
              </div>
              <div className="legend-item">
                <div className="legend-color" style={{ backgroundColor: '#10b981' }}></div>
                <span>Weekly Average</span>
              </div>
            </div>
          </div>
          <div className="chart-placeholder">
            Chart visualization would go here
          </div>
        </div>

        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">Performance Metrics</h3>
          </div>
          <div className="chart-placeholder">
            Performance chart
          </div>
        </div>
      </div>

      <div className="analytics-table-container">
        <table className="analytics-table">
          <thead>
            <tr>
              <th>Station</th>
              <th>Passengers</th>
              <th>On-Time %</th>
              <th>Trend</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mumbai Central</td>
              <td>12,450</td>
              <td>89%</td>
              <td className="trend-indicator trend-up">↗ +5%</td>
            </tr>
            <tr>
              <td>Delhi Junction</td>
              <td>10,230</td>
              <td>85%</td>
              <td className="trend-indicator trend-up">↗ +3%</td>
            </tr>
            <tr>
              <td>Chennai Central</td>
              <td>8,900</td>
              <td>92%</td>
              <td className="trend-indicator trend-down">↘ -2%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="export-section">
        <button className="export-btn">
          📊 Export to PDF
        </button>
        <button className="export-btn">
          📈 Export to Excel
        </button>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
