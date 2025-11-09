// src/Components/Dashboard/Students.jsx
import React, { useState, useEffect } from 'react';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('students') || '[]');
    setStudents(saved);
  }, []);

  const filtered = students.filter(s =>
    s.phone.includes(search) || s.time.includes(search)
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>O'quvchilar</h2>
        <p>Jami: {students.length} ta</p>
      </div>

      {/* Qidiruv */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Telefon yoki vaqt bo'yicha qidiring..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Jadval */}
      <div className="table-container">
        <table className="students-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Telefon</th>
              <th>Parol</th>
              <th>Ro'yxatdan o'tgan</th>
              <th>Amal</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td><code>{s.phone}</code></td>
                <td><code>{s.password}</code></td>
                <td>{s.time}</td>
                <td>
                  <button className="btn-small">Ko'rish</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="no-data">Hech narsa topilmadi</p>
        )}
      </div>
    </div>
  );
};

export default Students;