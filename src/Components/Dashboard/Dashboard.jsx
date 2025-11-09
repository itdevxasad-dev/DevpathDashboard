// src/Components/Dashboard/DashboardLayout.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const DashboardLayout = ({ children, title = "Boshqaruv Paneli" }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') setDarkMode(true);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const students = JSON.parse(localStorage.getItem('students') || '[]').length;
  const data = [
    { name: 'Yan', students: 40 }, { name: 'Fev', students: 55 },
    { name: 'Mar', students: 70 }, { name: 'Apr', students: 90 },
    { name: 'May', students: 110 }, { name: 'Iyun', students: 127 },
  ];

  return (
    <div className={`container ${sidebarOpen ? '' : 'collapsed'}`}>
      {/* Mobile menu */}
      <button className="toggle-sidebar" onClick={() => setSidebarOpen(!sidebarOpen)}>
        Menu
      </button>

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''} ${sidebarOpen ? '' : 'collapsed'}`}>
        <div className="logo">
          <span>DevPath</span>
        </div>
        <nav>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            <span>Dashboard</span>
          </Link>
          <Link to="/courses" className={location.pathname === '/courses' ? 'active' : ''}>
            <span>Video Kurslar</span>
          </Link>
          <Link to="/students" className={location.pathname === '/students' ? 'active' : ''}>
            <span>O'quvchilar</span>
          </Link>
          <Link to="/status" className={location.pathname === '/status' ? 'active' : ''}>
            <span>Statistika</span>
          </Link>
          <Link to="/settings" className={location.pathname === '/settings' ? 'active' : ''}>
            <span>Sozlamalar</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className={`main-content ${sidebarOpen ? '' : 'collapsed'}`}>
        <header>
          <div>
            <h1>{title}</h1>
            {location.pathname !== '/' && (
              <button onClick={() => navigate('/')} className="btn-back">
                Bosh sahifaga qaytish
              </button>
            )}
          </div>
          <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? 'Sun' : 'Moon'}
          </button>
        </header>

        {/* Dashboard uchun grafik */}
        {location.pathname === '/' && (
          <>
            <div className="stats-grid">
              <div className="stat-card"><h3>O'quvchilar</h3><p>{students}</p></div>
              <div className="stat-card"><h3>Kurslar</h3><p>8</p></div>
              <div className="stat-card"><h3>Aktivlik</h3><p>94%</p></div>
            </div>
            <div className="stat-card" style={{ height: '300px', padding: '1rem' }}>
              <h3>O'quvchilar o'sishi</h3>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="students" stroke="#3b82f6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {/* Boshqa sahifalar uchun content — BU YERDA children o‘tkaziladi */}
        <div className="page-content">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;