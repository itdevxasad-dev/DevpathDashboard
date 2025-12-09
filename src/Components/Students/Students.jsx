import React, { useState, useEffect } from 'react';
import { fetchUsers, fetchEnrollments, deleteUser } from '../../services/api';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [usersData, enrollmentsData] = await Promise.all([
          fetchUsers(),
          fetchEnrollments()
        ]);
        setStudents(usersData.data || []);
        setEnrollments(enrollmentsData.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
        setStudents([]);
        setEnrollments([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredStudents = students.filter(student => {
    const matchSearch = 
      (student.firstName + ' ' + student.lastName).toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === 'male') return matchSearch && student.gender === 'Erkak';
    if (filter === 'female') return matchSearch && student.gender === 'Ayol';
    return matchSearch;
  });

  return (
    <div style={{ padding: '2rem' }}>
      <h2>O'quvchilar Ro'yxati</h2>
      
      <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem' }}>
        <input
          type="text"
          placeholder="F.I.Sh yoki email orqali izlash..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '0.75rem',
            borderRadius: '0.375rem',
            border: '1px solid #d1d5db',
            flex: 1,
            fontSize: '0.95rem'
          }}
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            padding: '0.75rem',
            borderRadius: '0.375rem',
            border: '1px solid #d1d5db'
          }}
        >
          <option value="all">Barcha</option>
          <option value="male">Erkaklar</option>
          <option value="female">Ayollar</option>
        </select>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', padding: '2rem' }}>Yuklanmoqda...</p>
      ) : filteredStudents.length > 0 ? (
        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            overflow: 'hidden',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <thead style={{ backgroundColor: '#667eea', color: 'white' }}>
              <tr>
                <th style={{ padding: '1rem', textAlign: 'left' }}>F.I.SH</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Email</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Telefon</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Shahar</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Jinsi</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Kurslar</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Sana</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}></th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => {
                const userEnrollments = enrollments.filter(e => e.userId === student.id);
                return (
                  <tr key={student.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '1rem' }}><strong>{student.firstName} {student.lastName}</strong></td>
                    <td style={{ padding: '1rem' }}>{student.email}</td>
                    <td style={{ padding: '1rem' }}>{student.phone || 'N/A'}</td>
                    <td style={{ padding: '1rem' }}>{student.city || 'N/A'}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.875rem',
                        backgroundColor: student.gender === 'Erkak' ? '#dbeafe' : '#fce7f3',
                        color: student.gender === 'Erkak' ? '#0c4a6e' : '#831843'
                      }}>
                        {student.gender || 'N/A'}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{
                        padding: '0.25rem 0.75rem',
                        borderRadius: '0.25rem',
                        backgroundColor: '#f0fdf4',
                        color: '#166534',
                        fontWeight: 'bold'
                      }}>
                        {userEnrollments.length}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <small>{new Date(student.registeredAt).toLocaleDateString('uz-UZ')}</small>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      <button
                        onClick={async () => {
                          if (!confirm('Bu o\'quvchini o\'chirmoqchimisiz?')) return;
                          try {
                            await deleteUser(student.id);
                            setStudents(prev => prev.filter(s => s.id !== student.id));
                          } catch (err) {
                            alert('O\'chirishda xato yuz berdi');
                          }
                        }}
                        style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                        title="O'chirish"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>Hech qanday o'quvchi topilmadi.</p>
      )}

      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem' }}>
        <p> Jami: <strong>{filteredStudents.length}</strong> o'quvchi |  Jami Ro'yxatdan O'tish: <strong>{enrollments.length}</strong></p>
      </div>
    </div>
  );
};

export default Students;
