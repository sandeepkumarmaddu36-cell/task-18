import React, { useState, useEffect } from 'react';
import './SystemLogs.css';

const SystemLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate fetching system logs
    const fetchLogs = async () => {
      try {
        // In a real app, you would fetch from an API
        // For demo purposes, using mock data
        const mockLogs = [
          { id: 1, timestamp: '2023-10-01 10:30:45', level: 'INFO', message: 'System startup completed successfully' },
          { id: 2, timestamp: '2023-10-01 10:32:12', level: 'WARN', message: 'High memory usage detected' },
          { id: 3, timestamp: '2023-10-01 10:35:23', level: 'ERROR', message: 'Database connection failed' },
          { id: 4, timestamp: '2023-10-01 10:40:15', level: 'INFO', message: 'User authentication successful' },
          { id: 5, timestamp: '2023-10-01 10:45:30', level: 'DEBUG', message: 'Cache cleared successfully' },
          { id: 6, timestamp: '2023-10-01 10:50:15', level: 'INFO', message: 'Train No. 12345 Rajdhani Express departed from Mumbai Central at 10:50 AM' },
          { id: 7, timestamp: '2023-10-01 10:52:30', level: 'INFO', message: 'Passenger boarding completed for Train No. 12951 Mumbai-Nagpur Express' },
          { id: 8, timestamp: '2023-10-01 10:55:45', level: 'WARN', message: 'Platform 3 at Delhi Junction experiencing high passenger density' },
          { id: 9, timestamp: '2023-10-01 11:00:00', level: 'INFO', message: 'Train No. 12627 Karnataka Express arrived at Bangalore City station on time' },
          { id: 10, timestamp: '2023-10-01 11:05:20', level: 'INFO', message: 'Ticket validation successful for 150 passengers on Train No. 12138 Punjab Mail' },
          { id: 11, timestamp: '2023-10-01 11:10:35', level: 'WARN', message: 'Signal malfunction detected at Chennai Central junction' },
          { id: 12, timestamp: '2023-10-01 11:15:50', level: 'INFO', message: 'Maintenance crew dispatched to Platform 5 at Kolkata Station' },
          { id: 13, timestamp: '2023-10-01 11:20:05', level: 'INFO', message: 'Train No. 12295 Sanghamitra Express departed from Patna Junction' },
          { id: 14, timestamp: '2023-10-01 11:25:30', level: 'INFO', message: 'Passenger feedback system updated with 200 new reviews' },
          { id: 15, timestamp: '2023-10-01 11:30:45', level: 'WARN', message: 'Weather alert: Heavy rainfall expected at Mumbai region stations' },
          { id: 16, timestamp: '2023-10-01 11:35:00', level: 'INFO', message: 'Train No. 12512 Raptisagar Express arrived at Lucknow Junction with 1200 passengers' },
          { id: 17, timestamp: '2023-10-01 11:40:15', level: 'INFO', message: 'Station master shift change completed at Ahmedabad Junction' },
          { id: 18, timestamp: '2023-10-01 11:45:30', level: 'ERROR', message: 'Ticket vending machine TVM-045 malfunction at Pune Station' },
          { id: 19, timestamp: '2023-10-01 11:50:45', level: 'INFO', message: 'Train No. 12859 Gitanjali Express departed from Mumbai CST with full occupancy' },
          { id: 20, timestamp: '2023-10-01 11:55:00', level: 'INFO', message: 'Platform announcement system updated at Hyderabad Deccan station' },
          { id: 21, timestamp: '2023-10-01 12:00:15', level: 'INFO', message: 'Train No. 12001 Shatabdi Express departed from New Delhi with 850 passengers' },
          { id: 22, timestamp: '2023-10-01 12:05:30', level: 'INFO', message: 'Employee shift handover completed - Station Master Rajesh Kumar relieved by Station Master Priya Sharma at Mumbai Central' },
          { id: 23, timestamp: '2023-10-01 12:10:45', level: 'INFO', message: 'Train No. 12539 Yercaud Express arrived at Chennai Egmore with 1200 passengers on board' },
          { id: 24, timestamp: '2023-10-01 12:15:00', level: 'WARN', message: 'Passenger congestion reported at Ticket Counter 5, Jaipur Junction - additional staff deployed' },
          { id: 25, timestamp: '2023-10-01 12:20:15', level: 'INFO', message: 'Train No. 22691 Rajdhani Express departed from Bangalore City with full passenger capacity' },
          { id: 26, timestamp: '2023-10-01 12:25:30', level: 'INFO', message: 'Maintenance team completed track inspection between Kanpur Central and Lucknow Junction' },
          { id: 27, timestamp: '2023-10-01 12:30:45', level: 'INFO', message: 'Passenger assistance provided to 25 senior citizens and differently-abled passengers at Ahmedabad Junction' },
          { id: 28, timestamp: '2023-10-01 12:35:00', level: 'INFO', message: 'Train No. 19037 Avadh Express arrived at Bandra Terminus with 1800 passengers' },
          { id: 29, timestamp: '2023-10-01 12:40:15', level: 'WARN', message: 'Signal technician dispatched to repair faulty signal at Vijayawada Junction' },
          { id: 30, timestamp: '2023-10-01 12:45:30', level: 'INFO', message: 'Employee training session completed for 50 railway staff members at Pune Station' },
          { id: 31, timestamp: '2023-10-01 12:50:45', level: 'INFO', message: 'Train No. 12723 Telangana Express departed from Hyderabad Deccan with 950 passengers' },
          { id: 32, timestamp: '2023-10-01 12:55:00', level: 'INFO', message: 'Passenger feedback collected from 300 travelers at Chandigarh Railway Station' },
          { id: 33, timestamp: '2023-10-01 13:00:15', level: 'INFO', message: 'Train No. 22415 Andhra Pradesh Express arrived at Visakhapatnam with 1100 passengers' },
          { id: 34, timestamp: '2023-10-01 13:05:30', level: 'WARN', message: 'Heavy luggage reported on Train No. 12953 August Kranti Rajdhani - additional porters assigned' },
          { id: 35, timestamp: '2023-10-01 13:10:45', level: 'INFO', message: 'Station Master Amit Singh completed security briefing for night shift employees at Delhi Junction' },
          { id: 36, timestamp: '2023-10-01 13:15:00', level: 'INFO', message: 'Train No. 15646 Guwahati Express departed from Kolkata with 750 passengers' },
          { id: 37, timestamp: '2023-10-01 13:20:15', level: 'INFO', message: 'Passenger medical assistance provided to 3 travelers at Thiruvananthapuram Central' },
          { id: 38, timestamp: '2023-10-01 13:25:30', level: 'INFO', message: 'Train No. 18101 Tatanagar-Jammu Tawi Express arrived at Ranchi Junction with 600 passengers' },
          { id: 39, timestamp: '2023-10-01 13:30:45', level: 'WARN', message: 'Platform overcrowding detected at Howrah Junction - crowd management team activated' },
          { id: 40, timestamp: '2023-10-01 13:35:00', level: 'INFO', message: 'Employee performance review completed for 75 staff members across Mumbai division' },
          { id: 41, timestamp: '2023-10-01 13:40:15', level: 'INFO', message: 'Train No. 11019 Konark Express departed from Bhubaneswar with 1300 passengers' },
          { id: 42, timestamp: '2023-10-01 13:45:30', level: 'INFO', message: 'Passenger information system updated with real-time train status at 25 major stations' },
          { id: 43, timestamp: '2023-10-01 13:50:45', level: 'INFO', message: 'Train No. 22119 CSTM-Mumbai Express arrived at Kalyan Junction with 2200 passengers' },
          { id: 44, timestamp: '2023-10-01 13:55:00', level: 'WARN', message: 'Technical fault reported in escalator at Nizamuddin Station - maintenance crew dispatched' },
          { id: 45, timestamp: '2023-10-01 14:00:15', level: 'INFO', message: 'Station Master Sunita Patel conducted safety drill for 40 employees at Surat Railway Station' },
          { id: 46, timestamp: '2023-10-01 14:05:30', level: 'INFO', message: 'Train No. 12841 Coromandel Express departed from Chennai Central with 1400 passengers' },
          { id: 47, timestamp: '2023-10-01 14:10:45', level: 'INFO', message: 'Passenger lost and found service recovered 15 items at Ernakulam Junction' },
          { id: 48, timestamp: '2023-10-01 14:15:00', level: 'INFO', message: 'Train No. 13007 Udyan Abha Toofan Express arrived at Kanpur Central with 900 passengers' },
          { id: 49, timestamp: '2023-10-01 14:20:15', level: 'WARN', message: 'Power backup system activated at Secunderabad Station due to grid fluctuation' },
          { id: 50, timestamp: '2023-10-01 14:25:30', level: 'INFO', message: 'Employee welfare program distributed meal coupons to 200 night shift workers' }
        ];
        setTimeout(() => {
          setLogs(mockLogs);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to fetch system logs');
        setLoading(false);
      }
    };

    fetchLogs();
  }, []);

  if (loading) return <div className="logs-loading">Loading system logs...</div>;
  if (error) return <div className="logs-error">{error}</div>;

  return (
    <div className="system-logs">
      <h2>System Logs</h2>
      <div className="logs-table">
        <div className="logs-header">
          <span className="log-timestamp">Timestamp</span>
          <span className="log-level">Level</span>
          <span className="log-message">Message</span>
        </div>
        <div className="logs-body">
          {logs.map((log) => (
            <div key={log.id} className={`log-entry ${log.level.toLowerCase()}`}>
              <span className="log-timestamp">{log.timestamp}</span>
              <span className="log-level">{log.level}</span>
              <span className="log-message">{log.message}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SystemLogs;
