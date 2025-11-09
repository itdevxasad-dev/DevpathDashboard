// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './Components/Dashboard/Dashboard';
import Settings from "../src/Components/Settings/Setting"
import Students from './Components/Students/Students';
import Status from './Components/Status/Status';
import VideoCourses from './Components/VideoCorses/Videocurses';
const App = () => {
  return (
    <Router>
      <Routes>
        {/* Dashboard - grafik bilan */}
        <Route path="/" element={<Dashboard title="Boshqaruv Paneli" />} />

        {/* Boshqa sahifalar - DashboardLayout ichida */}
        <Route
          path="/courses"
          element={
            <Dashboard title="Video Kurslar">
              <VideoCourses />
            </Dashboard>
          }
        />
        <Route
          path="/students"
          element={
            <Dashboard title="O'quvchilar">
              <Students />
            </Dashboard>
          }
        />
        <Route
          path="/status"
          element={
            <Dashboard title="Statistika">
              <Status />
            </Dashboard>
          }
        />
        <Route
          path="/settings"
          element={
            <Dashboard title="Sozlamalar">
              <Settings />
            </Dashboard>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;