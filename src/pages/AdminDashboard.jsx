import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { MOCK_HOTELS, MOCK_ROOMS, MOCK_OWNERS, getHotelById, getRoomById, getUserById } from '../data/mockData';

export default function AdminDashboard() {
  const { user, users } = useAuth();
  const { bookings, payments, emailLogs } = useBookings();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const [allRooms, setAllRooms] = useState(() => {
    const stored = localStorage.getItem('rr_rooms');
    return stored ? JSON.parse(stored) : MOCK_ROOMS;
  });
  const allHotels = MOCK_HOTELS;

  const totalRevenue = payments.filter(p => p.status === 'success').reduce((s, p) => s + Number(p.amount), 0);
  const confirmedBookings = bookings.filter(b => b.status === 'confirmed');
  const allUsers = users || [];

  const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
  const fmtM = (d) => d ? new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';

  const tabs = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'users', label: '👥 Users' },
    { id: 'hotels', label: '🏨 Hotels & Rooms' },
    { id: 'bookings', label: '📋 All Bookings' },
    { id: 'payments', label: '💳 Payments' },
    { id: 'emails', label: '📧 Email Logs' },
  ];

  const roleColor = { admin: '#ef4444', owner: '#3b82f6', user: '#22c55e' };

  return (
    <div className="dashboard-page">
      {/* Sidebar */}
      <div className="dash-sidebar">
        <div className="dash-brand">
          <div className="dash-brand-icon">👑</div>
          <div>
            <div className="dash-brand-name">Royal Rooms</div>
            <div className="dash-brand-sub">Admin Panel</div>
          </div>
        </div>
        <div className="dash-owner-info">
          <div className="dash-avatar">{user?.name?.[0]?.toUpperCase()}</div>
          <div>
            <div className="dash-owner-name">{user?.name}</div>
            <div className="dash-owner-badge" style={{ background: '#ef4444' }}>Super Admin</div>
          </div>
        </div>
        <nav className="dash-nav">
          {tabs.map(t => (
            <button key={t.id} className={`dash-nav-btn ${activeTab === t.id ? 'active' : ''}`} onClick={() => setActiveTab(t.id)}>
              {t.label}
            </button>
          ))}
        </nav>
        <button className="dash-back-btn" onClick={() => navigate('/')}>← Back to Site</button>
      </div>

      {/* Main Content */}
      <div className="dash-main">
        <div className="dash-topbar">
          <h1 className="dash-title">{tabs.find(t => t.id === activeTab)?.label}</h1>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            Last updated: {fmtM(new Date().toISOString())}
          </div>
        </div>

        <div className="dash-content">

          {/* ─── OVERVIEW ─── */}
          {activeTab === 'overview' && (
            <div>
              <div className="stats-grid">
                <div className="stat-card"><div className="stat-icon" style={{ background: 'rgba(59,130,246,0.15)', color: '#3b82f6' }}>👥</div><div><div className="stat-val">{allUsers.length}</div><div className="stat-label">Total Users</div></div></div>
                <div className="stat-card"><div className="stat-icon" style={{ background: 'rgba(201,168,76,0.15)', color: '#c9a84c' }}>🏨</div><div><div className="stat-val">{allHotels.length}</div><div className="stat-label">Total Hotels</div></div></div>
                <div className="stat-card"><div className="stat-icon" style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e' }}>📋</div><div><div className="stat-val">{confirmedBookings.length}</div><div className="stat-label">Active Bookings</div></div></div>
                <div className="stat-card"><div className="stat-icon" style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b' }}>💰</div><div><div className="stat-val">₹{totalRevenue.toLocaleString('en-IN')}</div><div className="stat-label">Total Revenue</div></div></div>
                <div className="stat-card"><div className="stat-icon" style={{ background: 'rgba(239,68,68,0.15)', color: '#ef4444' }}>❌</div><div><div className="stat-val">{bookings.filter(b => b.status === 'cancelled').length}</div><div className="stat-label">Cancellations</div></div></div>
                <div className="stat-card"><div className="stat-icon" style={{ background: 'rgba(168,139,250,0.15)', color: '#a78bfa' }}>🛏</div><div><div className="stat-val">{allRooms.length}</div><div className="stat-label">Total Rooms</div></div></div>
                <div className="stat-card"><div className="stat-icon" style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e' }}>✅</div><div><div className="stat-val">{allRooms.filter(r => r.status === 'available').length}</div><div className="stat-label">Available Rooms</div></div></div>
                <div className="stat-card"><div className="stat-icon" style={{ background: 'rgba(107,114,128,0.15)', color: '#9aa0b4' }}>📧</div><div><div className="stat-val">{emailLogs.length}</div><div className="stat-label">Emails Sent</div></div></div>
              </div>

              {/* Quick stats by role */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 24 }}>
                <div className="section-card">
                  <h3 className="section-card-title">Users by Role</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {['admin', 'owner', 'user'].map(role => {
                      const count = allUsers.filter(u => u.role === role).length;
                      const pct = Math.round((count / allUsers.length) * 100) || 0;
                      return (
                        <div key={role}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{role}</span>
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: roleColor[role] }}>{count}</span>
                          </div>
                          <div style={{ height: 6, background: 'var(--border)', borderRadius: 3 }}>
                            <div style={{ height: '100%', width: `${pct}%`, background: roleColor[role], borderRadius: 3, transition: 'width 0.5s' }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="section-card">
                  <h3 className="section-card-title">Rooms by Category</h3>
                  {['Single Room', 'Double Room', 'Luxury Room'].map(rt => {
                    const count = allRooms.filter(r => r.room_type === rt).length;
                    const typeColor = rt === 'Luxury Room' ? '#c9a84c' : rt === 'Double Room' ? '#3b82f6' : '#22c55e';
                    return (
                      <div key={rt} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                        <span className="room-type-badge" style={{ background: `${typeColor}20`, color: typeColor, border: `1px solid ${typeColor}40`, padding: '3px 10px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 700 }}>{rt}</span>
                        <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{count} rooms</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent Bookings */}
              <div className="section-card" style={{ marginTop: 20 }}>
                <h3 className="section-card-title">Recent Bookings</h3>
                <table className="data-table">
                  <thead><tr><th>Booking ID</th><th>Guest</th><th>Hotel</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
                  <tbody>
                    {bookings.slice(0, 5).map(b => {
                      const guest = getUserById(b.user_id);
                      const hotel = getHotelById(b.hotel_id);
                      return (
                        <tr key={b.id}>
                          <td><code style={{ color: '#c9a84c', fontSize: '0.78rem' }}>{b.id.toUpperCase()}</code></td>
                          <td>{guest?.name || b.guestName || '—'}</td>
                          <td>{hotel?.name || b.hotelName || '—'}</td>
                          <td>₹{Number(b.total).toLocaleString('en-IN')}</td>
                          <td><span className={`badge-pill ${b.status === 'confirmed' ? 'green' : 'red'}`}>{b.status}</span></td>
                          <td>{fmt(b.created_at || b.createdAt)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ─── USERS ─── */}
          {activeTab === 'users' && (
            <div className="section-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <h3 className="section-card-title" style={{ margin: 0 }}>All Registered Users ({allUsers.length})</h3>
              </div>
              <table className="data-table">
                <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Joined</th><th>Last Login</th></tr></thead>
                <tbody>
                  {allUsers.map(u => (
                    <tr key={u.id}>
                      <td><code style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{u.id}</code></td>
                      <td><strong style={{ color: 'var(--text-primary)' }}>{u.name}</strong></td>
                      <td>{u.email}</td>
                      <td>{u.phone || '—'}</td>
                      <td><span className="badge-pill" style={{ background: `${roleColor[u.role]}20`, color: roleColor[u.role], border: `1px solid ${roleColor[u.role]}40` }}>{u.role}</span></td>
                      <td>{fmt(u.created_at)}</td>
                      <td>{fmt(u.last_login_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ─── HOTELS & ROOMS ─── */}
          {activeTab === 'hotels' && (
            <div>
              {allHotels.map(hotel => {
                const owner = MOCK_OWNERS.find(o => o.id === hotel.owner_id);
                const hotelRooms = allRooms.filter(r => r.hotel_id === hotel.id);
                return (
                  <div key={hotel.id} className="section-card" style={{ marginBottom: 20 }}>
                    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', marginBottom: 16 }}>
                      <img src={hotel.image} alt={hotel.name} style={{ width: 80, height: 70, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} onError={e => { e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&q=60'; }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <h3 style={{ color: 'var(--text-primary)', fontSize: '1rem', fontWeight: 700, marginBottom: 4 }}>{hotel.name}</h3>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>📍 {hotel.location} &nbsp;·&nbsp; 👤 Owner: {owner?.name || '—'}</div>
                          </div>
                          <span className={`badge-pill ${hotel.status === 'active' ? 'green' : 'gray'}`}>{hotel.status}</span>
                        </div>
                      </div>
                    </div>
                    <table className="data-table">
                      <thead><tr><th>Room ID</th><th>Category</th><th>Price/Night</th><th>Capacity</th><th>Status</th><th>Amenities</th></tr></thead>
                      <tbody>
                        {hotelRooms.map(room => {
                          const typeColor = room.room_type === 'Luxury Room' ? '#c9a84c' : room.room_type === 'Double Room' ? '#3b82f6' : '#22c55e';
                          return (
                            <tr key={room.id}>
                              <td><code style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{room.id}</code></td>
                              <td><span style={{ background: `${typeColor}20`, color: typeColor, border: `1px solid ${typeColor}40`, padding: '3px 10px', borderRadius: 20, fontSize: '0.72rem', fontWeight: 700 }}>{room.room_type}</span></td>
                              <td><strong>₹{Number(room.price).toLocaleString('en-IN')}</strong></td>
                              <td>👥 {room.capacity}</td>
                              <td><span className={`badge-pill ${room.status === 'available' ? 'green' : room.status === 'booked' ? 'red' : 'yellow'}`}>{room.status}</span></td>
                              <td style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', maxWidth: 200 }}>{(room.amenities || []).slice(0, 3).join(', ')}{(room.amenities || []).length > 3 ? '...' : ''}</td>
                            </tr>
                          );
                        })}
                        {hotelRooms.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text-secondary)' }}>No rooms configured</td></tr>}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          )}

          {/* ─── ALL BOOKINGS ─── */}
          {activeTab === 'bookings' && (
            <div className="section-card">
              <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="section-card-title" style={{ margin: 0 }}>All Bookings ({bookings.length})</h3>
                <div style={{ display: 'flex', gap: 8 }}>
                  <span className="badge-pill green">{confirmedBookings.length} confirmed</span>
                  <span className="badge-pill red">{bookings.filter(b => b.status === 'cancelled').length} cancelled</span>
                </div>
              </div>
              <table className="data-table">
                <thead><tr><th>Booking ID</th><th>Guest</th><th>Hotel</th><th>Room</th><th>Check-In</th><th>Check-Out</th><th>Nights</th><th>Total</th><th>Status</th></tr></thead>
                <tbody>
                  {bookings.length === 0 && <tr><td colSpan={9} style={{ textAlign: 'center', padding: 32 }}>No bookings found</td></tr>}
                  {bookings.map(b => {
                    const guest = getUserById(b.user_id);
                    const hotel = getHotelById(b.hotel_id);
                    const room = allRooms.find(r => r.id === b.room_id);
                    return (
                      <tr key={b.id}>
                        <td><code style={{ color: '#c9a84c', fontSize: '0.78rem' }}>{b.id.toUpperCase()}</code></td>
                        <td>{guest?.name || b.guestName || '—'}</td>
                        <td style={{ maxWidth: 160 }}>{hotel?.name || b.hotelName || '—'}</td>
                        <td>{room?.room_type || b.roomType || '—'}</td>
                        <td>{fmt(b.check_in || b.checkIn)}</td>
                        <td>{fmt(b.check_out || b.checkOut)}</td>
                        <td>{b.nights || '—'}</td>
                        <td><strong>₹{Number(b.total).toLocaleString('en-IN')}</strong></td>
                        <td><span className={`badge-pill ${b.status === 'confirmed' ? 'green' : 'red'}`}>{b.status}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* ─── PAYMENTS ─── */}
          {activeTab === 'payments' && (
            <div className="section-card">
              <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="section-card-title" style={{ margin: 0 }}>All Payments ({payments.length})</h3>
                <div style={{ fontWeight: 800, color: '#c9a84c', fontSize: '1.1rem' }}>
                  Total Revenue: ₹{totalRevenue.toLocaleString('en-IN')}
                </div>
              </div>
              <table className="data-table">
                <thead><tr><th>Transaction ID</th><th>Booking ID</th><th>Guest</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {payments.length === 0 && <tr><td colSpan={7} style={{ textAlign: 'center', padding: 32 }}>No payments found</td></tr>}
                  {payments.map(p => {
                    const booking = bookings.find(b => b.id === p.booking_id);
                    const guest = booking ? getUserById(booking.user_id) : null;
                    return (
                      <tr key={p.id}>
                        <td><code style={{ fontSize: '0.75rem', color: '#c9a84c' }}>{p.transaction_id}</code></td>
                        <td><code style={{ fontSize: '0.75rem' }}>{p.booking_id?.toUpperCase()}</code></td>
                        <td>{guest?.name || '—'}</td>
                        <td><strong>₹{Number(p.amount).toLocaleString('en-IN')}</strong></td>
                        <td style={{ textTransform: 'capitalize' }}>{p.payment_method}</td>
                        <td><span className={`badge-pill ${p.status === 'success' ? 'green' : p.status === 'refunded' ? 'yellow' : 'red'}`}>{p.status}</span></td>
                        <td>{fmtM(p.payment_date)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* ─── EMAIL LOGS ─── */}
          {activeTab === 'emails' && (
            <div className="section-card">
              <div style={{ marginBottom: 16 }}>
                <h3 className="section-card-title" style={{ margin: 0 }}>All Email Logs ({emailLogs.length})</h3>
              </div>
              <table className="data-table">
                <thead><tr><th>ID</th><th>To</th><th>Subject</th><th>Type</th><th>Status</th><th>Sent At</th></tr></thead>
                <tbody>
                  {emailLogs.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: 32 }}>No email logs</td></tr>}
                  {emailLogs.map(e => (
                    <tr key={e.id}>
                      <td><code style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{e.id}</code></td>
                      <td>{e.to_email}</td>
                      <td style={{ maxWidth: 240, fontSize: '0.82rem' }}>{e.subject}</td>
                      <td><span className={`badge-pill ${e.type === 'booking_confirmation' ? 'green' : e.type === 'booking_cancellation' ? 'red' : e.type === 'registration' ? 'blue' : 'gray'}`}>{e.type?.replace(/_/g, ' ')}</span></td>
                      <td><span className={`badge-pill ${e.status === 'sent' ? 'green' : 'red'}`}>{e.status}</span></td>
                      <td>{fmtM(e.sent_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>

      <style>{`
        .dashboard-page { display: flex; min-height: 100vh; background: var(--bg); }
        .dash-sidebar { width: 260px; flex-shrink: 0; background: var(--card); border-right: 1px solid var(--border); display: flex; flex-direction: column; padding: 24px 16px; position: sticky; top: 0; height: 100vh; overflow-y: auto; }
        .dash-brand { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; padding: 12px; }
        .dash-brand-icon { width: 44px; height: 44px; border-radius: 10px; background: linear-gradient(135deg, #c9a84c, #a8873a); display: flex; align-items: center; justify-content: center; font-size: 1.3rem; }
        .dash-brand-name { font-size: 1.1rem; font-weight: 800; color: var(--text-primary); font-family: 'Playfair Display', serif; }
        .dash-brand-sub { font-size: 0.7rem; color: #c9a84c; text-transform: uppercase; letter-spacing: 0.08em; }
        .dash-owner-info { display: flex; align-items: center; gap: 12px; padding: 14px; background: var(--overlay-light); border-radius: 12px; margin-bottom: 20px; }
        .dash-avatar { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #c9a84c, #a8873a); display: flex; align-items: center; justify-content: center; font-size: 1rem; font-weight: 700; color: #0a0c10; flex-shrink: 0; }
        .dash-owner-name { font-size: 0.9rem; font-weight: 700; color: var(--text-primary); }
        .dash-owner-badge { display: inline-block; font-size: 0.6rem; font-weight: 800; padding: 2px 8px; border-radius: 20px; color: white; text-transform: uppercase; letter-spacing: 0.06em; margin-top: 3px; }
        .dash-nav { display: flex; flex-direction: column; gap: 4px; flex: 1; }
        .dash-nav-btn { padding: 12px 16px; border-radius: 10px; background: none; border: none; color: var(--text-secondary); font-size: 0.88rem; font-weight: 600; cursor: pointer; text-align: left; transition: all 0.2s; font-family: 'Outfit', sans-serif; }
        .dash-nav-btn:hover { background: var(--overlay-light); color: var(--text-primary); }
        .dash-nav-btn.active { background: rgba(201,168,76,0.1); color: #c9a84c; border-left: 3px solid #c9a84c; }
        .dash-back-btn { padding: 10px 16px; border-radius: 10px; background: none; border: 1px solid var(--border); color: var(--text-secondary); font-size: 0.85rem; cursor: pointer; margin-top: 16px; font-family: 'Outfit', sans-serif; transition: all 0.2s; text-align: left; }
        .dash-back-btn:hover { color: var(--text-primary); }
        .dash-main { flex: 1; overflow: auto; }
        .dash-topbar { padding: 24px 32px; border-bottom: 1px solid var(--border); background: var(--card); display: flex; justify-content: space-between; align-items: center; }
        .dash-title { font-size: 1.4rem; font-weight: 800; color: var(--text-primary); }
        .dash-content { padding: 28px 32px; }
        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        .stat-card { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 20px; display: flex; align-items: center; gap: 14px; }
        .stat-icon { width: 46px; height: 46px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; flex-shrink: 0; }
        .stat-val { font-size: 1.4rem; font-weight: 800; color: var(--text-primary); }
        .stat-label { font-size: 0.75rem; color: var(--text-secondary); margin-top: 2px; }
        .section-card { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 24px; }
        .section-card-title { font-size: 1rem; font-weight: 700; color: var(--text-primary); margin-bottom: 16px; }
        .data-table { width: 100%; border-collapse: collapse; font-size: 0.84rem; }
        .data-table th { padding: 10px 14px; text-align: left; font-size: 0.73rem; font-weight: 700; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.06em; border-bottom: 1px solid var(--border); white-space: nowrap; }
        .data-table td { padding: 12px 14px; border-bottom: 1px solid var(--overlay-light); color: var(--text-secondary); }
        .data-table tr:last-child td { border-bottom: none; }
        .data-table tr:hover td { background: var(--overlay-light); }
        .badge-pill { display: inline-block; padding: 3px 10px; border-radius: 30px; font-size: 0.7rem; font-weight: 700; text-transform: capitalize; }
        .badge-pill.green { background: rgba(34,197,94,0.1); color: #22c55e; border: 1px solid rgba(34,197,94,0.2); }
        .badge-pill.red { background: rgba(239,68,68,0.1); color: #ef4444; border: 1px solid rgba(239,68,68,0.2); }
        .badge-pill.blue { background: rgba(59,130,246,0.1); color: #3b82f6; border: 1px solid rgba(59,130,246,0.2); }
        .badge-pill.yellow { background: rgba(245,158,11,0.1); color: #f59e0b; border: 1px solid rgba(245,158,11,0.2); }
        .badge-pill.gray { background: rgba(148,163,184,0.1); color: #94a3b8; border: 1px solid rgba(148,163,184,0.2); }
        @media (max-width: 1200px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 768px) { .dash-sidebar { display: none; } .dash-content { padding: 20px 16px; } .stats-grid { grid-template-columns: 1fr 1fr; } }
      `}</style>
    </div>
  );
}
