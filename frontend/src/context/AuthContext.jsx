import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../lib/api';

const AuthContext = createContext(null);
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const normalizeUser = useCallback((profile) => {
    if (!profile) return null;
    return {
      ...profile,
      role: (profile.role || 'USER').toLowerCase(),
    };
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem('rr_session');
    if (!stored) {
      setLoading(false);
      return;
    }

    const hydrateSession = async () => {
      try {
        const session = JSON.parse(stored);
        if (!session?.id) {
          setLoading(false);
          return;
        }
        const profile = await api.getUserProfile(session.id);
        const normalized = normalizeUser(profile);
        setUser(normalized);
        localStorage.setItem('rr_session', JSON.stringify(normalized));
      } catch {
        localStorage.removeItem('rr_session');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    hydrateSession();
  }, [normalizeUser]);

  const signup = async ({ name, email, password, phone }) => {
    const profile = await api.signup({ name, email, password, phone });
    const normalized = normalizeUser(profile);
    setUser(normalized);
    localStorage.setItem('rr_session', JSON.stringify(normalized));
    return normalized;
  };

  const login = async ({ email, password }) => {
    const profile = await api.login({ email, password });
    const normalized = normalizeUser(profile);
    setUser(normalized);
    localStorage.setItem('rr_session', JSON.stringify(normalized));
    return normalized;
  };

  const refreshProfile = async () => {
    if (!user?.id) return null;
    const profile = await api.getUserProfile(user.id);
    const normalized = normalizeUser(profile);
    setUser(normalized);
    localStorage.setItem('rr_session', JSON.stringify(normalized));
    return normalized;
  };

  const updateProfile = async ({ name, phone }) => {
    if (!user?.id) throw new Error('Not authenticated');
    const profile = await api.updateUserProfile(user.id, { name, phone });
    const normalized = normalizeUser(profile);
    setUser(normalized);
    localStorage.setItem('rr_session', JSON.stringify(normalized));
    return normalized;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('rr_session');
  };

  return (
    <AuthContext.Provider value={{
      user, loading, signup, login, logout, refreshProfile, updateProfile,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin',
      isOwner: user?.role === 'owner',
      isUser: user?.role === 'user',
    }}>
      {children}
    </AuthContext.Provider>
  );
};
