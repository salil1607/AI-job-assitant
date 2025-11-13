import React from 'react';

const SettingsTab = ({ settings, userProfile, onSaveSettings, onSaveUserProfile }) => {
  return (
    <div className="tab-content">
      <h2>Settings</h2>
      
      <div className="settings-group">
        <h3>👤 Your Profile</h3>
        <p className="info-text" style={{marginBottom: '12px'}}>
          This information will be used in your email templates
        </p>
        <div className="profile-form">
          <div className="form-group">
            <label htmlFor="userName">Full Name</label>
            <input
              id="userName"
              type="text"
              className="form-input"
              placeholder="John Doe"
              value={userProfile.name}
              onChange={(e) =>
                onSaveUserProfile({ ...userProfile, name: e.target.value })
              }
            />
          </div>
          <div className="form-group">
            <label htmlFor="userEmail">Email Address</label>
            <input
              id="userEmail"
              type="email"
              className="form-input"
              placeholder="john.doe@example.com"
              value={userProfile.email}
              onChange={(e) =>
                onSaveUserProfile({ ...userProfile, email: e.target.value })
              }
            />
          </div>
          <div className="form-group">
            <label htmlFor="userPhone">Phone Number</label>
            <input
              id="userPhone"
              type="tel"
              className="form-input"
              placeholder="+1 (555) 123-4567"
              value={userProfile.phone}
              onChange={(e) =>
                onSaveUserProfile({ ...userProfile, phone: e.target.value })
              }
            />
          </div>
        </div>
      </div>

      <div className="settings-group">
        <h3>⚙️ Preferences</h3>
        <div className="setting-item">
          <label>
            <input
              type="checkbox"
              checked={settings.autoFill}
              onChange={(e) =>
                onSaveSettings({ ...settings, autoFill: e.target.checked })
              }
            />
            <span>Enable Auto-fill</span>
          </label>
        </div>
        <div className="setting-item">
          <label>
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={(e) =>
                onSaveSettings({
                  ...settings,
                  notifications: e.target.checked,
                })
              }
            />
            <span>Enable Notifications</span>
          </label>
        </div>
      </div>

      <div className="settings-section">
        <h3>About</h3>
        <p className="info-text">AI Job Assistant v1.0.0</p>
        <p className="info-text">
          Built with React & Chrome Extension API
        </p>
      </div>
    </div>
  );
};

export default SettingsTab;
