import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { fetchUsers, fetchStats } from '../../services/api';

const DashboardLayout = ({ children, title = 'Dashboard' }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersData, statsData] = await Promise.all([
          fetchUsers(),
          fetchStats()
        ]);
        setUsers(usersData.data || []);
        setStats(statsData.data || {});
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  const menuItems = [
    { id: 'dashboard', label: 'Boshqaruv', path: '/', icon: '' },
    { id: 'students', label: 'Oquvchilar', path: '/students', icon: '' },
    { id: 'courses', label: 'Video Darslar', path: '/courses', icon: '' },
    { id: 'settings', label: 'Sozlamalar', path: '/settings', icon: '' }
  ];

  const isActive = (path) => location.pathname === path;

  const containerStyle = {
    display: 'flex',
    minHeight: '100vh',
    background: '#f8fafc'
  };

  const sidebarStyle = {
    width: sidebarOpen ? '280px' : '80px',
    background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
    color: 'white',
    padding: '2rem 1rem',
    transition: 'width 0.3s ease',
    position: 'fixed',
    height: '100vh',
    overflowY: 'auto',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
  };

  const mainContentStyle = {
    marginLeft: sidebarOpen ? '280px' : '80px',
    flex: 1,
    transition: 'margin-left 0.3s ease'
  };

  const headerStyle = {
    background: 'white',
    padding: '1.5rem 2rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const contentStyle = {
    padding: '2rem'
  };

  const toggleButtonStyle = {
    background: '#667eea',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600'
  };

  const menuItemStyle = (active) => ({
    padding: '1rem',
    marginBottom: '0.5rem',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    background: active ? 'rgba(102, 126, 234, 0.2)' : 'transparent',
    borderLeft: active ? '3px solid #667eea' : 'none',
    color: active ? '#667eea' : '#cbd5e1',
    transition: 'all 0.2s ease',
    whiteSpace: 'nowrap'
  });

  const logoStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '2rem',
    color: '#667eea',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  return (
    <div style={containerStyle}>
      {/* Sidebar */}
      <div style={sidebarStyle}>
        <div style={logoStyle}>
          <span></span>
          {sidebarOpen && <span>DevPath</span>}
        </div>

        <nav>
          {menuItems.map(item => (
            <div
              key={item.id}
              style={menuItemStyle(isActive(item.path))}
              onClick={() => navigate(item.path)}
            >
              <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
              {sidebarOpen && <span>{item.label}</span>}
            </div>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div style={mainContentStyle}>
        {/* Header */}
        <div style={headerStyle}>
          <h1 style={{ margin: 0, fontSize: '1.5rem', color: '#1a202c' }}>{title}</h1>
          <button style={toggleButtonStyle} onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? ' Yopish' : 'Ochish '}
          </button>
        </div>

        {/* Page Content */}
        <div style={contentStyle}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
