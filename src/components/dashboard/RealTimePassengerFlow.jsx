import React, { useState, useEffect } from 'react';
import './RealTimePassengerFlow.css';

const RealTimePassengerFlow = () => {
  const [passengerData, setPassengerData] = useState({
    totalPassengers: 1250,
    boarding: 320,
    alighting: 280,
    waiting: 650,
    flow: [
      { time: '08:00', count: 150 },
      { time: '09:00', count: 220 },
      { time: '10:00', count: 180 },
      { time: '11:00', count: 250 },
      { time: '12:00', count: 300 },
      { time: '13:00', count: 350 }
    ]
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setPassengerData(prev => ({
        ...prev,
        totalPassengers: prev.totalPassengers + Math.floor(Math.random() * 20 - 10),
        boarding: prev.boarding + Math.floor(Math.random() * 10 - 5),
        alighting: prev.alighting + Math.floor(Math.random() * 10 - 5),
        waiting: prev.waiting + Math.floor(Math.random() * 15 - 7)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="passenger-flow">
      <h2>Real-Time Passenger Flow</h2>
      <div className="flow-stats">
        <div className="stat-card">
          <h3>Total Passengers</h3>
          <p className="stat-number">{passengerData.totalPassengers}</p>
        </div>
        <div className="stat-card">
          <h3>Boarding</h3>
          <p className="stat-number boarding">{passengerData.boarding}</p>
        </div>
        <div className="stat-card">
          <h3>Alighting</h3>
          <p className="stat-number alighting">{passengerData.alighting}</p>
        </div>
        <div className="stat-card">
          <h3>Waiting</h3>
          <p className="stat-number waiting">{passengerData.waiting}</p>
        </div>
      </div>
      <div className="flow-chart">
        <h3>Passenger Flow Over Time</h3>
        <div className="chart-container">
          {passengerData.flow.map((point, index) => (
            <div key={index} className="chart-bar" style={{ height: `${point.count / 4}px` }}>
              <span className="bar-value">{point.count}</span>
              <span className="bar-time">{point.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RealTimePassengerFlow;
