import React, { useState } from 'react';
import './UserProfile.css';

const UserProfile = () => {
  const [userData, setUserData] = useState({
    name: 'Rajesh Kumar',
    role: 'Station Master',
    station: 'Mumbai Central',
    employeeId: 'EMP789012',
    email: 'rajesh.kumar@railway.gov.in',
    phone: '+91-9876543210',
    joinDate: '2015-03-15',
    department: 'Operations'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...userData });

  const handleEdit = () => {
    setIsEditing(true);
    setEditData({ ...userData });
  };

  const handleSave = () => {
    setUserData({ ...editData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({ ...userData });
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setEditData({ ...editData, [field]: value });
  };

  return (
    <div className="user-profile">
      <h2>User Profile</h2>
      <div className="profile-content">
        <div className="profile-avatar">
          <div className="avatar-circle">
            {userData.name.split(' ').map(n => n[0]).join('')}
          </div>
        </div>
        <div className="profile-details">
          <div className="profile-field">
            <label>Name:</label>
            {isEditing ? (
              <input
                type="text"
                value={editData.name}
                onChange={(e) => handleChange('name', e.target.value)}
              />
            ) : (
              <span>{userData.name}</span>
            )}
          </div>
          <div className="profile-field">
            <label>Role:</label>
            {isEditing ? (
              <input
                type="text"
                value={editData.role}
                onChange={(e) => handleChange('role', e.target.value)}
              />
            ) : (
              <span>{userData.role}</span>
            )}
          </div>
          <div className="profile-field">
            <label>Station:</label>
            {isEditing ? (
              <input
                type="text"
                value={editData.station}
                onChange={(e) => handleChange('station', e.target.value)}
              />
            ) : (
              <span>{userData.station}</span>
            )}
          </div>
          <div className="profile-field">
            <label>Employee ID:</label>
            <span>{userData.employeeId}</span>
          </div>
          <div className="profile-field">
            <label>Email:</label>
            {isEditing ? (
              <input
                type="email"
                value={editData.email}
                onChange={(e) => handleChange('email', e.target.value)}
              />
            ) : (
              <span>{userData.email}</span>
            )}
          </div>
          <div className="profile-field">
            <label>Phone:</label>
            {isEditing ? (
              <input
                type="tel"
                value={editData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
              />
            ) : (
              <span>{userData.phone}</span>
            )}
          </div>
          <div className="profile-field">
            <label>Join Date:</label>
            <span>{userData.joinDate}</span>
          </div>
          <div className="profile-field">
            <label>Department:</label>
            {isEditing ? (
              <input
                type="text"
                value={editData.department}
                onChange={(e) => handleChange('department', e.target.value)}
              />
            ) : (
              <span>{userData.department}</span>
            )}
          </div>
        </div>
      </div>
      <div className="profile-actions">
        {isEditing ? (
          <>
            <button className="save-btn" onClick={handleSave}>Save</button>
            <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
          </>
        ) : (
          <button className="edit-btn" onClick={handleEdit}>Edit Profile</button>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
