import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import {
  MOCK_HOTELS, MOCK_ROOMS, MOCK_PAYMENTS, getOwnerByUserId,
  getHotelsByOwner, getRoomsByHotel, getBookingsByHotelIds, getUserById, getHotelById, getRoomById
} from '../data/mockData';

const ROOM_TYPES = ['Single Room', 'Double Room', 'Luxury Room'];

export default function OwnerDashboard() {
  const { user } = useAuth();
  const { bookings, emailLogs, payments } = useBookings();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const owner = getOwnerByUserId(user?.id);
  const [myHotels, setMyHotels] = useState(() => getHotelsByOwner(owner?.id || ''));
  const [allRooms, setAllRooms] = useState(() => {
    const stored = localStorage.getItem('rr_rooms');
    return stored ? JSON.parse(stored) : MOCK_ROOMS;
  });

  const saveRooms = (rooms) => { setAllRooms(rooms); localStorage.setItem('rr_rooms', JSON.stringify(rooms)); };

  const myHotelIds = myHotels.map(h => h.id);
  const myRooms = allRooms.filter(r => myHotelIds.includes(r.hotel_id));
  const myBookings = bookings.filter(b => myHotelIds.includes(b.hotel_id));
  const myPayments = payments.filter(p => myBookings.some(b => b.id === p.booking_id));
  const myEmails = emailLogs.filter(e => myBookings.some(b => b.user_id === e.user_id));

  const totalRevenue = myPayments.filter(p => p.status === 'success').reduce((s, p) => s + p.amount, 0);

  // Room modal state
  const [roomModal, setRoomModal] = useState(null); // null | 'add' | 'edit'
  const [editingRoom, setEditingRoom] = useState(null);
  const [selectedHotelFilter, setSelectedHotelFilter] = useState('all');
  const [roomForm, setRoomForm] = useState({ hotel_id: myHotels[0]?.id || '', room_type: 'Single Room', price: '', status: 'available', capacity: 1, description: '', amenities: '' });

  const openAdd = () => { setRoomForm({ hotel_id: myHotels[0]?.id || '', room_type: 'Single Room', price: '', status: 'available', capacity: 1, description: '', amenities: '' }); setEditingRoom(null); setRoomModal('add'); };
  const openEdit = (room) => { setRoomForm({ ...room, amenities: (room.amenities || []).join(', ') }); setEditingRoom(room); setRoomModal('edit'); };

  const saveRoom = () => {
    const amenitiesArr = roomForm.amenities.split(',').map(a => a.trim()).filter(Boolean);
    if (roomModal === 'add') {
      const newRoom = { ...roomForm, id: `r_${Date.now()}`, price: Number(roomForm.price), capacity: Number(roomForm.capacity), amenities: amenitiesArr };
      saveRooms([...allRooms, newRoom]);
    } else {
      saveRooms(allRooms.map(r => r.id === editingRoom.id ? { ...r, ...roomForm, price: Number(roomForm.price), capacity: Number(roomForm.capacity), amenities: amenitiesArr } : r));
    }
    setRoomModal(null);
  };

  const deleteRoom = (id) => { if (window.confirm('Delete this room?')) saveRooms(allRooms.filter(r => r.id !== id)); };

  const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
  const fmtM = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';

  const tabs = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'hotels', label: '🏨 My Hotels' },
    { id: 'rooms', label: '🛏 Manage Rooms' },
    { id: 'bookings', label: '📋 Bookings' },
    { id: 'payments', label: '💳 Payments' },
    { id: 'emails', label: '📧 Email Logs' },
  ];

  const filteredRooms = selectedHotelFilter === 'all' ? myRooms : myRooms.filter(r => r.hotel_id === selectedHotelFilter);

  return (
    <div className="dashboard-page">
      <div className="dash-sidebar">
        <div className="dash-brand">
          <div className="dash-brand-icon">👑</div>
          <div>
            <div className="dash-brand-name">Royal Rooms</div>
            <div className="dash-brand-sub">Owner Portal</div>
          </div>
        </div>
        <div className="dash-owner-info">
          <div className="dash-avatar">{user?.name?.[0]?.toUpperCase()}</div>
          <div>
            <div className="dash-owner-name">{user?.name}</div>
            <div className="dash-owner-badge" style={{ background: '#3b82f6' }}>Owner</div>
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

      <div className="dash-main">
        <div className="dash-topbar">
          <h1 className="dash-title">{tabs.find(t => t.id === activeTab)?.label}</h1>
        </div>

        <div className="dash-content">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div>
              <div className="stats-grid">
                <div className="stat-card"><div className="stat-icon" style={{ background: 'rgba(59,130,246,0.15)', color: '#3b82f6' }}>🏨</div><div className="stat-val">{myHotels.length}</div><div className="stat-label">My Hotels</div></div>
                <div className="stat-card"><div className="stat-icon" style={{ background: 'rgba(201,168,76,0.15)', color: '#c9a84c' }}>🛏</div><div className="stat-val">{myRooms.length}</div><div className="stat-label">Total Rooms</div></div>
                <div className="stat-card"><div className="stat-icon" style={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e' }}>📋</div><div className="stat-val">{myBookings.filter(b => b.status === 'confirmed').length}</div><div className="stat-label">Active Bookings</div></div>
                <div className="stat-card"><div className="stat-icon" style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b' }}>💰</div><div className="stat-val">₹{totalRevenue.toLocaleString('en-IN')}</div><div className="stat-label">Total Revenue</div></div>
              </div>

              <div className="section-card" style={{ marginTop: 24 }}>
                <h3 className="section-card-title">My Hotels Summary</h3>
                <table className="data-table">
                  <thead><tr><th>Hotel</th><th>Location</th><th>Rooms</th><th>Bookings</th><th>Status</th></tr></thead>
                  <tbody>
                    {myHotels.map(h => {
                      const hRooms = allRooms.filter(r => r.hotel_id === h.id);
                      const hBookings = bookings.filter(b => b.hotel_id === h.id && b.status === 'confirmed');
                      return (
                        <tr key={h.id}>
                          <td><strong>{h.name}</strong></td>
                          <td>{h.location}</td>
                          <td>{hRooms.length}</td>
                          <td>{hBookings.length}</td>
                          <td><span className={`badge-pill ${h.status === 'active' ? 'green' : 'gray'}`}>{h.status}</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MY HOTELS */}
          {activeTab === 'hotels' && (
            <div>
              <div className="hotel-cards-grid">
                {myHotels.map(h => {
                  const hRooms = allRooms.filter(r => r.hotel_id === h.id);
                  const available = hRooms.filter(r => r.status === 'available').length;
                  return (
                    <div key={h.id} className="hotel-summary-card">
                      <img src={h.image} alt={h.name} className="hsc-img" onError={e => { e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=60'; }} />
                      <div className="hsc-body">
                        <div className="hsc-name">{h.name}</div>
                        <div className="hsc-loc">📍 {h.location}</div>
                        <div className="hsc-stats">
                          <span>🛏 {hRooms.length} rooms</span>
                          <span>✅ {available} available</span>
                        </div>
                        <span className={`badge-pill ${h.status === 'active' ? 'green' : 'gray'}`} style={{ marginTop: 8, display: 'inline-block' }}>{h.status}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* MANAGE ROOMS */}
          {activeTab === 'rooms' && (
            <div>
              <div className="table-toolbar">
                <select className="filter-select" value={selectedHotelFilter} onChange={e => setSelectedHotelFilter(e.target.value)}>
                  <option value="all">All My Hotels</option>
                  {myHotels.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
                </select>
                <button className="btn btn-primary btn-sm" onClick={openAdd}>+ Add New Room</button>
              </div>

              <div className="rooms-grid">
                {filteredRooms.map(room => {
                  const hotel = myHotels.find(h => h.id === room.hotel_id);
                  const typeColor = room.room_type === 'Luxury Room' ? '#c9a84c' : room.room_type === 'Double Room' ? '#3b82f6' : '#22c55e';
                  return (
                    <div key={room.id} className="room-mgmt-card">
                      <div className="rmc-header">
                        <span className="room-type-badge" style={{ background: `${typeColor}20`, color: typeColor, border: `1px solid ${typeColor}40` }}>{room.room_type}</span>
                        <span className={`badge-pill ${room.status === 'available' ? 'green' : 'red'}`}>{room.status}</span>
                      </div>
                      <div className="rmc-hotel">{hotel?.name}</div>
                      <div className="rmc-price">₹{Number(room.price).toLocaleString('en-IN')}<span>/night</span></div>
                      <div className="rmc-capacity">👥 {room.capacity} {room.capacity === 1 ? 'Guest' : 'Guests'}</div>
                      {room.description && <div className="rmc-desc">{room.description}</div>}
                      <div className="rmc-amenities">
                        {(room.amenities || []).slice(0, 4).map(a => <span key={a} className="amenity-tag">{a}</span>)}
                        {(room.amenities || []).length > 4 && <span className="amenity-tag">+{room.amenities.length - 4} more</span>}
                      </div>
                      <div className="rmc-actions">
                        <button className="btn btn-ghost btn-sm" onClick={() => openEdit(room)}>✏ Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteRoom(room.id)}>🗑 Delete</button>
                      </div>
                    </div>
                  );
                })}
                {filteredRooms.length === 0 && (
                  <div style={{ gridColumn: '1/-1', padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    No rooms found. Click "+ Add New Room" to get started.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* BOOKINGS */}
          {activeTab === 'bookings' && (
            <div className="section-card">
              <table className="data-table">
                <thead><tr><th>Booking ID</th><th>Guest</th><th>Hotel</th><th>Room Type</th><th>Check-In</th><th>Check-Out</th><th>Total</th><th>Status</th></tr></thead>
                <tbody>
                  {myBookings.length === 0 && <tr><td colSpan={8} style={{ textAlign: 'center', padding: 32 }}>No bookings yet</td></tr>}
                  {myBookings.map(b => {
                    const guestUser = getUserById(b.user_id);
                    const room = allRooms.find(r => r.id === b.room_id);
                    const hotel = myHotels.find(h => h.id === b.hotel_id);
                    return (
                      <tr key={b.id}>
                        <td><code style={{ color: '#c9a84c', fontSize: '0.8rem' }}>{b.id.toUpperCase()}</code></td>
                        <td>{guestUser?.name || b.guestName || '—'}</td>
                        <td>{hotel?.name || '—'}</td>
                        <td>{room?.room_type || b.roomType || '—'}</td>
                        <td>{fmt(b.check_in || b.checkIn)}</td>
                        <td>{fmt(b.check_out || b.checkOut)}</td>
                        <td>₹{Number(b.total).toLocaleString('en-IN')}</td>
                        <td><span className={`badge-pill ${b.status === 'confirmed' ? 'green' : 'red'}`}>{b.status}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* PAYMENTS */}
          {activeTab === 'payments' && (
            <div className="section-card">
              <table className="data-table">
                <thead><tr><th>Transaction ID</th><th>Booking</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {myPayments.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: 32 }}>No payments yet</td></tr>}
                  {myPayments.map(p => (
                    <tr key={p.id}>
                      <td><code style={{ fontSize: '0.78rem', color: '#c9a84c' }}>{p.transaction_id}</code></td>
                      <td><code style={{ fontSize: '0.78rem' }}>{p.booking_id?.toUpperCase()}</code></td>
                      <td><strong>₹{Number(p.amount).toLocaleString('en-IN')}</strong></td>
                      <td style={{ textTransform: 'capitalize' }}>{p.payment_method}</td>
                      <td><span className={`badge-pill ${p.status === 'success' ? 'green' : p.status === 'refunded' ? 'yellow' : 'red'}`}>{p.status}</span></td>
                      <td>{fmtM(p.payment_date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* EMAIL LOGS */}
          {activeTab === 'emails' && (
            <div className="section-card">
              <table className="data-table">
                <thead><tr><th>To</th><th>Subject</th><th>Type</th><th>Status</th><th>Sent At</th></tr></thead>
                <tbody>
                  {myEmails.length === 0 && <tr><td colSpan={5} style={{ textAlign: 'center', padding: 32 }}>No email logs yet</td></tr>}
                  {myEmails.map(e => (
                    <tr key={e.id}>
                      <td>{e.to_email}</td>
                      <td style={{ maxWidth: 280 }}>{e.subject}</td>
                      <td><span className={`badge-pill ${e.type === 'booking_confirmation' ? 'green' : e.type === 'booking_cancellation' ? 'red' : 'blue'}`}>{e.type?.replace(/_/g, ' ')}</span></td>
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

      {/* Room Modal */}
      {roomModal && (
        <div className="modal-overlay" onClick={() => setRoomModal(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{roomModal === 'add' ? '+ Add New Room' : '✏ Edit Room'}</h3>
              <button className="modal-close" onClick={() => setRoomModal(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Hotel</label>
                  <select className="form-control" value={roomForm.hotel_id} onChange={e => setRoomForm(p => ({ ...p, hotel_id: e.target.value }))}>
                    {myHotels.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Room Category</label>
                  <select className="form-control" value={roomForm.room_type} onChange={e => setRoomForm(p => ({ ...p, room_type: e.target.value }))}>
                    {ROOM_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Price per Night (₹)</label>
                  <input className="form-control" type="number" value={roomForm.price} onChange={e => setRoomForm(p => ({ ...p, price: e.target.value }))} placeholder="5000" />
                </div>
                <div className="form-group">
                  <label className="form-label">Max Capacity (Guests)</label>
                  <input className="form-control" type="number" value={roomForm.capacity} onChange={e => setRoomForm(p => ({ ...p, capacity: e.target.value }))} min={1} max={10} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-control" value={roomForm.status} onChange={e => setRoomForm(p => ({ ...p, status: e.target.value }))}>
                  <option value="available">Available</option>
                  <option value="booked">Booked</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-control" rows={2} value={roomForm.description} onChange={e => setRoomForm(p => ({ ...p, description: e.target.value }))} placeholder="Room description..." />
              </div>
              <div className="form-group">
                <label className="form-label">Amenities (comma-separated)</label>
                <input className="form-control" value={roomForm.amenities} onChange={e => setRoomForm(p => ({ ...p, amenities: e.target.value }))} placeholder="AC, WiFi, TV, Mini Bar" />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setRoomModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={saveRoom}>{roomModal === 'add' ? 'Add Room' : 'Save Changes'}</button>
            </div>
          </div>
        </div>
      )}

      <style>{dashboardStyles}</style>
    </div>
  );
}

const dashboardStyles = `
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
  .dash-back-btn { padding: 10px 16px; border-radius: 10px; background: none; border: 1px solid var(--border); color: var(--text-secondary); font-size: 0.85rem; cursor: pointer; margin-top: 16px; font-family: 'Outfit', sans-serif; transition: all 0.2s; }
  .dash-back-btn:hover { color: var(--text-primary); }
  .dash-main { flex: 1; overflow: auto; }
  .dash-topbar { padding: 24px 32px; border-bottom: 1px solid var(--border); background: var(--card); }
  .dash-title { font-size: 1.4rem; font-weight: 800; color: var(--text-primary); }
  .dash-content { padding: 28px 32px; }
  .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
  .stat-card { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 22px; display: flex; align-items: center; gap: 16px; }
  .stat-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.3rem; flex-shrink: 0; }
  .stat-val { font-size: 1.5rem; font-weight: 800; color: var(--text-primary); }
  .stat-label { font-size: 0.78rem; color: var(--text-secondary); margin-top: 2px; }
  .section-card { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 24px; }
  .section-card-title { font-size: 1rem; font-weight: 700; color: var(--text-primary); margin-bottom: 16px; }
  .data-table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
  .data-table th { padding: 10px 14px; text-align: left; font-size: 0.75rem; font-weight: 700; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.06em; border-bottom: 1px solid var(--border); }
  .data-table td { padding: 12px 14px; border-bottom: 1px solid var(--overlay-light); color: var(--text-secondary); }
  .data-table tr:hover td { background: var(--overlay-light); }
  .badge-pill { display: inline-block; padding: 3px 10px; border-radius: 30px; font-size: 0.7rem; font-weight: 700; text-transform: capitalize; }
  .badge-pill.green { background: rgba(34,197,94,0.1); color: #22c55e; border: 1px solid rgba(34,197,94,0.2); }
  .badge-pill.red { background: rgba(239,68,68,0.1); color: #ef4444; border: 1px solid rgba(239,68,68,0.2); }
  .badge-pill.blue { background: rgba(59,130,246,0.1); color: #3b82f6; border: 1px solid rgba(59,130,246,0.2); }
  .badge-pill.yellow { background: rgba(245,158,11,0.1); color: #f59e0b; border: 1px solid rgba(245,158,11,0.2); }
  .badge-pill.gray { background: rgba(148,163,184,0.1); color: #94a3b8; border: 1px solid rgba(148,163,184,0.2); }
  .table-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
  .filter-select { background: var(--card); border: 1px solid var(--border); border-radius: 10px; padding: 9px 14px; color: var(--text-primary); font-family: 'Outfit',sans-serif; font-size: 0.88rem; }
  .rooms-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
  .room-mgmt-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 18px; transition: all 0.2s; }
  .room-mgmt-card:hover { border-color: rgba(201,168,76,0.3); }
  .rmc-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
  .room-type-badge { padding: 4px 12px; border-radius: 20px; font-size: 0.72rem; font-weight: 700; }
  .rmc-hotel { font-size: 0.78rem; color: var(--text-secondary); margin-bottom: 8px; }
  .rmc-price { font-size: 1.2rem; font-weight: 800; color: #c9a84c; margin-bottom: 4px; }
  .rmc-price span { font-size: 0.75rem; color: var(--text-secondary); font-weight: 400; }
  .rmc-capacity { font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 8px; }
  .rmc-desc { font-size: 0.78rem; color: var(--text-secondary); margin-bottom: 10px; line-height: 1.5; }
  .rmc-amenities { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 14px; }
  .amenity-tag { background: var(--overlay-light); border: 1px solid var(--border); color: var(--text-secondary); padding: 2px 8px; border-radius: 20px; font-size: 0.68rem; }
  .rmc-actions { display: flex; gap: 8px; }
  .hotel-cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
  .hotel-summary-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; }
  .hsc-img { width: 100%; height: 140px; object-fit: cover; }
  .hsc-body { padding: 16px; }
  .hsc-name { font-size: 1rem; font-weight: 700; color: var(--text-primary); margin-bottom: 4px; }
  .hsc-loc { font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 10px; }
  .hsc-stats { display: flex; gap: 12px; font-size: 0.78rem; color: var(--text-secondary); }
  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; backdrop-filter: blur(4px); }
  .modal-box { background: var(--card); border: 1px solid var(--border); border-radius: 20px; width: 100%; max-width: 560px; max-height: 90vh; overflow-y: auto; }
  .modal-header { display: flex; justify-content: space-between; align-items: center; padding: 20px 24px; border-bottom: 1px solid var(--border); }
  .modal-header h3 { font-size: 1.1rem; font-weight: 700; color: var(--text-primary); }
  .modal-close { background: none; border: none; color: var(--text-secondary); cursor: pointer; font-size: 1.1rem; padding: 4px 8px; border-radius: 6px; }
  .modal-close:hover { background: var(--overlay-light); color: var(--text-primary); }
  .modal-body { padding: 24px; }
  .modal-footer { padding: 16px 24px; border-top: 1px solid var(--border); display: flex; justify-content: flex-end; gap: 10px; }
  .btn-danger { background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); color: #ef4444; }
  .btn-danger:hover { background: rgba(239,68,68,0.2); }
  @media (max-width: 1024px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 768px) { .dash-sidebar { display: none; } .dash-content { padding: 20px 16px; } .stats-grid { grid-template-columns: 1fr 1fr; } }
`;
