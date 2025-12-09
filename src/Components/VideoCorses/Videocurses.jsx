// src/Components/Dashboard/VideoCourses.jsx
import React, { useState, useEffect } from 'react';
import { createCourse as apiCreateCourse, fetchCourses } from '../../services/api';

const toEmbed = (input) => {
  if (!input) return '';
  // if full url contains watch?v= or youtu.be
  try {
    if (input.includes('youtube.com') || input.includes('youtu.be')) {
      const u = new URL(input.startsWith('http') ? input : `https://${input}`);
      if (u.hostname.includes('youtu.be')) {
        const id = u.pathname.slice(1);
        return `https://www.youtube.com/embed/${id}`;
      }
      const v = u.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}`;
    }
  } catch (e) {
    // not a full url, maybe an ID
  }
  // treat as id
  const id = input.includes('v=') ? input.split('v=')[1].split('&')[0] : input;
  return `https://www.youtube.com/embed/${id}`;
};

const VideoCourses = () => {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const localKey = 'videoCourses';

  useEffect(() => {
    const load = async () => {
      // try backend first
      try {
        const res = await fetch('/api/courses');
        if (res.ok) {
          const json = await res.json();
          setCourses(Array.isArray(json.data) ? json.data : json);
          return;
        }
      } catch (err) {
        // fallback
      }

      const saved = localStorage.getItem(localKey);
      if (saved) setCourses(JSON.parse(saved));
    };
    load();
  }, []);

  useEffect(() => {
    localStorage.setItem(localKey, JSON.stringify(courses));
  }, [courses]);

  const handleAdd = async () => {
    if (!title.trim() || !url.trim()) return alert('Iltimos, nom va video link kiriting');
    const embed = toEmbed(url.trim());
    const newCourse = {
      title: title.trim(),
      description: description.trim(),
      price: Number(price) || 0,
      videoUrl: embed,
      createdAt: new Date().toISOString()
    };

    setLoading(true);
    // try backend
    try {
      const created = await apiCreateCourse(newCourse);
      // backend returns created object
      setCourses(prev => [created.data || created, ...prev]);
    } catch (err) {
      // fallback to localStorage
      const localCourse = { id: Date.now(), ...newCourse };
      setCourses(prev => [localCourse, ...prev]);
    } finally {
      setLoading(false);
      setTitle(''); setDescription(''); setPrice(''); setUrl('');
    }
  };

  return (
    <div className="page-container">
      <div className="add-course-card">
        <h3>Yangi kurs qo'shish</h3>
        <input placeholder="Nomi" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea placeholder="Tavsif" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
        <input placeholder="Narxi (USD)" value={price} onChange={(e) => setPrice(e.target.value)} />
        <input placeholder="YouTube URL yoki ID" value={url} onChange={(e) => setUrl(e.target.value)} />
        <button onClick={handleAdd} className="btn-primary" disabled={loading}>{loading ? 'Saqlanmoqda...' : 'Qo‘shish'}</button>
      </div>

      <div className="courses-grid">
        {courses.map((c) => (
          <div key={c.id || c._id || c.title} className="course-card">
            <div className="course-thumbnail">
              <iframe src={c.videoUrl || c.url || c.video} title={c.title} allowFullScreen></iframe>
              <div className="play-overlay">▶</div>
            </div>
            <div className="course-info">
              <h4>{c.title}</h4>
              <div className="course-meta">
                <span>{c.price ? `$${c.price}` : 'Bepul'}</span>
                <span className="created-at">{new Date(c.createdAt || c.created_at || Date.now()).toLocaleDateString()}</span>
              </div>
              <p style={{ marginTop: '0.5rem', color: '#64748b' }}>{c.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoCourses;