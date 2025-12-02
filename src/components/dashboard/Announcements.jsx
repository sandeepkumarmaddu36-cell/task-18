import React, { useState } from 'react';
import './Announcements.css';

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: 'Train Delay Notice',
      message: 'Train No. 12345 from Mumbai to Delhi is delayed by 30 minutes due to technical issues.',
      priority: 'High',
      timestamp: '2023-10-15 14:30',
      status: 'Active'
    },
    {
      id: 2,
      title: 'Platform Change',
      message: 'Train No. 67890 platform changed from 3 to 5.',
      priority: 'Medium',
      timestamp: '2023-10-15 13:15',
      status: 'Active'
    },
    {
      id: 3,
      title: 'Station Maintenance',
      message: 'Platform 2 will be closed for maintenance from 22:00 to 06:00 tonight.',
      priority: 'Low',
      timestamp: '2023-10-15 12:00',
      status: 'Scheduled'
    },
  ]);

  return (
    <div className="announcements">
      <div className="section-header">
        <h2>Announcements</h2>
        <button className="btn-primary">Create Announcement</button>
      </div>

      <div className="announcements-list">
        {announcements.map(announcement => (
          <div key={announcement.id} className="announcement-card">
            <div className="announcement-header">
              <h3>{announcement.title}</h3>
              <span className={`priority-badge priority-${announcement.priority.toLowerCase()}`}>
                {announcement.priority}
              </span>
            </div>
            <p className="announcement-message">{announcement.message}</p>
            <div className="announcement-footer">
              <span className="timestamp">{announcement.timestamp}</span>
              <span className={`status-badge ${announcement.status === 'Active' ? 'status-active' : 'status-scheduled'}`}>
                {announcement.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Announcements;
