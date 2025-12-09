import React, { createContext, useContext, useState, useEffect } from 'react';

// User Context yaratish
const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // localStorage dan user ma'lumotlarini yuklash
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const userCourses = localStorage.getItem('userCourses');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (userCourses) {
      setCourses(JSON.parse(userCourses));
    }
    setLoading(false);
  }, []);

  // User login qilganda chaqiriladi
  const loginUser = (userData) => {
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
  };

  // User courses ma'lumotlarini yangilash
  const updateUserCourses = (coursesData) => {
    setCourses(coursesData);
    localStorage.setItem('userCourses', JSON.stringify(coursesData));
  };

  // User logout
  const logout = () => {
    setUser(null);
    setCourses([]);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userCourses');
  };

  return (
    <UserContext.Provider value={{ user, courses, loading, loginUser, updateUserCourses, logout }}>
      {children}
    </UserContext.Provider>
  );
};

// Hook - Context dan foydalanish uchun
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};
