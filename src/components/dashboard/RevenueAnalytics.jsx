import React, { useState, useEffect } from 'react';
import './RevenueAnalytics.css';

const RevenueAnalytics = () => {
  const [revenueData, setRevenueData] = useState({
    totalRevenue: 1250000,
    monthlyChange: 8.5,
    monthlyData: [
      { month: 'Jan', revenue: 950000 },
      { month: 'Feb', revenue: 1020000 },
      { month: 'Mar', revenue: 980000 },
      { month: 'Apr', revenue: 1100000 },
      { month: 'May', revenue: 1180000 },
      { month: 'Jun', revenue: 1250000 }
    ],
    sources: [
      { name: 'Ticket Sales', amount: 750000, percentage: 60 },
      { name: 'Concessions', amount: 250000, percentage: 20 },
      { name: 'Parking', amount: 150000, percentage: 12 },
      { name: 'Other', amount: 100000, percentage: 8 }
    ]
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setRevenueData(prev => ({
        ...prev,
        totalRevenue: prev.totalRevenue + Math.floor(Math.random() * 10000 - 5000),
        monthlyChange: prev.monthlyChange + (Math.random() * 2 - 1)
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="revenue-analytics">
      <h2>Revenue Analytics</h2>
      <div className="revenue-overview">
        <div className="total-revenue">
          <h3>Total Revenue</h3>
          <p className="revenue-amount">₹{revenueData.totalRevenue.toLocaleString()}</p>
          <span className={`revenue-change ${revenueData.monthlyChange >= 0 ? 'positive' : 'negative'}`}>
            {revenueData.monthlyChange >= 0 ? '+' : ''}{revenueData.monthlyChange.toFixed(1)}% this month
          </span>
        </div>
      </div>
      <div className="revenue-breakdown">
        <div className="monthly-chart">
          <h3>Monthly Revenue Trend</h3>
          <div className="chart-container">
            {revenueData.monthlyData.map((data, index) => (
              <div key={index} className="revenue-bar" style={{ height: `${data.revenue / 15000}px` }}>
                <span className="bar-value">₹{(data.revenue / 1000).toFixed(0)}K</span>
                <span className="bar-month">{data.month}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="revenue-sources">
          <h3>Revenue Sources</h3>
          {revenueData.sources.map((source, index) => (
            <div key={index} className="source-item">
              <div className="source-info">
                <span className="source-name">{source.name}</span>
                <span className="source-amount">₹{source.amount.toLocaleString()}</span>
              </div>
              <div className="source-bar">
                <div className="source-fill" style={{ width: `${source.percentage}%` }}></div>
              </div>
              <span className="source-percentage">{source.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RevenueAnalytics;
