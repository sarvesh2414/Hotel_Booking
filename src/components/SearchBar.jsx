import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LOCATIONS } from '../data/hotels';

export default function SearchBar({ compact = false, initialValues = {} }) {
  const navigate = useNavigate();
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [form, setForm] = useState({
    location: initialValues.location || '',
    checkIn: initialValues.checkIn || today,
    checkOut: initialValues.checkOut || tomorrow,
    guests: initialValues.guests || 2,
  });
  const [errors, setErrors] = useState({});

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.location) e.location = 'Please select a destination';
    if (!form.checkIn) e.checkIn = 'Select check-in date';
    if (!form.checkOut) e.checkOut = 'Select check-out date';
    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn) {
      e.checkOut = 'Check-out must be after check-in';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const params = new URLSearchParams({
      location: form.location,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      guests: form.guests,
    });
    navigate(`/hotels?${params.toString()}`);
  };

  const nights = form.checkIn && form.checkOut
    ? Math.max(0, Math.round((new Date(form.checkOut) - new Date(form.checkIn)) / 86400000))
    : 0;

  return (
    <form onSubmit={handleSearch} className={`search-bar ${compact ? 'compact' : ''}`} noValidate>
      {/* Location */}
      <div className={`sb-field ${errors.location ? 'has-error' : ''}`}>
        <label className="sb-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          Destination
        </label>
        <select id="search-location" value={form.location} onChange={e => update('location', e.target.value)} className="sb-input">
          <option value="">Where to go?</option>
          {LOCATIONS.filter(l => l !== 'All Locations').map(l => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
        {errors.location && <span className="sb-error">{errors.location}</span>}
      </div>

      <div className="sb-divider" />

      {/* Check-in */}
      <div className={`sb-field ${errors.checkIn ? 'has-error' : ''}`}>
        <label className="sb-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Check-In
        </label>
        <input
          type="date"
          id="search-checkin"
          value={form.checkIn}
          min={today}
          onChange={e => update('checkIn', e.target.value)}
          className="sb-input"
        />
        {errors.checkIn && <span className="sb-error">{errors.checkIn}</span>}
      </div>

      <div className="sb-divider" />

      {/* Check-out */}
      <div className={`sb-field ${errors.checkOut ? 'has-error' : ''}`}>
        <label className="sb-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Check-Out
        </label>
        <input
          type="date"
          id="search-checkout"
          value={form.checkOut}
          min={form.checkIn || today}
          onChange={e => update('checkOut', e.target.value)}
          className="sb-input"
        />
        {errors.checkOut && <span className="sb-error">{errors.checkOut}</span>}
        {nights > 0 && !errors.checkOut && (
          <span className="sb-nights">{nights} night{nights !== 1 ? 's' : ''}</span>
        )}
      </div>

      <div className="sb-divider" />

      {/* Guests */}
      <div className="sb-field sb-guests-field">
        <label className="sb-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          Guests
        </label>
        <div className="guests-control">
          <button type="button" onClick={() => update('guests', Math.max(1, form.guests - 1))} className="guests-btn">−</button>
          <span className="guests-val">{form.guests}</span>
          <button type="button" onClick={() => update('guests', Math.min(10, form.guests + 1))} className="guests-btn">+</button>
        </div>
      </div>

      {/* Submit */}
      <button type="submit" className="sb-submit">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        {compact ? 'Search' : 'Search Hotels'}
      </button>

      <style>{`
        .search-bar {
          display: flex; align-items: stretch;
          background: #000000;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 20px;
          overflow: visible;
          box-shadow: 0 20px 60px rgba(0,0,0,0.5);
          backdrop-filter: blur(20px);
          position: relative;
          flex-wrap: wrap;
        }
        .sb-field {
          flex: 1; min-width: 140px;
          padding: 14px 20px;
          position: relative;
          display: flex; flex-direction: column; gap: 4px;
        }
        .sb-field.has-error { border-bottom: 2px solid #ef4444; }
        .sb-label {
          display: flex; align-items: center; gap: 5px;
          font-size: 0.7rem; font-weight: 700; color: #c9a84c;
          text-transform: uppercase; letter-spacing: 0.07em;
        }
        .sb-input {
          background: none; border: none; outline: none;
          color: #c9a84c; font-size: 0.95rem; font-weight: 500;
          font-family: 'Outfit', sans-serif;
          cursor: pointer; width: 100%;
        }
        .sb-input option { background: var(--card); color: var(--text-primary); }
        .sb-input::-webkit-calendar-picker-indicator { filter: invert(0.7); cursor: pointer; }
        .sb-error { font-size: 0.7rem; color: #ef4444; position: absolute; bottom: -18px; left: 20px; white-space: nowrap; }
        .sb-nights { font-size: 0.7rem; color: #c9a84c; font-weight: 600; }
        .sb-divider { width: 1px; background: rgba(255,255,255,0.08); margin: 12px 0; flex-shrink: 0; }
        .guests-control { display: flex; align-items: center; gap: 10px; }
        .guests-btn {
          width: 26px; height: 26px; border-radius: 50%;
          background: rgba(201,168,76,0.12); border: 1px solid rgba(201,168,76,0.3);
          color: #c9a84c; font-size: 1rem; font-weight: 700;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: all 0.2s; line-height: 1;
        }
        .guests-btn:hover { background: rgba(201,168,76,0.25); }
        .guests-val { font-size: 1rem; font-weight: 700; color: #c9a84c; min-width: 20px; text-align: center; }
        .sb-submit {
          display: flex; align-items: center; gap: 8px;
          padding: 0 32px; margin: 8px;
          background: linear-gradient(135deg, #c9a84c, #a8873a);
          color: var(--bg); font-size: 0.95rem; font-weight: 700;
          border: none; border-radius: 14px; cursor: pointer;
          transition: all 0.25s; white-space: nowrap;
          font-family: 'Outfit', sans-serif;
          flex-shrink: 0;
          box-shadow: 0 4px 15px rgba(201,168,76,0.3);
        }
        .sb-submit:hover { transform: translateY(-1px); box-shadow: 0 8px 25px rgba(201,168,76,0.45); }
        .search-bar.compact .sb-submit { padding: 0 24px; }
        @media (max-width: 768px) {
          .search-bar { flex-direction: column; border-radius: 16px; }
          .sb-divider { height: 1px; width: auto; margin: 0 16px; }
          .sb-submit { margin: 12px; padding: 14px 24px; border-radius: 12px; justify-content: center; }
        }
      `}</style>
    </form>
  );
}
