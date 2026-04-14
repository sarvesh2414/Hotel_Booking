import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

// Seed demo user
const SEED_USERS = [
  {
    id: 'u1',
    name: 'Demo User',
    email: 'demo@luxestay.com',
    password: 'demo1234',
    phone: '9876543210',
    role: 'user',
    createdAt: new Date().toISOString(),
    avatar: null,
  }
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(() => {
    const stored = localStorage.getItem('luxe_users');
    return stored ? JSON.parse(stored) : SEED_USERS;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('luxe_session');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    localStorage.setItem('luxe_users', JSON.stringify(users));
  }, [users]);

  const signup = ({ name, email, password, phone }) => {
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }
    const newUser = {
      id: `u_${Date.now()}`,
      name,
      email,
      password,
      phone: phone || '',
      role: 'user',
      createdAt: new Date().toISOString(),
      avatar: null,
    };
    setUsers(prev => [...prev, newUser]);
    const session = { ...newUser };
    delete session.password;
    setUser(session);
    localStorage.setItem('luxe_session', JSON.stringify(session));
    return session;
  };

  const login = ({ email, password }) => {
    const found = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) throw new Error('Invalid email or password.');
    const session = { ...found };
    delete session.password;
    setUser(session);
    localStorage.setItem('luxe_session', JSON.stringify(session));
    return session;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('luxe_session');
  };

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('luxe_session', JSON.stringify(updated));
    setUsers(prev => prev.map(u => u.id === updated.id ? { ...u, ...updates } : u));
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout, updateProfile, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
