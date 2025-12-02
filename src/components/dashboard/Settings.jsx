import React, { useState } from 'react';
import './Settings.css';

const Settings = () => {
  const [settings, setSettings] = useState({
    notifications: true,
    autoRefresh: false,
    theme: 'light',
    language: 'en',
    timezone: 'IST'
  });

  const handleSettingChange = (setting, value) => {
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  return (
    <div className="settings">
      <div className="section-header">
        <h2>Settings</h2>
      </div>

      <div className="settings-content">
        <div className="settings-section">
          <h3>Notifications</h3>
          <div className="setting-item">
            <label className="setting-label">
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) => handleSettingChange('notifications', e.target.checked)}
              />
              Enable Notifications
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h3>Display</h3>
          <div className="setting-item">
            <label className="setting-label">
              Auto Refresh Data:
              <input
                type="checkbox"
                checked={settings.autoRefresh}
                onChange={(e) => handleSettingChange('autoRefresh', e.target.checked)}
              />
            </label>
          </div>
          <div className="setting-item">
            <label className="setting-label">
              Theme:
              <select
                value={settings.theme}
                onChange={(e) => handleSettingChange('theme', e.target.value)}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h3>Regional</h3>
          <div className="setting-item">
            <label className="setting-label">
              Language:
              <select
                value={settings.language}
                onChange={(e) => handleSettingChange('language', e.target.value)}
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
              </select>
            </label>
          </div>
          <div className="setting-item">
            <label className="setting-label">
              Timezone:
              <select
                value={settings.timezone}
                onChange={(e) => handleSettingChange('timezone', e.target.value)}
              >
                <option value="IST">IST (UTC+5:30)</option>
                <option value="UTC">UTC</option>
              </select>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h3>Actions</h3>
          <button className="btn-primary">Save Settings</button>
          <button className="btn-secondary">Reset to Default</button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
