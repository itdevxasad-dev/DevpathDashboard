// src/Components/Dashboard/Status.jsx
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Status = () => {
  const totalStudents = JSON.parse(localStorage.getItem('students') || '[]').length;
  const barData = [
    { name: 'Dush', students: 12 },
    { name: 'Sesh', students: 19 },
    { name: 'Chor', students: 15 },
    { name: 'Pay', students: 22 },
    { name: 'Jum', students: 28 },
    { name: 'Shan', students: 31 },
    { name: 'Yak', students: 18 },
  ];

  const pieData = [
    { name: 'Faol', value: 94, color: '#10b981' },
    { name: 'Passiv', value: 6, color: '#ef4444' },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Statistika</h2>
        <p>Oxirgi 7 kunlik faollik</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card large">
          <h3>Jami O'quvchilar</h3>
          <p className="big-number">{totalStudents}</p>
          <small className="text-success">+12% o'tgan haftaga nisbatan</small>
        </div>
        <div className="stat-card large">
          <h3>Kurslar soni</h3>
          <p className="big-number">8</p>
          <small>Aktiv</small>
        </div>
      </div>

      {/* Grafiklar */}
      <div className="charts-row">
        <div className="chart-card">
          <h3>Haftalik faollik</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="students" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Aktivlik darajasi</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="pie-legend">
            {pieData.map((item) => (
              <div key={item.name}>
                <span style={{ color: item.color }}>●</span> {item.name}: {item.value}%
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Status;