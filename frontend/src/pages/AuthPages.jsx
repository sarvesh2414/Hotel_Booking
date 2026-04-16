import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const location = useLocation();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const u = await login({ email, password });
      toast.success('Login Successful', `Welcome back, ${u.name}!`);
      const from = location.state?.from || (u.role === 'admin' ? '/admin' : u.role === 'owner' ? '/owner' : '/');
      navigate(from);
    } catch (err) {
      toast.error('Login Failed', err.message);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role) => {
    const creds = {
      admin: { email: 'admin@royalrooms.com', password: 'admin123' },
      owner: { email: 'owner@royalrooms.com', password: 'owner123' },
      user:  { email: 'user@royalrooms.com',  password: 'user123'  },
    };
    setEmail(creds[role].email);
    setPassword(creds[role].password);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo-icon">👑</div>
          <h2>Welcome Back</h2>
          <p>Sign in to your Royal Rooms account</p>
        </div>

        {/* Demo credential shortcuts */}
        <div className="demo-creds">
          <div className="demo-label">Quick demo login:</div>
          <div className="demo-btns">
            <button type="button" onClick={() => fillDemo('admin')} className="demo-btn red">Admin</button>
            <button type="button" onClick={() => fillDemo('owner')} className="demo-btn blue">Owner</button>
            <button type="button" onClick={() => fillDemo('user')}  className="demo-btn green">User</button>
          </div>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input id="login-email" type="email" required className="form-control" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input id="login-password" type="password" required className="form-control" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 10 }} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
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

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await signup(form);
      toast.success('Account Created!', 'Welcome to Royal Rooms');
      navigate('/');
    } catch (err) {
      toast.error('Signup Failed', err.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo-icon">👑</div>
          <h2>Join Royal Rooms</h2>
          <p>Create your account to book luxury stays</p>
        </div>
        <form onSubmit={handleSignup} className="auth-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input id="signup-name" required className="form-control" value={form.name} onChange={e => update('name', e.target.value)} placeholder="Your full name" />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input id="signup-email" type="email" required className="form-control" value={form.email} onChange={e => update('email', e.target.value)} placeholder="your@email.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input id="signup-phone" type="tel" required className="form-control" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="9876543210" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input id="signup-password" type="password" required className="form-control" value={form.password} onChange={e => update('password', e.target.value)} placeholder="Create a password" />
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
  .auth-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; width: 100%; max-width: 440px; padding: 40px; box-shadow: 0 20px 60px rgba(0,0,0,0.4); }
  .auth-header { text-align: center; margin-bottom: 24px; }
  .auth-logo-icon { font-size: 2.5rem; margin-bottom: 14px; }
  .auth-header h2 { font-size: 1.7rem; font-family: 'Playfair Display', serif; color: var(--text-primary); margin-bottom: 6px; }
  .auth-header p { color: var(--text-secondary); font-size: 0.88rem; }
  .demo-creds { background: var(--overlay-light); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; margin-bottom: 20px; }
  .demo-label { font-size: 0.72rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.06em; font-weight: 700; margin-bottom: 10px; }
  .demo-btns { display: flex; gap: 8px; }
  .demo-btn { flex: 1; padding: 8px; border-radius: 8px; border: 1px solid; font-size: 0.8rem; font-weight: 700; cursor: pointer; transition: all 0.2s; font-family: 'Outfit', sans-serif; }
  .demo-btn.red { background: rgba(239,68,68,0.1); border-color: rgba(239,68,68,0.3); color: #ef4444; }
  .demo-btn.blue { background: rgba(59,130,246,0.1); border-color: rgba(59,130,246,0.3); color: #3b82f6; }
  .demo-btn.green { background: rgba(34,197,94,0.1); border-color: rgba(34,197,94,0.3); color: #22c55e; }
  .demo-btn:hover { opacity: 0.8; transform: translateY(-1px); }
  .auth-footer { text-align: center; margin-top: 20px; font-size: 0.88rem; color: var(--text-secondary); }
  .auth-footer a { color: #c9a84c; font-weight: 600; text-decoration: none; }
  .auth-footer a:hover { text-decoration: underline; }
`;
