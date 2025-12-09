import React, { useState, useEffect } from 'react';

const VideoCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    youtubeUrl: '',
    title: '',
    description: '',
    price: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3001/api/courses');
      const data = await response.json();
      setCourses(data.data || []);
    } catch (error) {
      console.error('Error loading courses:', error);
      setMessage({ type: 'error', text: 'Kurslarni yuklashda xatolik' });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const extractVideoId = (url) => {
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([\\w-]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (!formData.youtubeUrl || !formData.title || !formData.description || !formData.price) {
      setMessage({ type: 'error', text: 'Barcha maydonlarni to\\'ldiring' });
      return;
    }

    const videoId = extractVideoId(formData.youtubeUrl);
    if (!videoId) {
      setMessage({ type: 'error', text: 'YouTube URL notog\\'ri. Misol: https://youtu.be/abc123' });
      return;
    }

    try {
      const response = await fetch('http://localhost:3001/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          price: parseFloat(formData.price),
          youtubeUrl: formData.youtubeUrl,
          videoId: videoId
        })
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Kurs muvaffaqiyatli qoshildi!' });
        setFormData({ youtubeUrl: '', title: '', description: '', price: '' });
        setShowForm(false);
        loadCourses();
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Kurs qoshishda xatolik' });
    }
  };

  const cardStyle = {
    background: 'white',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '1.5rem'
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    fontSize: '0.95rem',
    marginBottom: '1rem',
    fontFamily: 'inherit',
    boxSizing: 'border-box'
  };

  const buttonStyle = {
    padding: '0.75rem 1.5rem',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer'
  };

  const messageStyle = {
    padding: '1rem',
    borderRadius: '8px',
    marginBottom: '1.5rem',
    background: message.type === 'error' ? '#fff5f5' : '#f0fff4',
    color: message.type === 'error' ? '#c53030' : '#22543d',
    border: message.type === 'error' ? '1px solid #feb2b2' : '1px solid #9ae6b4'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem'
  };

  const videoCardStyle = {
    background: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s'
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Video Darslar</h2>
        <button style={buttonStyle} onClick={() => setShowForm(!showForm)}>
          {showForm ? ' Bekor qilish' : '+ Kurs Qoshish'}
        </button>
      </div>

      {message.text && <div style={messageStyle}>{message.text}</div>}

      {showForm && (
        <div style={cardStyle}>
          <h3 style={{ margin: '0 0 1.5rem 0' }}>Yangi Kurs Qoshish</h3>
          <form onSubmit={handleSubmit}>
            <input
              style={inputStyle}
              type="text"
              name="youtubeUrl"
              placeholder="YouTube URL (misol: https://youtu.be/abc123)"
              value={formData.youtubeUrl}
              onChange={handleInputChange}
            />
            <input
              style={inputStyle}
              type="text"
              name="title"
              placeholder="Kurs Nomi"
              value={formData.title}
              onChange={handleInputChange}
            />
            <textarea
              style={{...inputStyle, minHeight: '100px', resize: 'vertical'}}
              name="description"
              placeholder="Kurs Tavsifi"
              value={formData.description}
              onChange={handleInputChange}
            />
            <input
              style={inputStyle}
              type="number"
              name="price"
              placeholder="Narxi (som)"
              value={formData.price}
              onChange={handleInputChange}
              min="0"
              step="1000"
            />
            <button type="submit" style={buttonStyle}>Kurs Qoshish</button>
          </form>
        </div>
      )}

      {loading ? (
        <p style={{ textAlign: 'center', color: '#64748b' }}>Yuklanmoqda...</p>
      ) : courses.length > 0 ? (
        <div style={gridStyle}>
          {courses.map(course => (
            <div key={course.id} style={videoCardStyle}>
              <div style={{ position: 'relative', background: '#000', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
                <iframe
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    border: 'none'
                  }}
                  src={'https://www.youtube.com/embed/' + (course.videoId || '')}
                  title={course.title}
                  allowFullScreen
                />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>{course.title}</h3>
                <p style={{ margin: '0 0 1rem 0', color: '#64748b', fontSize: '0.9rem' }}>
                  {course.description.substring(0, 100)}...
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#667eea' }}>
                    {course.price.toLocaleString()} som
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ ...cardStyle, textAlign: 'center', color: '#64748b' }}>
          <p>Hozircha kurs yoq. Yangi kurs qoshing!</p>
        </div>
      )}
    </div>
  );
};

export default VideoCourses;
