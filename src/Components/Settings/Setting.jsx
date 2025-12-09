import React, { useState, useEffect } from 'react';
import { useUser } from '../../context/UserContext';

const Settings = () => {
  const { user, loginUser } = useUser();
  const [userSettings, setUserSettings] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    bio: user?.bio || '',
  });

  const [appSettings, setAppSettings] = useState({
    notifications: true,
    emailAlerts: false,
    language: 'uz',
    autoSave: true,
    twoFactor: false,
    theme: 'light',
  });

  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    const savedSettings = localStorage.getItem('appSettings');
    if (savedSettings) {
      setAppSettings(JSON.parse(savedSettings));
    }
  }, []);

  const saveUserSettings = () => {
    const updatedUser = { ...user, ...userSettings };
    loginUser(updatedUser);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const saveAppSettings = () => {
    localStorage.setItem('appSettings', JSON.stringify(appSettings));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const resetSettings = () => {
    const defaultSettings = {
      notifications: true,
      emailAlerts: false,
      language: 'uz',
      autoSave: true,
      twoFactor: false,
      theme: 'light',
    };
    setAppSettings(defaultSettings);
    localStorage.setItem('appSettings', JSON.stringify(defaultSettings));
  };

  const exportData = () => {
    const data = {
      userProfile: user,
      appSettings: appSettings,
      exportDate: new Date().toLocaleString('uz-UZ'),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `devpath_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };

  return (
    <div className="settings-container">
      {saved && <div className="success-message">✓ O'zgarishlar saqlandi!</div>}

      <div className="settings-tabs">
        <button 
          className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          👤 Profil
        </button>
        <button 
          className={`tab-btn ${activeTab === 'notifications' ? 'active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          🔔 Bildirishnomalar
        </button>
        <button 
          className={`tab-btn ${activeTab === 'privacy' ? 'active' : ''}`}
          onClick={() => setActiveTab('privacy')}
        >
          🔒 Xavfsizlik
        </button>
      </div>

      {activeTab === 'profile' && (
        <div className="settings-grid">
          <div className="settings-card large">
            <h3>👤 Profil Ma'lumotlari</h3>
            <div className="form-group">
              <label>Ism</label>
              <input 
                type="text" 
                value={userSettings.name}
                onChange={(e) => setUserSettings({...userSettings, name: e.target.value})}
                placeholder="To'liq ismingiz"
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email" 
                value={userSettings.email}
                onChange={(e) => setUserSettings({...userSettings, email: e.target.value})}
                placeholder="example@mail.com"
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Telefon</label>
              <input 
                type="tel" 
                value={userSettings.phone}
                onChange={(e) => setUserSettings({...userSettings, phone: e.target.value})}
                placeholder="+998 XX XXX XX XX"
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Bio</label>
              <textarea 
                value={userSettings.bio}
                onChange={(e) => setUserSettings({...userSettings, bio: e.target.value})}
                placeholder="Sizning haqingizda qisqacha ma'lumot"
                className="form-textarea"
                rows="4"
              />
            </div>
            <button className="btn-primary" onClick={saveUserSettings}>💾 Profil ma'lumotlarini saqlash</button>
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="settings-grid">
          <div className="settings-card">
            <h3>🔔 Bildirishnomalar</h3>
            <div className="setting-item">
              <label>
                <input 
                  type="checkbox" 
                  checked={appSettings.notifications}
                  onChange={(e) => setAppSettings({...appSettings, notifications: e.target.checked})}
                />
                <span>Push bildirishnomalar</span>
              </label>
              <small>Yangi darslar va yangilanishlar haqida bildirishnomalar oling</small>
            </div>
            <div className="setting-item">
              <label>
                <input 
                  type="checkbox" 
                  checked={appSettings.emailAlerts}
                  onChange={(e) => setAppSettings({...appSettings, emailAlerts: e.target.checked})}
                />
                <span>Email bildirishnomalar</span>
              </label>
              <small>Emailingizga yangilanishlar haqida xabar oling</small>
            </div>
          </div>

          <div className="settings-card">
            <h3>🌐 Tizim Sozlamalari</h3>
            <div className="setting-item">
              <label>Til:
                <select 
                  value={appSettings.language}
                  onChange={(e) => setAppSettings({...appSettings, language: e.target.value})}
                  className="select-input"
                >
                  <option value="uz">O'zbekcha</option>
                  <option value="ru">Русский</option>
                  <option value="en">English</option>
                </select>
              </label>
            </div>
            <div className="setting-item">
              <label>
                <input 
                  type="checkbox"
                  checked={appSettings.autoSave}
                  onChange={(e) => setAppSettings({...appSettings, autoSave: e.target.checked})}
                />
                <span>Avtomatik saqlash</span>
              </label>
              <small>O'zgarishlar avtomatik saqlansin</small>
            </div>
            <button className="btn-primary" onClick={saveAppSettings}>💾 Sozlamalarni saqlash</button>
          </div>
        </div>
      )}

      {activeTab === 'privacy' && (
        <div className="settings-grid">
          <div className="settings-card">
            <h3>🔒 Xavfsizlik</h3>
            <div className="setting-item">
              <label>
                <input 
                  type="checkbox"
                  checked={appSettings.twoFactor}
                  onChange={(e) => setAppSettings({...appSettings, twoFactor: e.target.checked})}
                />
                <span>2-faktorli autentifikatsiya</span>
              </label>
              <small>Hisobingizning xavfsizligini oshiring</small>
            </div>
            <button className="btn-outline" style={{marginTop: '1rem'}}>🔐 Parolni o'zgartirish</button>
          </div>

          <div className="settings-card">
            <h3>📊 Ma'lumotlar</h3>
            <button className="btn-primary" onClick={exportData}>📥 Ma'lumotlarni yuklash</button>
            <button 
              className="btn-danger" 
              onClick={resetSettings}
              style={{marginTop: '1rem'}}
            >
              🔄 Standart sozlamalar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
