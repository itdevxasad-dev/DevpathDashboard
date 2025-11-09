// src/Components/Dashboard/VideoCourses.jsx
import React, { useState, useEffect } from 'react';

const VideoCourses = () => {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('videoCourses');
    if (saved) setCourses(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('videoCourses', JSON.stringify(courses));
  }, [courses]);

  const handleAdd = () => {
    if (!title.trim() || !url.trim()) return;
    const newCourse = {
      id: Date.now(),
      title: title.trim(),
      url: url.includes('embed') ? url : `https://www.youtube.com/embed/${url.split('v=')[1]?.split('&')[0] || ''}`,
    };
    setCourses([...courses, newCourse]);
    setTitle('');
    setUrl('');
  };

  return (
    <div className="page-container">
      <div className="add-course-card">
        <h3>Yangi kurs qo'shish</h3>
        <input placeholder="Nomi" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input placeholder="YouTube ID (dQw4w9WgXcQ)" value={url} onChange={(e) => setUrl(e.target.value)} />
        <button onClick={handleAdd} className="btn-primary">Qo‘shish</button>
      </div>

      <div className="courses-grid">
        {courses.map(c => (
          <div key={c.id} className="course-card">
            <iframe src={c.url} allowFullScreen></iframe>
            <h4>{c.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoCourses;