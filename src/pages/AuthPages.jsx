import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const location = useLocation();

  const handleLogin = (e) => {
    e.preventDefault();
    try {
      login({ email, password });
      toast.success('Login Successful', 'Welcome back to LuxeStay');
      const from = location.state?.from || '/';
      navigate(from);
    } catch (err) {
      toast.error('Login Failed', err.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="logo-icon">✦</div>
          <h2>Welcome Back</h2>
          <p>Sign in to continue your luxury journey.</p>
        </div>
        <form onSubmit={handleLogin} className="auth-form">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" required className="form-control" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" required className="form-control" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 10 }}>Sign In</button>
        </form>
        <p className="auth-footer">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
      <style>{authStyles}</style>
    </div>
  );
}

export function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const { signup } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const update = (f, v) => setForm(p => ({ ...p, [f]: v }));

  const handleSignup = (e) => {
    e.preventDefault();
    try {
      signup(form);
      toast.success('Account Created', 'Welcome to LuxeStay');
      navigate('/');
    } catch (err) {
      toast.error('Signup Failed', err.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="logo-icon">✦</div>
          <h2>Join LuxeStay</h2>
          <p>Create an account to book your perfect stay.</p>
        </div>
        <form onSubmit={handleSignup} className="auth-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input required className="form-control" value={form.name} onChange={e => update('name', e.target.value)} placeholder="Name" />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" required className="form-control" value={form.email} onChange={e => update('email', e.target.value)} placeholder="Email" />
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input type="tel" required className="form-control" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="Phone" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" required className="form-control" value={form.password} onChange={e => update('password', e.target.value)} placeholder="Password" />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 10 }}>Create Account</button>
        </form>
        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </div>
      <style>{authStyles}</style>
    </div>
  );
}

const authStyles = `
  .auth-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 120px 24px 60px; background: var(--bg); }
  .auth-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; width: 100%; max-width: 440px; padding: 40px; box-shadow: 0 10px 40px rgba(0,0,0,0.5); }
  .auth-header { text-align: center; margin-bottom: 32px; }
  .auth-header .logo-icon { margin: 0 auto 20px; }
  .auth-header h2 { font-size: 1.8rem; font-family: 'Playfair Display', serif; color: var(--text-primary); margin-bottom: 8px; }
  .auth-header p { color: var(--text-secondary); font-size: 0.9rem; }
  .auth-footer { text-align: center; margin-top: 24px; font-size: 0.9rem; color: var(--text-secondary); }
  .auth-footer a { color: #c9a84c; font-weight: 600; text-decoration: none; }
  .auth-footer a:hover { text-decoration: underline; }
`;
