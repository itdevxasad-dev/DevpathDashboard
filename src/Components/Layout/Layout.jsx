import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { syncData } from '../../services/api';

const Layout = () => {
  useEffect(() => {
    // Sync localStorage data to server
    const syncDataFn = async () => {
      try {
        const localData = {
          users: JSON.parse(localStorage.getItem('users') || '[]'),
          courses: JSON.parse(localStorage.getItem('courses') || '[]'),
          enrollments: JSON.parse(localStorage.getItem('enrollments') || '[]')
        };
        if (Object.values(localData).some(arr => arr.length > 0)) {
          await syncData(localData);
          console.log('Data synced to server');
        }
      } catch (error) {
        console.error('Failed to sync data:', error);
      }
    };

    syncDataFn();
    const interval = setInterval(syncDataFn, 30000); // Sync every 30 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
