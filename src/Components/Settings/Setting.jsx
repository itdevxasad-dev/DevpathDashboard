// src/Components/Dashboard/Settings.jsx
import React, { useState, useEffect } from 'react';
import Dashboard from "../Dashboard/Dashboard"
const Settings = () => {
  const [settings, setSettings] = useState({
    notifications: true,
    emailAlerts: false,
    language: 'uz',
    autoSave: true,
    twoFactor: false,
    theme: 'light',
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedSettings = localStorage.getItem('appSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const saveSettings = () => {
    localStorage.setItem('appSettings', JSON.stringify(settings));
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
    setSettings(defaultSettings);
    localStorage.setItem('appSettings', JSON.stringify(defaultSettings));
  };

  const exportData = () => {
    const data = {
      students: JSON.parse(localStorage.getItem('students') || '[]'),
      settings: settings,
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
    <DashboardLayout title="Sozlamalar">
      <div className="settings-grid">
        {/* Bildirishnomalar */}
        <div className="settings-card">
          <h3>Bildirishnomalar</h3>
          <label><input type="checkbox" checked={settings.notifications} onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })} /> Push</label>
          <label><input type="checkbox" checked={settings.emailAlerts} onChange={(e) => setSettings({ ...settings, emailAlerts: e.target.checked })} /> Email</label>
        </div>

        {/* Tizim */}
        <div className="settings-card">
          <h3>Tizim</h3>
          <label>Til:
            <select value={settings.language} onChange={(e) => setSettings({ ...settings, language: e.target.value })}>
              <option value="uz">O'zbekcha</option>
              <option value="ru">Русский</option>
              <option value="en">English</option>
            </select>
          </label>
          <label><input type="checkbox" checked={settings.autoSave} onChange={(e) => setSettings({ ...settings, autoSave: e.target.checked })} /> Avtosaqlash</label>
        </div>

        {/* Xavfsizlik */}
        <div className="settings-card">
          <h3>Xavfsizlik</h3>
          <label><input type="checkbox" checked={settings.twoFactor} onChange={(e) => setSettings({ ...settings, twoFactor: e.target.checked })} /> 2FA</label>
          <button className="btn-danger">Parolni o'zgartirish</button>
        </div>
      </div>

      <div className="settings-actions">
        <button onClick={saveSettings} className="btn-primary">Saqlash</button>
        <button onClick={resetSettings} className="btn-outline">Qayta tiklash</button>
        <button onClick={exportData} className="btn-success">JSON yuklab olish</button>
      </div>

      {saved && <div className="success-toast">Sozlamalar saqlandi!</div>}
    </DashboardLayout>
  );
};

export default Settings;