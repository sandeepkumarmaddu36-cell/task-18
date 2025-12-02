// src/components/dashboard/Announcements.jsx
import React, { useState } from 'react';
import './Announcements.css';

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([
    { 
      id: 1, 
      title: 'Platform Change for Rajdhani Express', 
      content: 'Train No. 12951 Rajdhani Express will now depart from Platform 3 instead of Platform 1 due to maintenance work.',
      type: 'Platform Change',
      priority: 'High',
      status: 'Active',
      createdBy: 'Station Master',
      createdAt: 'Today 10:30 AM',
      expires: 'Today 11:00 PM',
      platforms: ['Platform 1', 'Platform 3']
    },
    { 
      id: 2, 
      title: 'Special Announcement for Senior Citizens', 
      content: 'Special waiting lounge for senior citizens is now operational near Platform 1. Free wheelchair assistance available.',
      type: 'Passenger Service',
      priority: 'Medium',
      status: 'Active',
      createdBy: 'Customer Service',
      createdAt: 'Today 09:15 AM',
      expires: 'Ongoing',
      platforms: ['All Platforms']
    },
    { 
      id: 3, 
      title: 'Ticket Counter Closure', 
      content: 'Ticket Counter 3 will remain closed from 2 PM to 4 PM for system maintenance. Please use Counter 1, 2 or online booking.',
      type: 'Service Update',
      priority: 'Medium',
      status: 'Active',
      createdBy: 'Ticketing Manager',
      createdAt: 'Yesterday 05:00 PM',
      expires: 'Today 04:00 PM',
      platforms: ['Main Entrance']
    },
    { 
      id: 4, 
      title: 'Lost & Found Notice', 
      content: 'A black laptop bag was found near Platform 2 waiting area. Please contact Lost & Found counter to claim.',
      type: 'General',
      priority: 'Low',
      status: 'Active',
      createdBy: 'Security',
      createdAt: 'Yesterday 03:45 PM',
      expires: 'Tomorrow 06:00 PM',
      platforms: ['Platform 2']
    }
  ]);

  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    content: '',
    type: 'General',
    priority: 'Medium',
    platforms: [],
    expires: ''
  });

  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [isCreating, setIsCreating] = useState(false);

  const platformOptions = [
    'All Platforms', 'Platform 1', 'Platform 2', 'Platform 3', 
    'Platform 4', 'Platform 5', 'Platform 6', 'Main Entrance',
    'Waiting Hall', 'Parking Area'
  ];

  const handleCreateAnnouncement = (e) => {
    e.preventDefault();
    const announcement = {
      id: announcements.length + 1,
      ...newAnnouncement,
      platforms: selectedPlatforms,
      status: 'Active',
      createdBy: 'Station Master',
      createdAt: 'Just now',
      expires: newAnnouncement.expires || 'Today 11:59 PM'
    };
    
    setAnnouncements([announcement, ...announcements]);
    setNewAnnouncement({
      title: '',
      content: '',
      type: 'General',
      priority: 'Medium',
      platforms: [],
      expires: ''
    });
    setSelectedPlatforms([]);
    setIsCreating(false);
  };

  const togglePlatform = (platform) => {
    if (platform === 'All Platforms') {
      setSelectedPlatforms(['All Platforms']);
    } else {
      const newPlatforms = selectedPlatforms.includes(platform)
        ? selectedPlatforms.filter(p => p !== platform && p !== 'All Platforms')
        : [...selectedPlatforms.filter(p => p !== 'All Platforms'), platform];
      setSelectedPlatforms(newPlatforms);
    }
  };

  const getPriorityIcon = (priority) => {
    switch(priority) {
      case 'High': return '🔴';
      case 'Medium': return '🟡';
      case 'Low': return '🟢';
      default: return '⚪';
    }
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'Platform Change': return '🔄';
      case 'Service Update': return '⚙️';
      case 'Passenger Service': return '👥';
      case 'Security': return '🚨';
      default: return '📢';
    }
  };

  const AnnouncementCard = ({ announcement }) => (
    <div className={`announcement-card priority-${announcement.priority.toLowerCase()}`}>
      <div className="announcement-header">
        <div className="announcement-type">
          <span className="type-icon">{getTypeIcon(announcement.type)}</span>
          <span className="type-label">{announcement.type}</span>
        </div>
        <div className="announcement-priority">
          <span className="priority-icon">{getPriorityIcon(announcement.priority)}</span>
          <span className="priority-label">{announcement.priority} Priority</span>
        </div>
      </div>
      
      <div className="announcement-body">
        <h3 className="announcement-title">{announcement.title}</h3>
        <p className="announcement-content">{announcement.content}</p>
        
        <div className="announcement-platforms">
          <span className="platforms-label">Applicable Platforms:</span>
          <div className="platforms-list">
            {announcement.platforms.map(platform => (
              <span key={platform} className="platform-tag">{platform}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="announcement-footer">
        <div className="announcement-meta">
          <span className="meta-item">Created by: {announcement.createdBy}</span>
          <span className="meta-item">At: {announcement.createdAt}</span>
          <span className="meta-item">Expires: {announcement.expires}</span>
        </div>
        <div className="announcement-actions">
          <button className="action-btn">📋 Copy</button>
          <button className="action-btn">📢 Broadcast</button>
          <button className="action-btn">✏️ Edit</button>
          <button className="action-btn">🗑️ Delete</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="announcements">
      <div className="announcements-header">
        <h2>Station Announcements</h2>
        <div className="header-actions">
          <button className="btn-secondary" onClick={() => setIsCreating(!isCreating)}>
            {isCreating ? '✖ Cancel' : '➕ Create Announcement'}
          </button>
          <button className="btn-primary">📢 Make Live Announcement</button>
        </div>
      </div>

      {isCreating && (
        <div className="create-announcement-form">
          <h3>Create New Announcement</h3>
          <form onSubmit={handleCreateAnnouncement}>
            <div className="form-group">
              <input
                type="text"
                placeholder="Announcement Title"
                value={newAnnouncement.title}
                onChange={(e) => setNewAnnouncement({...newAnnouncement, title: e.target.value})}
                required
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <textarea
                placeholder="Announcement Content"
                value={newAnnouncement.content}
                onChange={(e) => setNewAnnouncement({...newAnnouncement, content: e.target.value})}
                required
                rows="4"
                className="form-textarea"
              />
            </div>

            <div className="form-row">
              <div className="form-column">
                <label>Type</label>
                <select
                  value={newAnnouncement.type}
                  onChange={(e) => setNewAnnouncement({...newAnnouncement, type: e.target.value})}
                  className="form-select"
                >
                  <option value="General">General Announcement</option>
                  <option value="Platform Change">Platform Change</option>
                  <option value="Train Delay">Train Delay</option>
                  <option value="Service Update">Service Update</option>
                  <option value="Passenger Service">Passenger Service</option>
                  <option value="Security">Security Alert</option>
                  <option value="Maintenance">Maintenance Notice</option>
                </select>
              </div>

              <div className="form-column">
                <label>Priority</label>
                <select
                  value={newAnnouncement.priority}
                  onChange={(e) => setNewAnnouncement({...newAnnouncement, priority: e.target.value})}
                  className="form-select"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="form-column">
                <label>Expiry Time</label>
                <input
                  type="datetime-local"
                  value={newAnnouncement.expires}
                  onChange={(e) => setNewAnnouncement({...newAnnouncement, expires: e.target.value})}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Select Platforms</label>
              <div className="platform-selection">
                {platformOptions.map(platform => (
                  <button
                    key={platform}
                    type="button"
                    className={`platform-option ${selectedPlatforms.includes(platform) ? 'selected' : ''}`}
                    onClick={() => togglePlatform(platform)}
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                📢 Create & Publish Announcement
              </button>
              <button 
                type="button" 
                className="btn-secondary"
                onClick={() => setIsCreating(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="announcements-stats">
        <div className="stat-card">
          <div className="stat-value">{announcements.length}</div>
          <div className="stat-label">Active Announcements</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{announcements.filter(a => a.priority === 'High').length}</div>
          <div className="stat-label">High Priority</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">5</div>
          <div className="stat-label">Made Today</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">3</div>
          <div className="stat-label">Expiring Soon</div>
        </div>
      </div>

      <div className="announcements-list">
        <h3>Active Announcements</h3>
        <div className="announcements-grid">
          {announcements.map(announcement => (
            <AnnouncementCard key={announcement.id} announcement={announcement} />
          ))}
        </div>
      </div>

      <div className="quick-announcements">
        <h3>Quick Announcements</h3>
        <div className="quick-buttons">
          <button className="quick-btn" onClick={() => {
            setNewAnnouncement({
              title: 'Train Running Late',
              content: 'Due to technical reasons, the train is running approximately 15 minutes late. We apologize for the inconvenience.',
              type: 'Train Delay',
              priority: 'Medium',
              platforms: ['All Platforms']
            });
            setSelectedPlatforms(['All Platforms']);
            setIsCreating(true);
          }}>
            🕒 Train Delay
          </button>
          <button className="quick-btn" onClick={() => {
            setNewAnnouncement({
              title: 'Platform Change',
              content: 'Please note the platform change for your convenience.',
              type: 'Platform Change',
              priority: 'High',
              platforms: []
            });
            setSelectedPlatforms([]);
            setIsCreating(true);
          }}>
            🔄 Platform Change
          </button>
          <button className="quick-btn" onClick={() => {
            setNewAnnouncement({
              title: 'Security Check',
              content: 'Security check in progress. Please cooperate with security personnel.',
              type: 'Security',
              priority: 'Medium',
              platforms: ['All Platforms']
            });
            setSelectedPlatforms(['All Platforms']);
            setIsCreating(true);
          }}>
            🚨 Security Alert
          </button>
          <button className="quick-btn" onClick={() => {
            setNewAnnouncement({
              title: 'Lost Child Alert',
              content: 'A child has been found near Platform 3. Please contact station staff immediately if missing a child.',
              type: 'Security',
              priority: 'High',
              platforms: ['All Platforms']
            });
            setSelectedPlatforms(['All Platforms']);
            setIsCreating(true);
          }}>
            👶 Lost Child
          </button>
        </div>
      </div>

      <div className="announcement-history">
        <h3>Recent Announcement History</h3>
        <div className="history-table">
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Announcement</th>
                <th>Type</th>
                <th>Platforms</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>14:30</td>
                <td>Platform 3 now available for boarding</td>
                <td><span className="type-badge">Platform</span></td>
                <td>Platform 3</td>
                <td><span className="status-badge active">Active</span></td>
              </tr>
              <tr>
                <td>14:15</td>
                <td>Special coach for ladies now available</td>
                <td><span className="type-badge">Service</span></td>
                <td>All</td>
                <td><span className="status-badge expired">Expired</span></td>
              </tr>
              <tr>
                <td>13:45</td>
                <td>Cafeteria reopening after renovation</td>
                <td><span className="type-badge">General</span></td>
                <td>Main Entrance</td>
                <td><span className="status-badge active">Active</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Announcements;