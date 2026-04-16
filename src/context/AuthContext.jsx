import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_USERS } from '../data/mockData';

const AuthContext = createContext(null);
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(() => {
    const stored = localStorage.getItem('rr_users');
    return stored ? JSON.parse(stored) : MOCK_USERS;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('rr_session');
    if (stored) { try { setUser(JSON.parse(stored)); } catch {} }
    setLoading(false);
  }, []);

  useEffect(() => {
    localStorage.setItem('rr_users', JSON.stringify(users));
  }, [users]);

  const signup = ({ name, email, password, phone }) => {
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('Email already exists. A notification has been sent to your real-time email.');
    }
    const newUser = {
      id: `u_${Date.now()}`,
      name, email, password,
      phone: phone || '',
      role: 'user',
      created_at: new Date().toISOString(),
      last_login_at: new Date().toISOString(),
    };
    setUsers(prev => [...prev, newUser]);
    const session = { ...newUser };
    delete session.password;
    setUser(session);
    localStorage.setItem('rr_session', JSON.stringify(session));
    return session;
  };

  const login = ({ email, password }) => {
    const allUsers = JSON.parse(localStorage.getItem('rr_users') || '[]');
    const found = allUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) throw new Error('Invalid email or password.');
    const session = { ...found };
    delete session.password;
    setUser(session);
    localStorage.setItem('rr_session', JSON.stringify(session));
    return session;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('rr_session');
  };

  return (
    <AuthContext.Provider value={{
      user, loading, users, signup, login, logout,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin',
      isOwner: user?.role === 'owner',
      isUser: user?.role === 'user',
    }}>
      {children}
    </AuthContext.Provider>
  );
};
