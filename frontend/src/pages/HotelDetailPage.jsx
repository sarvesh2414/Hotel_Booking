import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getHotelById } from '../data/hotels';
import { useAuth } from '../context/AuthContext';

const Stars = ({ rating }) => (
  <div style={{ display: 'flex', gap: 2 }}>
    {[...Array(5)].map((_, i) => (
      <span key={i} style={{ color: i < Math.floor(rating) ? '#c9a84c' : 'var(--border)', fontSize: '1rem' }}>★</span>
    ))}
  </div>
);

export default function HotelDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const hotel = getHotelById(id);
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');

  if (!hotel) {
    return (
      <div style={{ paddingTop: 120, textAlign: 'center', minHeight: '100vh' }}>
        <div style={{ fontSize: '3rem', marginBottom: 16 }}>🏨</div>
        <h2 style={{ color: 'var(--text-primary)', marginBottom: 8 }}>Hotel not found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>The hotel you're looking for doesn't exist.</p>
        <button className="btn btn-primary" onClick={() => navigate('/hotels')}>Browse Hotels</button>
      </div>
    );
  }

  const handleBookRoom = (room) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/hotels/${hotel.id}` } });
      return;
    }
    navigate(`/booking/${hotel.id}/${room.id}`);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="detail-page">
      {/* Gallery */}
      <div className="gallery-section">
        <div className="main-image-wrap">
          <img
            src={hotel.images[activeImg]}
            alt={hotel.name}
            className="main-image"
            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=60'; }}
          />
          <div className="gallery-overlay">
            <button className="back-btn" onClick={() => navigate(-1)}>
              ← Back
            </button>
            <div className="image-counter">{activeImg + 1} / {hotel.images.length}</div>
          </div>
        </div>
        <div className="thumbs-row">
          {hotel.images.map((img, i) => (
            <button
              key={i}
              className={`thumb ${i === activeImg ? 'active' : ''}`}
              onClick={() => setActiveImg(i)}
            >
              <img src={img} alt={`View ${i + 1}`} onError={e => { e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&q=60'; }} />
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="container detail-content">
        <div className="detail-layout">
          {/* Left */}
          <div className="detail-main">
            {/* Hotel Info */}
            <div className="detail-header">
              <div className="flex gap-12" style={{ marginBottom: 12, flexWrap: 'wrap' }}>
                <span className="badge badge-gold">{hotel.category}</span>
                {hotel.tags.map(t => <span key={t} className="badge badge-info">{t}</span>)}
              </div>
              <h1 className="detail-title">{hotel.name}</h1>
              <div className="detail-meta">
                <div className="meta-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  {hotel.address}
                </div>
                <div className="meta-item">
                  <Stars rating={hotel.rating} />
                  <strong style={{ color: 'var(--text-primary)' }}>{hotel.rating}</strong>
                  <span style={{ color: 'var(--text-secondary)' }}>({hotel.reviewCount.toLocaleString()} reviews)</span>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="detail-tabs">
              {['overview', 'rooms', 'amenities'].map(tab => (
                <button key={tab} className={`detail-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="tab-content animate-fade">
                <p className="detail-desc">{hotel.longDescription}</p>
                <div className="policy-grid">
                  <div className="policy-card">
                    <div className="policy-icon">🕐</div>
                    <div>
                      <div className="policy-label">Check-In</div>
                      <div className="policy-value">{hotel.checkInTime}</div>
                    </div>
                  </div>
                  <div className="policy-card">
                    <div className="policy-icon">🚪</div>
                    <div>
                      <div className="policy-label">Check-Out</div>
                      <div className="policy-value">{hotel.checkOutTime}</div>
                    </div>
                  </div>
                  <div className="policy-card">
                    <div className="policy-icon">📍</div>
                    <div>
                      <div className="policy-label">Location</div>
                      <div className="policy-value">{hotel.location}</div>
                    </div>
                  </div>
                  <div className="policy-card">
                    <div className="policy-icon">⭐</div>
                    <div>
                      <div className="policy-label">Rating</div>
                      <div className="policy-value">{hotel.rating}/5.0</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'rooms' && (
              <div className="tab-content animate-fade">
                <div className="rooms-list">
                  {hotel.rooms.map(room => (
                    <div key={room.id} className="room-card">
                      <div className="room-img-wrap">
                        <img src={room.image} alt={room.type} onError={e => { e.target.src = 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=60'; }} />
                      </div>
                      <div className="room-info">
                        <div className="room-top">
                          <div>
                            <h3 className="room-name">{room.type}</h3>
                            <div className="room-meta">
                              <span>👥 Up to {room.capacity} guests</span>
                              <span>📐 {room.size}</span>
                              <span>🌅 {room.view}</span>
                              <span className={`avail-badge ${room.availability <= 2 ? 'low' : ''}`}>
                                {room.availability <= 2 ? `⚠ Only ${room.availability} left!` : `✓ ${room.availability} available`}
                              </span>
                            </div>
                            <div className="room-amenities">
                              {room.amenities.map(a => <span key={a} className="room-amenity">{a}</span>)}
                            </div>
                          </div>
                          <div className="room-price-block">
                            <div className="room-price">₹{room.price.toLocaleString('en-IN')}</div>
                            <div className="room-price-label">per night</div>
                            <button className="btn btn-primary" onClick={() => handleBookRoom(room)}>
                              Book Now
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'amenities' && (
              <div className="tab-content animate-fade">
                <div className="amenities-grid">
                  {hotel.amenities.map(a => (
                    <div key={a} className="amenity-item">
                      <span className="amenity-check">✓</span>
                      {a}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Booking Panel */}
          <aside className="booking-panel">
            <div className="bp-price">
              <span className="bp-from">Starting from</span>
              <div className="bp-amount">₹{hotel.priceFrom.toLocaleString('en-IN')}<span>/night</span></div>
            </div>
            <div className="divider" />
            <div className="bp-rating">
              <Stars rating={hotel.rating} />
              <span><strong style={{ color: 'var(--text-primary)' }}>{hotel.rating}</strong> · {hotel.reviewCount.toLocaleString()} reviews</span>
            </div>
            <div className="divider" />
            <div className="bp-quick-info">
              <div className="bq-item"><span>🕐</span><span>Check-in: {hotel.checkInTime}</span></div>
              <div className="bq-item"><span>🚪</span><span>Check-out: {hotel.checkOutTime}</span></div>
              <div className="bq-item"><span>📍</span><span>{hotel.location}</span></div>
              <div className="bq-item"><span>🏨</span><span>{hotel.rooms.length} room types available</span></div>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: 16 }} onClick={() => setActiveTab('rooms')}>
              View Available Rooms
            </button>
            <button className="btn btn-ghost" style={{ width: '100%', marginTop: 10 }} onClick={() => navigate('/hotels')}>
              ← Back to Hotels
            </button>
            <div className="bp-guarantee">
              <span>🔒</span>
              <span>Best Price Guarantee · Free Cancellation Available</span>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .detail-page { padding-top: 80px; min-height: 100vh; }
        .gallery-section { background: var(--bg-alt); }
        .main-image-wrap { position: relative; height: clamp(280px, 50vw, 520px); overflow: hidden; }
        .main-image { width: 100%; height: 100%; object-fit: cover; }
        .gallery-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(0,0,0,0.4) 0%, transparent 40%);
          display: flex; align-items: flex-start; justify-content: space-between;
          padding: 24px;
        }
        .back-btn {
          background: rgba(0,0,0,0.6); border: 1px solid var(--overlay-strong);
          color: var(--text-primary); padding: 8px 16px; border-radius: 30px;
          cursor: pointer; font-size: 0.88rem; backdrop-filter: blur(8px);
          transition: all 0.2s;
        }
        .back-btn:hover { background: rgba(201,168,76,0.3); border-color: #c9a84c; }
        .image-counter {
          background: rgba(0,0,0,0.6); border: 1px solid var(--overlay-medium);
          color: var(--text-primary); padding: 6px 14px; border-radius: 20px; font-size: 0.82rem;
          backdrop-filter: blur(8px);
        }
        .thumbs-row { display: flex; gap: 8px; padding: 12px 24px; overflow-x: auto; }
        .thumb {
          flex-shrink: 0; width: 80px; height: 60px; border-radius: 8px; overflow: hidden;
          border: 2px solid transparent; cursor: pointer; transition: all 0.2s; background: none; padding: 0;
        }
        .thumb.active { border-color: #c9a84c; }
        .thumb img { width: 100%; height: 100%; object-fit: cover; }
        .detail-content { padding-top: 40px; padding-bottom: 80px; }
        .detail-layout { display: grid; grid-template-columns: 1fr 340px; gap: 40px; align-items: start; }
        .detail-header { margin-bottom: 28px; }
        .detail-title { font-family: 'Playfair Display', serif; font-size: clamp(1.4rem, 3vw, 2.2rem); font-weight: 700; color: var(--text-primary); margin: 12px 0; line-height: 1.2; }
        .detail-meta { display: flex; flex-direction: column; gap: 10px; }
        .meta-item { display: flex; align-items: center; gap: 8px; font-size: 0.9rem; color: var(--text-secondary); }
        .detail-tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--border); margin-bottom: 28px; }
        .detail-tab {
          padding: 10px 22px; background: none; border: none; color: var(--text-secondary);
          font-size: 0.9rem; font-weight: 600; cursor: pointer; transition: all 0.2s;
          border-bottom: 2px solid transparent; margin-bottom: -1px;
          font-family: 'Outfit', sans-serif;
        }
        .detail-tab.active { color: #c9a84c; border-bottom-color: #c9a84c; }
        .detail-tab:hover:not(.active) { color: var(--text-primary); }
        .tab-content { animation: fadeIn 0.3s ease; }
        .detail-desc { color: var(--text-secondary); line-height: 1.8; font-size: 0.95rem; margin-bottom: 28px; }
        .policy-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
        .policy-card {
          display: flex; align-items: center; gap: 14px;
          background: var(--card); border: 1px solid var(--border);
          border-radius: 12px; padding: 16px;
        }
        .policy-icon { font-size: 1.5rem; }
        .policy-label { font-size: 0.75rem; color: var(--text-secondary); font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }
        .policy-value { font-size: 0.95rem; font-weight: 700; color: var(--text-primary); }
        .rooms-list { display: flex; flex-direction: column; gap: 16px; }
        .room-card {
          background: var(--card); border: 1px solid var(--border); border-radius: 14px;
          overflow: hidden; display: grid; grid-template-columns: 200px 1fr;
          transition: all 0.3s;
        }
        .room-card:hover { border-color: rgba(201,168,76,0.3); }
        .room-img-wrap { height: 100%; min-height: 160px; overflow: hidden; }
        .room-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
        .room-card:hover .room-img-wrap img { transform: scale(1.05); }
        .room-info { padding: 20px; }
        .room-top { display: flex; gap: 16px; justify-content: space-between; align-items: flex-start; }
        .room-name { font-size: 1rem; font-weight: 700; color: var(--text-primary); margin-bottom: 8px; }
        .room-meta { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }
        .room-meta span { font-size: 0.78rem; color: var(--text-secondary); }
        .avail-badge { color: #22c55e !important; font-weight: 600; }
        .avail-badge.low { color: #f59e0b !important; }
        .room-amenities { display: flex; flex-wrap: wrap; gap: 5px; }
        .room-amenity { padding: 3px 9px; background: var(--overlay-light); border: 1px solid var(--border); border-radius: 20px; font-size: 0.72rem; color: var(--text-secondary); }
        .room-price-block { text-align: right; flex-shrink: 0; display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
        .room-price { font-size: 1.4rem; font-weight: 800; color: #c9a84c; }
        .room-price-label { font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 8px; }
        .amenities-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
        .amenity-item { display: flex; align-items: center; gap: 10px; font-size: 0.88rem; color: var(--text-secondary); padding: 10px 14px; background: var(--card); border: 1px solid var(--border); border-radius: 10px; }
        .amenity-check { color: #22c55e; font-weight: 700; flex-shrink: 0; }
        .booking-panel {
          background: var(--card); border: 1px solid var(--border); border-radius: 20px;
          padding: 28px; position: sticky; top: 100px;
        }
        .bp-price { text-align: center; }
        .bp-from { font-size: 0.78rem; color: var(--text-secondary); display: block; margin-bottom: 4px; }
        .bp-amount { font-size: 2rem; font-weight: 800; color: #c9a84c; }
        .bp-amount span { font-size: 0.9rem; color: var(--text-secondary); margin-left: 4px; font-weight: 400; }
        .bp-rating { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-secondary); }
        .bp-quick-info { display: flex; flex-direction: column; gap: 10px; }
        .bq-item { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-secondary); }
        .bp-guarantee {
          display: flex; align-items: center; gap: 8px; margin-top: 16px;
          padding: 12px; background: rgba(34,197,94,0.07);
          border: 1px solid rgba(34,197,94,0.2); border-radius: 10px;
          font-size: 0.78rem; color: #22c55e;
        }
        @media (max-width: 1024px) { .detail-layout { grid-template-columns: 1fr; } .booking-panel { position: static; } }
        @media (max-width: 640px) { .room-card { grid-template-columns: 1fr; } .room-img-wrap { height: 180px; } .room-top { flex-direction: column; } .room-price-block { align-items: flex-start; } .policy-grid { grid-template-columns: 1fr; } .amenities-grid { grid-template-columns: 1fr; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
