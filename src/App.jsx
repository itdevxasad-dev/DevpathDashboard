import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';

import Loading from './Components/Loading';
import DashboardLayout from './Components/Dashboard/Dashboard';
import { ThemeProvider } from './context/ThemeContext';
import { UserProvider } from './context/UserContext';
import Login from './Pages/Login';

// Dashboard Pages
import Students from './Components/Students/Students';
import Status from './Components/Status/Status';
import Settings from './Components/Settings/Setting';
import VideoCourses from './Components/VideoCorses/Videocurses';

function AppContent() {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      {loading && <Loading />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<DashboardLayout title="Boshqaruv Paneli" />} />
        <Route path="/courses" element={<DashboardLayout title="Video Kurslar"><VideoCourses /></DashboardLayout>} />
        <Route path="/students" element={<DashboardLayout title="Oquvchilar"><Students /></DashboardLayout>} />
        <Route path="/status" element={<DashboardLayout title="Statistika"><Status /></DashboardLayout>} />
        <Route path="/settings" element={<DashboardLayout title="Sozlamalar"><Settings /></DashboardLayout>} />

        <Route
          path="*"
          element={
            <div style={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(to right bottom, #f3e8ff, #fce7f3)'
            }}>
              <div style={{
                textAlign: 'center',
                padding: '2.5rem',
                backgroundColor: 'white',
                borderRadius: '1.5rem',
                boxShadow: '0 20px 25px rgba(0,0,0,0.1)'
              }}>
                <h1 style={{ fontSize: '3.75rem', fontWeight: 'bold', color: '#dc2626', marginBottom: '1rem' }}>404</h1>
                <p style={{ fontSize: '1.5rem', color: '#374151', marginBottom: '2rem' }}>
                  Sahifa topilmadi
                </p>
                <button
                  onClick={() => window.location.href = '/'}
                  style={{
                    padding: '1rem 2.5rem',
                    background: 'linear-gradient(to right, #9333ea, #ec4899)',
                    color: 'white',
                    borderRadius: '0.75rem',
                    fontWeight: 'bold',
                    fontSize: '1.125rem',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'transform 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                  Bosh sahifaga qaytish
                </button>
              </div>
            </div>
          }
        />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </UserProvider>
    </ThemeProvider>
  );
}
