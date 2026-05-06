import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, isAuthenticated, isAdmin, isOwner } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const handleLogout = () => { logout(); navigate('/'); setDropdownOpen(false); };
  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const roleBadge = isAdmin ? { label: 'Admin', color: '#ef4444' } : isOwner ? { label: 'Owner', color: '#3b82f6' } : null;

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">👑</div>
          <div className="logo-text">
            <span className="logo-name">Royal Rooms</span>
            <span className="logo-tagline">Premium Hotel Booking</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="navbar-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/hotels" className={`nav-link ${isActive('/hotels') ? 'active' : ''}`}>Hotels</Link>
          {isAdmin && <Link to="/admin" className={`nav-link nav-special ${isActive('/admin') ? 'active' : ''}`}>⚙ Admin Panel</Link>}
          {isOwner && <Link to="/owner" className={`nav-link nav-special ${isActive('/owner') ? 'active' : ''}`}>🏢 My Dashboard</Link>}
          {isAuthenticated && !isAdmin && !isOwner && (
            <Link to="/bookings" className={`nav-link ${isActive('/bookings') ? 'active' : ''}`}>My Bookings</Link>
          )}
        </div>

        {/* Auth */}
        <div className="navbar-auth">
          {isAuthenticated ? (
            <div className="user-dropdown" ref={dropdownRef}>
              <button className="user-btn" onClick={() => setDropdownOpen(!dropdownOpen)}>
                <div className="user-avatar">{user?.name?.[0]?.toUpperCase() || 'U'}</div>
                <div className="user-info">
                  <span className="user-name">{user?.name?.split(' ')[0]}</span>
                  {roleBadge && <span className="role-badge" style={{ background: roleBadge.color }}>{roleBadge.label}</span>}
                </div>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: dropdownOpen ? 'rotate(180deg)' : '', transition: 'transform 0.2s' }}>
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              {dropdownOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <div className="dropdown-avatar">{user?.name?.[0]?.toUpperCase() || 'U'}</div>
                    <div>
                      <div className="dropdown-name">{user?.name}</div>
                      <div className="dropdown-email">{user?.email}</div>
                      {roleBadge && <div className="dropdown-role" style={{ color: roleBadge.color }}>{roleBadge.label}</div>}
                    </div>
                  </div>
                  <div className="dropdown-divider" />
                  {isAdmin && <Link to="/admin" className="dropdown-item" onClick={() => setDropdownOpen(false)}><span>⚙️</span> Admin Panel</Link>}
                  {isOwner && <Link to="/owner" className="dropdown-item" onClick={() => setDropdownOpen(false)}><span>🏢</span> My Dashboard</Link>}
                  {!isAdmin && !isOwner && <Link to="/bookings" className="dropdown-item" onClick={() => setDropdownOpen(false)}><span>📋</span> My Bookings</Link>}
                  <div className="dropdown-divider" />
                  <button className="dropdown-item danger" onClick={handleLogout}><span>🚪</span> Sign Out</button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-ghost btn-sm">Sign In</Link>
              <Link to="/signup" className="btn btn-primary btn-sm">Join Free</Link>
            </div>
          )}
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <span className={menuOpen ? 'open' : ''} />
            <span className={menuOpen ? 'open' : ''} />
            <span className={menuOpen ? 'open' : ''} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/" className="mobile-link">🏠 Home</Link>
          <Link to="/hotels" className="mobile-link">🏨 Hotels</Link>
          {isAdmin && <Link to="/admin" className="mobile-link">⚙️ Admin Panel</Link>}
          {isOwner && <Link to="/owner" className="mobile-link">🏢 My Dashboard</Link>}
          {isAuthenticated && !isAdmin && !isOwner && <Link to="/bookings" className="mobile-link">📋 My Bookings</Link>}
          {isAuthenticated ? (
            <button onClick={handleLogout} className="mobile-link danger-link">🚪 Sign Out</button>
          ) : (
            <>
              <Link to="/login" className="mobile-link">🔑 Sign In</Link>
              <Link to="/signup" className="mobile-link">✨ Join Free</Link>
            </>
          )}
        </div>
      )}

      <style>{`
        .navbar { position: fixed; top: 0; left: 0; right: 0; z-index: 900; padding: 16px 0; transition: all 0.3s ease; }
        .navbar.scrolled { background: rgba(255,255,255,0.97); backdrop-filter: blur(20px); border-bottom: 1px solid var(--border); padding: 12px 0; box-shadow: 0 4px 30px rgba(0,0,0,0.05); }
        .navbar-inner { display: flex; align-items: center; justify-content: space-between; gap: 24px; }
        .navbar-logo { display: flex; align-items: center; gap: 12px; text-decoration: none; }
        .logo-icon { width: 42px; height: 42px; border-radius: 10px; background: linear-gradient(135deg, #c9a84c, #a8873a); display: flex; align-items: center; justify-content: center; font-size: 1.3rem; box-shadow: 0 4px 15px rgba(201,168,76,0.3); }
        .logo-name { display: block; font-size: 1.25rem; font-weight: 800; color: var(--text-primary); line-height: 1; font-family: 'Playfair Display', serif; }
        .logo-tagline { display: block; font-size: 0.62rem; color: #c9a84c; letter-spacing: 0.1em; text-transform: uppercase; margin-top: 2px; }
        .navbar-links { display: flex; align-items: center; gap: 4px; }
        .nav-link { padding: 8px 16px; border-radius: 30px; color: var(--text-secondary); font-size: 0.9rem; font-weight: 500; transition: all 0.25s; text-decoration: none; }
        .nav-link:hover { color: var(--text-primary); background: var(--overlay-light); }
        .nav-link.active { color: #c9a84c; background: rgba(201,168,76,0.1); }
        .nav-special { color: #c9a84c !important; border: 1px solid rgba(201,168,76,0.2); }
        .nav-special:hover { background: rgba(201,168,76,0.15) !important; }
        .navbar-auth { display: flex; align-items: center; gap: 12px; }
        .auth-buttons { display: flex; gap: 10px; }
        .user-btn { display: flex; align-items: center; gap: 8px; padding: 6px 12px 6px 6px; background: var(--overlay-light); border: 1px solid rgba(255,255,255,0.1); border-radius: 30px; color: var(--text-primary); cursor: pointer; transition: all 0.25s; font-size: 0.9rem; }
        .user-btn:hover { border-color: rgba(201,168,76,0.4); }
        .user-avatar { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, #c9a84c, #a8873a); display: flex; align-items: center; justify-content: center; font-size: 0.85rem; font-weight: 700; color: #fff; }
        .user-info { display: flex; align-items: center; gap: 6px; }
        .user-name { font-weight: 600; }
        .role-badge { font-size: 0.6rem; font-weight: 800; padding: 1px 7px; border-radius: 20px; color: white; text-transform: uppercase; letter-spacing: 0.06em; }
        .user-dropdown { position: relative; }
        .dropdown-menu { position: absolute; top: calc(100% + 10px); right: 0; background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 8px; min-width: 220px; box-shadow: 0 8px 40px rgba(0,0,0,0.5); animation: fadeIn 0.2s ease; }
        .dropdown-header { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px; }
        .dropdown-avatar { width: 40px; height: 40px; border-radius: 50%; flex-shrink: 0; background: linear-gradient(135deg, #c9a84c, #a8873a); display: flex; align-items: center; justify-content: center; font-size: 1rem; font-weight: 700; color: #fff; }
        .dropdown-name { font-weight: 600; font-size: 0.9rem; color: var(--text-primary); }
        .dropdown-email { font-size: 0.72rem; color: var(--text-secondary); }
        .dropdown-role { font-size: 0.7rem; font-weight: 700; margin-top: 2px; }
        .dropdown-divider { height: 1px; background: var(--border); margin: 6px 0; }
        .dropdown-item { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px; color: var(--text-secondary); font-size: 0.88rem; cursor: pointer; transition: all 0.2s; width: 100%; background: none; border: none; text-align: left; text-decoration: none; font-family: 'Outfit', sans-serif; }
        .dropdown-item:hover { background: var(--overlay-light); color: var(--text-primary); }
        .dropdown-item.danger:hover { background: rgba(239,68,68,0.1); color: #ef4444; }
        .hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; padding: 4px; cursor: pointer; }
        .hamburger span { width: 24px; height: 2px; background: var(--text-primary); border-radius: 2px; transition: all 0.3s; display: block; }
        .mobile-menu { display: flex; flex-direction: column; gap: 4px; padding: 16px; background: rgba(255,255,255,0.98); border-top: 1px solid var(--border); }
        .mobile-link { padding: 12px 16px; border-radius: 10px; color: var(--text-secondary); font-size: 0.95rem; text-decoration: none; background: none; border: none; text-align: left; cursor: pointer; transition: all 0.2s; font-family: 'Outfit', sans-serif; }
        .mobile-link:hover { background: var(--overlay-light); color: var(--text-primary); }
        .danger-link:hover { color: #ef4444 !important; }
        @media (max-width: 768px) { .navbar-links { display: none; } .auth-buttons { display: none; } .user-name { display: none; } .hamburger { display: flex; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </nav>
  );
}
