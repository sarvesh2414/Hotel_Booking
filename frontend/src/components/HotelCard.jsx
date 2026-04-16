import React from 'react';
import { useNavigate } from 'react-router-dom';

const Stars = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="stars">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={`star ${i < full ? '' : (i === full && half ? 'half' : 'empty')}`}>
          {i < full ? '★' : (i === full && half ? '⯨' : '★')}
        </span>
      ))}
    </div>
  );
};

export default function HotelCard({ hotel, index = 0 }) {
  const navigate = useNavigate();

  return (
    <div
      className="hotel-card"
      onClick={() => navigate(`/hotels/${hotel.id}`)}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {/* Image */}
      <div className="hc-image-wrap">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="hc-image"
          loading="lazy"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=60'; }}
        />
        <div className="hc-overlay" />
        <div className="hc-top-badges">
          <span className="badge badge-gold hc-category">{hotel.category}</span>
          {hotel.tags.slice(0, 2).map(tag => (
            <span key={tag} className="hc-tag">{tag}</span>
          ))}
        </div>
        <div className="hc-price-tag">
          <span className="price-from">From</span>
          <span className="price-val">₹{hotel.priceFrom.toLocaleString('en-IN')}</span>
          <span className="price-night">/night</span>
        </div>
        <div className="hc-hover-btn">View Details →</div>
      </div>

      {/* Content */}
      <div className="hc-content">
        <div className="hc-location">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          {hotel.location}
        </div>
        <h3 className="hc-title">{hotel.name}</h3>
        <p className="hc-desc">{hotel.description.slice(0, 90)}…</p>

        <div className="hc-footer">
          <div className="hc-rating">
            <Stars rating={hotel.rating} />
            <span className="rating-num">{hotel.rating}</span>
            <span className="review-count">({hotel.reviewCount.toLocaleString()} reviews)</span>
          </div>
          <button
            className="btn btn-primary btn-sm hc-btn"
            onClick={e => { e.stopPropagation(); navigate(`/hotels/${hotel.id}`); }}
          >
            Book Now
          </button>
        </div>

        {/* Amenity chips */}
        <div className="hc-amenities">
          {hotel.amenities.slice(0, 4).map(a => (
            <span key={a} className="amenity-chip">{a}</span>
          ))}
          {hotel.amenities.length > 4 && (
            <span className="amenity-chip more">+{hotel.amenities.length - 4}</span>
          )}
        </div>
      </div>

      <style>{`
        .hotel-card {
          background: var(--card); border: 1px solid var(--border);
          border-radius: 16px; overflow: hidden;
          cursor: pointer; transition: all 0.3s ease;
          animation: fadeIn 0.5s ease both;
          display: flex; flex-direction: column;
        }
        .hotel-card:hover {
          transform: translateY(-6px);
          border-color: rgba(201,168,76,0.35);
          box-shadow: 0 12px 40px rgba(0,0,0,0.4), 0 0 30px rgba(201,168,76,0.1);
        }
        .hc-image-wrap {
          position: relative; height: 220px; overflow: hidden;
        }
        .hc-image {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.5s ease;
        }
        .hotel-card:hover .hc-image { transform: scale(1.08); }
        .hc-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.6) 100%);
        }
        .hc-top-badges {
          position: absolute; top: 12px; left: 12px;
          display: flex; gap: 6px; flex-wrap: wrap;
        }
        .hc-category { font-size: 0.7rem !important; }
        .hc-tag {
          padding: 3px 9px; border-radius: 20px;
          background: rgba(0,0,0,0.55); border: 1px solid var(--overlay-medium);
          color: #e0e4f0; font-size: 0.7rem; font-weight: 500;
          backdrop-filter: blur(4px);
        }
        .hc-price-tag {
          position: absolute; bottom: 12px; right: 12px;
          background: rgba(var(--bg-rgb),0.85); backdrop-filter: blur(10px);
          border: 1px solid rgba(201,168,76,0.25); border-radius: 10px;
          padding: 6px 12px; text-align: right;
        }
        .price-from { display: block; font-size: 0.65rem; color: var(--text-secondary); line-height: 1; }
        .price-val { font-size: 1.15rem; font-weight: 800; color: #c9a84c; line-height: 1.2; }
        .price-night { font-size: 0.7rem; color: var(--text-secondary); margin-left: 2px; }
        .hc-hover-btn {
          position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
          background: rgba(201,168,76,0.15); backdrop-filter: blur(4px);
          color: #c9a84c; font-size: 1rem; font-weight: 700;
          opacity: 0; transition: opacity 0.3s;
          border-top: 1px solid rgba(201,168,76,0.2);
        }
        .hotel-card:hover .hc-hover-btn { opacity: 1; }
        .hc-content { padding: 20px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
        .hc-location {
          display: flex; align-items: center; gap: 5px;
          font-size: 0.78rem; color: #c9a84c; font-weight: 600;
          text-transform: uppercase; letter-spacing: 0.06em;
        }
        .hc-title {
          font-size: 1.05rem; font-weight: 700; color: var(--text-primary);
          line-height: 1.3;
        }
        .hc-desc { font-size: 0.83rem; color: var(--text-secondary); line-height: 1.6; flex: 1; }
        .hc-footer {
          display: flex; align-items: center; justify-content: space-between;
          margin-top: 4px;
        }
        .hc-rating { display: flex; align-items: center; gap: 5px; }
        .stars { display: flex; gap: 1px; }
        .star { color: #c9a84c; font-size: 0.75rem; }
        .star.empty { color: var(--border); }
        .star.half { color: #c9a84c; }
        .rating-num { font-size: 0.85rem; font-weight: 700; color: var(--text-primary); }
        .review-count { font-size: 0.75rem; color: var(--text-secondary); }
        .hc-btn { font-size: 0.8rem !important; padding: 7px 16px !important; }
        .hc-amenities { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 4px; }
        .amenity-chip {
          padding: 3px 10px; border-radius: 20px;
          background: var(--overlay-light); border: 1px solid var(--border);
          color: var(--text-secondary); font-size: 0.72rem;
        }
        .amenity-chip.more { color: #c9a84c; border-color: rgba(201,168,76,0.25); background: rgba(201,168,76,0.07); }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
