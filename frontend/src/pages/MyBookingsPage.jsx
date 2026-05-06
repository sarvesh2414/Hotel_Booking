import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { useToast } from '../context/ToastContext';

export default function MyBookingsPage() {
  const { user } = useAuth();
  const { loadUserBookings, bookings, cancelBooking } = useBookings();
  const navigate = useNavigate();
  const toast = useToast();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      loadUserBookings(user.id).finally(() => setLoading(false));
    }
  }, [user?.id, loadUserBookings]);

  const myBookings = bookings || [];
  const now = new Date().toISOString();

  const upcoming = myBookings.filter(b => b.status === 'confirmed' && b.checkIn >= now.split('T')[0]);
  const past = myBookings.filter(b => b.status === 'confirmed' && b.checkIn < now.split('T')[0]);
  const cancelled = myBookings.filter(b => b.status === 'cancelled');

  let displayBookings = [];
  if (activeTab === 'upcoming') displayBookings = upcoming;
  if (activeTab === 'past') displayBookings = past;
  if (activeTab === 'cancelled') displayBookings = cancelled;

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this booking? This action cannot be undone.')) {
      try {
        await cancelBooking(id);
        toast.info('Booking Cancelled', `Booking ${id} has been cancelled.`);
      } catch (err) {
        toast.error('Cancellation Failed', err?.message || 'Unable to cancel booking now.');
      }
    }
  };

  const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="my-bookings-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">My Bookings</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>Manage your upcoming stays and past trips</p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 40, paddingBottom: 80, maxWidth: 900 }}>
        <div className="tabs-container">
          <button className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`} onClick={() => setActiveTab('upcoming')}>
            Upcoming ({upcoming.length})
          </button>
          <button className={`tab-btn ${activeTab === 'past' ? 'active' : ''}`} onClick={() => setActiveTab('past')}>
            Past Stays ({past.length})
          </button>
          <button className={`tab-btn ${activeTab === 'cancelled' ? 'active' : ''}`} onClick={() => setActiveTab('cancelled')}>
            Cancelled ({cancelled.length})
          </button>
        </div>

        {loading ? (
           <div className="empty-state"><h3>Loading your bookings...</h3></div>
        ) : displayBookings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🏨</div>
            <h3>No {activeTab} bookings</h3>
            <p>You don't have any {activeTab} bookings at the moment.</p>
            {activeTab === 'upcoming' && (
              <button className="btn btn-primary" onClick={() => navigate('/hotels')} style={{ marginTop: 16 }}>
                Explore Hotels
              </button>
            )}
          </div>
        ) : (
          <div className="bookings-list">
            {displayBookings.map(b => (
              <div key={b.id} className="booking-card animate-fade">
                <div className="bc-header">
                  <div>
                    <span className="bc-id">Booking ID: {b.id}</span>
                    <span className="bc-date">Booked on {fmt(b.createdAt)}</span>
                  </div>
                  <span className={`badge ${b.status === 'confirmed' ? 'badge-success' : 'badge-error'}`} style={{ textTransform: 'capitalize' }}>
                    {b.status}
                  </span>
                </div>
                
                <div className="bc-content">
                  <img src={b.hotelImage || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&q=60'} alt={b.hotelName} className="bc-img" />
                  <div className="bc-info">
                    <h3 className="bc-hotel-name">{b.hotelName}</h3>
                    <p className="bc-hotel-loc">📍 {b.hotelLocation}</p>
                    
                    <div className="bc-details-row">
                      <div className="bc-detail">
                        <span className="bcd-label">Check-in</span>
                        <span className="bcd-val">{fmt(b.checkIn)}</span>
                      </div>
                      <div className="bc-detail-arrow">→</div>
                      <div className="bc-detail">
                        <span className="bcd-label">Check-out</span>
                        <span className="bcd-val">{fmt(b.checkOut)}</span>
                      </div>
                    </div>
                    
                    <div className="bc-meta">
                      <span>🛏 {b.roomType}</span>
                      <span>·</span>
                      <span>👥 {b.guests} Guests</span>
                      <span>·</span>
                      <span>🌙 {b.nights} Nights</span>
                    </div>
                  </div>
                  
                  <div className="bc-price-actions">
                    <div className="bc-price">
                      <span className="bcp-label">Total Amount</span>
                      <span className="bcp-val">₹{b.total?.toLocaleString('en-IN') || 0}</span>
                    </div>
                    <div className="bc-actions">
                      <button className="btn btn-primary btn-sm" style={{ width: '100%' }} onClick={() => navigate(`/booking-confirmation/${b.id}`)}>
                        View Details
                      </button>
                      {b.status === 'confirmed' && activeTab === 'upcoming' && (
                        <button className="btn btn-ghost btn-sm" style={{ width: '100%', color: '#ef4444', borderColor: 'rgba(239,68,68,0.3)' }} onClick={() => handleCancel(b.id)}>
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .my-bookings-page { min-height: 100vh; padding-top: 80px; }
        .tabs-container { display: flex; gap: 10px; border-bottom: 1px solid var(--border); margin-bottom: 24px; overflow-x: auto; padding-bottom: 2px; }
        .tab-btn {
          padding: 12px 24px; background: none; border: none; color: var(--text-secondary);
          font-size: 0.95rem; font-weight: 600; cursor: pointer; transition: all 0.2s;
          border-bottom: 2px solid transparent; margin-bottom: -1px; white-space: nowrap;
          font-family: 'Outfit', sans-serif;
        }
        .tab-btn.active { color: #c9a84c; border-bottom-color: #c9a84c; }
        .tab-btn:hover:not(.active) { color: var(--text-primary); }
        .empty-state {
          background: var(--card); border: 1px solid var(--border); border-radius: 16px;
          padding: 64px 24px; text-align: center;
        }
        .empty-icon { font-size: 3rem; margin-bottom: 16px; }
        .empty-state h3 { font-size: 1.2rem; font-weight: 700; color: var(--text-primary); margin-bottom: 8px; }
        .empty-state p { color: var(--text-secondary); }
        .bookings-list { display: flex; flex-direction: column; gap: 20px; }
        .booking-card {
          background: var(--card); border: 1px solid var(--border); border-radius: 16px;
          overflow: hidden;
        }
        .bc-header {
          padding: 16px 24px; border-bottom: 1px solid var(--border);
          display: flex; justify-content: space-between; align-items: center;
          background: var(--surface);
        }
        .bc-id { font-size: 0.85rem; font-weight: 700; color: var(--text-primary); margin-right: 12px; }
        .bc-date { font-size: 0.8rem; color: var(--text-muted); }
        .bc-content { display: flex; padding: 24px; gap: 24px; }
        .bc-img { width: 140px; height: 120px; border-radius: 12px; object-fit: cover; flex-shrink: 0; }
        .bc-info { flex: 1; }
        .bc-hotel-name { font-size: 1.15rem; font-weight: 700; color: var(--text-primary); margin-bottom: 4px; }
        .bc-hotel-loc { font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 16px; }
        .bc-details-row { display: inline-flex; align-items: center; gap: 16px; background: var(--overlay-light); padding: 10px 16px; border-radius: 10px; border: 1px solid var(--border); margin-bottom: 16px; }
        .bc-detail { display: flex; flex-direction: column; gap: 4px; }
        .bcd-label { font-size: 0.7rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600; }
        .bcd-val { font-size: 0.9rem; font-weight: 700; color: var(--text-primary); }
        .bc-detail-arrow { color: var(--text-muted); }
        .bc-meta { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-secondary); }
        .bc-price-actions { display: flex; flex-direction: column; justify-content: space-between; align-items: flex-end; border-left: 1px solid var(--border); padding-left: 24px; min-width: 180px; }
        .bc-price { text-align: right; }
        .bcp-label { display: block; font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 4px; }
        .bcp-val { font-size: 1.4rem; font-weight: 800; color: #c9a84c; }
        .bc-actions { display: flex; flex-direction: column; gap: 8px; width: 100%; margin-top: 16px; }
        @media (max-width: 768px) {
          .bc-content { flex-direction: column; }
          .bc-img { width: 100%; height: 160px; }
          .bc-price-actions { border-left: none; border-top: 1px solid var(--border); padding-left: 0; padding-top: 24px; align-items: flex-start; flex-direction: row; }
          .bc-price { text-align: left; }
          .bc-actions { width: auto; margin-top: 0; flex-direction: row; }
        }
        @media (max-width: 480px) {
          .bc-header { flex-direction: column; align-items: flex-start; gap: 10px; }
          .bc-price-actions { flex-direction: column; }
          .bc-actions { width: 100%; flex-direction: column; }
        }
      `}</style>
    </div>
  );
}
