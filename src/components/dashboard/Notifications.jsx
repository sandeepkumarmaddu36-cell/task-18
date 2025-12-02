import React, { useState, useEffect } from 'react';
import './Notifications.css';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate fetching notifications
    const fetchNotifications = async () => {
      try {
        // In a real app, you would fetch from an API
        // For demo purposes, using mock data
        const mockNotifications = [
          { id: 1, message: 'Train delay on Platform 3', type: 'warning', time: '10:30 AM' },
          { id: 2, message: 'Maintenance completed on Track 2', type: 'info', time: '9:45 AM' },
          { id: 3, message: 'New passenger feedback received', type: 'success', time: '8:20 AM' },
          { id: 4, message: 'Emergency alert resolved', type: 'success', time: '7:15 AM' }
        ];
        setTimeout(() => {
          setNotifications(mockNotifications);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to fetch notifications');
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  if (loading) return <div className="notifications-loading">Loading notifications...</div>;
  if (error) return <div className="notifications-error">{error}</div>;

  return (
    <div className="notifications">
      <h2>Notifications</h2>
      <div className="notifications-list">
        {notifications.map((notification) => (
          <div key={notification.id} className={`notification-item ${notification.type}`}>
            <div className="notification-content">
              <span className="notification-message">{notification.message}</span>
              <span className="notification-time">{notification.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
