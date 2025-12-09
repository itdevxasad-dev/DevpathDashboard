import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { registerUser, loginUserApi } from '../services/api';

const Login = () => {
  const [mode, setMode] = useState('login'); // login or register
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { loginUser, updateUserCourses } = useUser();

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', city: '', gender: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      // try backend
      try {
        const res = await registerUser(form);
        const user = res.data || res.user || res;
        loginUser(user);
        // fetch user courses via backend if available
        if (user && user.id) {
          try {
            const coursesRes = await fetch(`/api/users/${user.id}/courses`);
            if (coursesRes.ok) {
              const json = await coursesRes.json();
              updateUserCourses(json.data || json.courses || json);
            }
          } catch (e) { /* ignore */ }
        }
        navigate('/');
        return;
      } catch (err) {
        // fallback to localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const id = Date.now();
        const newUser = { id, firstName: form.name.split(' ')[0] || form.name, lastName: form.name.split(' ').slice(1).join(' '), name: form.name, email: form.email, phone: form.phone, city: form.city, gender: form.gender, password: form.password, registeredAt: new Date().toISOString() };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        loginUser(newUser);
        navigate('/');
      }
    } catch (err) {
      setError('Ro`yxatdan o`tkazishda xatolik');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      // try backend login
      try {
        const res = await loginUserApi({ phone: form.phone, email: form.email, password: form.password });
        const user = res.data || res.user || res;
        loginUser(user);
        navigate('/');
        return;
      } catch (err) {
        // fallback local
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => (u.phone && u.phone === form.phone) || (u.email && u.email === form.email)) ;
        if (user && (user.password === form.password || !form.password)) {
          loginUser(user);
          navigate('/');
        } else {
          setError('Email/Telefon yoki parol noto`g`ri');
        }
      }
    } catch (err) {
      setError('Login jarayonida xatolik');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ width: 900, display: 'flex', gap: '2rem' }}>
        <div style={{ flex: 1, background: 'white', padding: '2rem', borderRadius: 12 }}>
          <h2>{mode === 'login' ? 'Kirish' : 'Ro`yxatdan o`tish'}</h2>
          <form onSubmit={mode === 'login' ? handleLogin : handleRegister} style={{ display: 'grid', gap: '1rem' }}>
            {mode === 'register' && (
              <input name="name" placeholder="Ism Familiya" value={form.name} onChange={handleChange} />
            )}
            <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
            <input name="phone" placeholder="Telefon (+998... yoki 00...)" value={form.phone} onChange={handleChange} />
            <input type="password" name="password" placeholder="Parol" value={form.password} onChange={handleChange} />
            {mode === 'register' && (
              <>
                <input name="city" placeholder="Shahar" value={form.city} onChange={handleChange} />
                <select name="gender" value={form.gender} onChange={handleChange}>
                  <option value="">Jins</option>
                  <option value="Erkak">Erkak</option>
                  <option value="Ayol">Ayol</option>
                </select>
              </>
            )}

            {error && <div style={{ color: 'crimson' }}>{error}</div>}

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button disabled={loading} style={{ padding: '0.75rem 1.25rem' }}>
                {loading ? 'Kuting...' : (mode === 'login' ? 'Kirish' : 'Ro`yxatdan o`tish')}
              </button>
              <button type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')} style={{ padding: '0.75rem 1.25rem' }}>
                {mode === 'login' ? 'Ro`yxatdan o`tish' : 'Kirish sahifasiga'}
              </button>
            </div>
          </form>
        </div>

        <div style={{ width: 360, color: 'white', padding: '2rem', borderRadius: 12, background: 'linear-gradient(135deg,#667eea,#764ba2)' }}>
          <h3 style={{ color: 'white' }}>Nimalar kutadi?</h3>
          <ul>
            <li>🎬 Video darslar</li>
            <li>📚 Kurslar</li>
            <li>🏆 Sertifikatlar</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Login;
