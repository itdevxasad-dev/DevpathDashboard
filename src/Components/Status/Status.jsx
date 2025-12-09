import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { fetchUsers, fetchStats } from '../../services/api';

const Status = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchStats();
        setStats(data.data || null);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const genderData = stats ? [
    { name: 'Erkaklar', value: stats.maleUsers || 0, color: '#667eea' },
    { name: 'Ayollar', value: stats.femaleUsers || 0, color: '#ec4899' },
  ] : [];

  const citiesData = stats?.topCities || [];

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Statistika va Tahlil</h2>
      
      {loading ? (
        <p>Yuklanmoqda...</p>
      ) : (
        <>
          {/* Gender Distribution */}
          {genderData.length > 0 && genderData[0].value + genderData[1].value > 0 && (
            <div className="stat-card" style={{ height: '350px', padding: '1.5rem', marginBottom: '2rem' }}>
              <h3> Jinsi bo'yicha Taqsimot</h3>
              <ResponsiveContainer width="100%" height="90%">
                <PieChart>
                  <Pie
                    data={genderData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {genderData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Top Cities */}
          {citiesData.length > 0 && (
            <div className="stat-card" style={{ height: '350px', padding: '1.5rem', marginBottom: '2rem' }}>
              <h3> Shaharlar bo'yicha Taqsimot</h3>
              <ResponsiveContainer width="100%" height="90%">
                <BarChart data={citiesData}>
                  <XAxis dataKey="city" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#764ba2" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Summary Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <h3> Jami O'quvchilar</h3>
              <p className="stat-number">{stats?.totalUsers || 0}</p>
            </div>
            <div className="stat-card">
              <h3> Jami Yozilishlar</h3>
              <p className="stat-number">{stats?.totalEnrollments || 0}</p>
            </div>
            <div className="stat-card">
              <h3> Jami Daromad</h3>
              <p className="stat-number">{(stats?.totalRevenue || 0).toLocaleString()}</p>
            </div>
            <div className="stat-card">
              <h3> Jami Kurslar</h3>
              <p className="stat-number">{stats?.courseStats?.length || 0}</p>
            </div>
          </div>

          {/* Course Stats */}
          {stats?.courseStats && stats.courseStats.length > 0 && (
            <div className="stat-card" style={{ marginTop: '2rem' }}>
              <h3> Kurs Statistikasi</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                {stats.courseStats.map((course, index) => (
                  <div key={index} style={{
                    padding: '1rem',
                    background: '#f3f4f6',
                    borderRadius: '0.5rem',
                    border: '1px solid #e5e7eb'
                  }}>
                    <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{course.name}</p>
                    <p style={{ color: '#667eea', fontSize: '1.5rem', fontWeight: 'bold' }}>
                      {course.enrollments} 
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Status;
