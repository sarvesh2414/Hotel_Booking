import React, { useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useBookings } from '../context/BookingContext';

export default function BookingConfirmationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBookingById } = useBookings();
  const [booking, setBooking] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const confettiRef = useRef(false);

  useEffect(() => {
    getBookingById(id).then(data => {
      setBooking(data);
      setLoading(false);
      if (data && !confettiRef.current) {
        confettiRef.current = true;
      }
    });
    window.scrollTo(0, 0);
  }, [id, getBookingById]);

  if (loading) {
    return <div style={{ paddingTop: 120, textAlign: 'center', minHeight: '100vh', color: 'var(--text-primary)' }}>Loading booking details...</div>;
  }

  if (!booking) {
    return (
      <div style={{ paddingTop: 120, textAlign: 'center', minHeight: '100vh' }}>
        <h2 style={{ color: 'var(--text-primary)' }}>Booking not found</h2>
        <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/bookings')}>View My Bookings</button>
      </div>
    );
  }

  const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="confirmation-page">
      {/* Success Banner */}
      <div className="success-banner">
        <div className="confetti-wrap">
          {[...Array(30)].map((_, i) => (
            <div key={i} className="confetti-piece" style={{
              left: `${Math.random() * 100}%`,
              background: ['#c9a84c', '#22c55e', '#3b82f6', '#f59e0b', '#ec4899'][i % 5],
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
              width: `${4 + Math.random() * 6}px`,
              height: `${4 + Math.random() * 6}px`,
            }} />
          ))}
        </div>
        <div className="success-icon">✓</div>
        <h1 className="success-title">Booking Confirmed!</h1>
        <p className="success-sub">Your luxury stay has been reserved successfully.</p>
        <div className="booking-id-badge">Booking ID: <strong>{booking.id}</strong></div>
      </div>

      <div className="container conf-content">
        {/* Main Booking Card */}
        <div className="conf-card">
          <div className="conf-hotel">
            <img src={booking.hotelImage} alt={booking.hotelName} className="conf-hotel-img" onError={e => { e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&q=60'; }} />
            <div className="conf-hotel-info">
              <h2 className="conf-hotel-name">{booking.hotelName}</h2>
              <p className="conf-hotel-loc">📍 {booking.hotelLocation}</p>
              <p className="conf-room-type">🛏 {booking.roomType}</p>
              <span className="badge badge-success">✓ Confirmed</span>
            </div>
          </div>

          <div className="divider" />

          {/* Stay Details */}
          <div className="conf-details-grid">
            <div className="conf-detail-card">
              <div className="cd-icon">📅</div>
              <div>
                <div className="cd-label">Check-In</div>
                <div className="cd-value">{fmt(booking.checkIn)}</div>
              </div>
            </div>
            <div className="conf-detail-card">
              <div className="cd-icon">📅</div>
              <div>
                <div className="cd-label">Check-Out</div>
                <div className="cd-value">{fmt(booking.checkOut)}</div>
              </div>
            </div>
            <div className="conf-detail-card">
              <div className="cd-icon">🌙</div>
              <div>
                <div className="cd-label">Duration</div>
                <div className="cd-value">{booking.nights} Night{booking.nights !== 1 ? 's' : ''}</div>
              </div>
            </div>
            <div className="conf-detail-card">
              <div className="cd-icon">👥</div>
              <div>
                <div className="cd-label">Guests</div>
                <div className="cd-value">{booking.guests} Guest{booking.guests !== 1 ? 's' : ''}</div>
              </div>
            </div>
          </div>

          <div className="divider" />

          {/* Guest Info */}
          <div className="conf-section">
            <h3 className="conf-section-title">Guest Information</h3>
            <div className="conf-info-grid">
              <div><span className="ci-label">Name</span><span className="ci-val">{booking.guestName}</span></div>
              <div><span className="ci-label">Email</span><span className="ci-val">{booking.guestEmail}</span></div>
              <div><span className="ci-label">Phone</span><span className="ci-val">{booking.guestPhone}</span></div>
              <div><span className="ci-label">Booked On</span><span className="ci-val">{new Date(booking.createdAt).toLocaleDateString('en-IN')}</span></div>
              {booking.specialRequests && (
                <div style={{ gridColumn: '1/-1' }}>
                  <span className="ci-label">Special Requests</span>
                  <span className="ci-val">{booking.specialRequests}</span>
                </div>
              )}
            </div>
          </div>

          <div className="divider" />

          {/* Price Breakdown */}
          <div className="conf-section">
            <h3 className="conf-section-title">Payment Summary</h3>
            <div className="price-breakdown">
              <div className="pb-row"><span>Room ({booking.nights} nights × ₹{booking.roomPrice?.toLocaleString('en-IN')})</span><span>₹{booking.subtotal?.toLocaleString('en-IN')}</span></div>
              <div className="pb-row"><span>Taxes & Fees (12%)</span><span>₹{booking.taxes?.toLocaleString('en-IN')}</span></div>
              <div className="pb-row"><span>Service Fee</span><span>₹{booking.serviceFee?.toLocaleString('en-IN')}</span></div>
              <div className="divider" style={{ margin: '12px 0' }} />
              <div className="pb-total"><span>Total Paid</span><span className="pb-total-val">₹{booking.total?.toLocaleString('en-IN')}</span></div>
            </div>
            <div className="payment-method-badge">
              🔒 Paid via {booking.paymentMethod === 'card' ? 'Credit/Debit Card' : booking.paymentMethod?.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="conf-info-cards">
          <div className="info-card yellow">
            <div className="ic-icon">📧</div>
            <div>
              <div className="ic-title">Confirmation Email</div>
              <div className="ic-desc">A booking confirmation has been sent to {booking.guestEmail}</div>
            </div>
          </div>
          <div className="info-card blue">
            <div className="ic-icon">🎫</div>
            <div>
              <div className="ic-title">Booking Voucher</div>
              <div className="ic-desc">Present your Booking ID {booking.id} at check-in</div>
            </div>
          </div>
          <div className="info-card green">
            <div className="ic-icon">🔄</div>
            <div>
              <div className="ic-title">Free Cancellation</div>
              <div className="ic-desc">Cancel up to 24 hours before check-in for a full refund</div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="conf-actions">
          <button className="btn btn-secondary btn-lg" onClick={() => navigate('/bookings')}>View All Bookings</button>
          <button className="btn btn-ghost btn-lg" onClick={() => navigate('/hotels')}>Book Another Hotel</button>
          <button className="btn btn-ghost btn-lg" onClick={() => window.print()}>🖨 Print Voucher</button>
        </div>
      </div>

      <style>{`
        .confirmation-page { padding-top: 80px; min-height: 100vh; }
        .success-banner {
          background: linear-gradient(135deg, var(--bg-alt), var(--card));
          padding: 64px 24px 48px; text-align: center; position: relative; overflow: hidden;
          border-bottom: 1px solid var(--border);
        }
        .confetti-wrap { position: absolute; inset: 0; pointer-events: none; }
        .confetti-piece {
          position: absolute; top: -10px; border-radius: 2px;
          animation: confettiFall linear both;
        }
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
        .success-icon {
          width: 80px; height: 80px; border-radius: 50%;
          background: linear-gradient(135deg, #22c55e, #16a34a);
          display: flex; align-items: center; justify-content: center;
          font-size: 2rem; color: #fff; margin: 0 auto 20px;
          box-shadow: 0 8px 30px rgba(34,197,94,0.3);
          animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        @keyframes popIn { 0% { transform: scale(0); } 100% { transform: scale(1); } }
        .success-title { font-family: 'Playfair Display', serif; font-size: clamp(1.8rem, 4vw, 2.8rem); color: var(--text-primary); margin-bottom: 10px; }
        .success-sub { color: var(--text-secondary); font-size: 1.05rem; margin-bottom: 20px; }
        .booking-id-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(201,168,76,0.1); border: 1px solid rgba(201,168,76,0.3);
          color: #c9a84c; padding: 8px 20px; border-radius: 30px; font-size: 0.9rem;
        }
        .conf-content { padding-top: 40px; padding-bottom: 80px; max-width: 800px; }
        .conf-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 32px; margin-bottom: 20px; }
        .conf-hotel { display: flex; gap: 20px; align-items: flex-start; }
        .conf-hotel-img { width: 100px; height: 90px; border-radius: 12px; object-fit: cover; flex-shrink: 0; }
        .conf-hotel-name { font-family: 'Playfair Display', serif; font-size: 1.3rem; font-weight: 700; color: var(--text-primary); margin-bottom: 6px; }
        .conf-hotel-loc, .conf-room-type { font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 4px; }
        .conf-details-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
        .conf-detail-card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 14px; display: flex; align-items: center; gap: 10px; }
        .cd-icon { font-size: 1.3rem; }
        .cd-label { font-size: 0.7rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 3px; }
        .cd-value { font-size: 0.88rem; font-weight: 700; color: var(--text-primary); }
        .conf-section { margin-bottom: 4px; }
        .conf-section-title { font-size: 0.95rem; font-weight: 700; color: #c9a84c; margin-bottom: 16px; text-transform: uppercase; letter-spacing: 0.06em; }
        .conf-info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
        .ci-label { display: block; font-size: 0.72rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 3px; }
        .ci-val { font-size: 0.9rem; font-weight: 600; color: var(--text-primary); }
        .price-breakdown { display: flex; flex-direction: column; gap: 10px; }
        .pb-row { display: flex; justify-content: space-between; font-size: 0.88rem; color: var(--text-secondary); }
        .pb-total { display: flex; justify-content: space-between; align-items: center; }
        .pb-total span:first-child { font-size: 0.95rem; font-weight: 700; color: var(--text-primary); }
        .pb-total-val { font-size: 1.5rem; font-weight: 800; color: #c9a84c; }
        .payment-method-badge { margin-top: 14px; padding: 10px 16px; background: rgba(34,197,94,0.07); border: 1px solid rgba(34,197,94,0.2); border-radius: 10px; font-size: 0.82rem; color: #22c55e; }
        .conf-info-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 28px; }
        .info-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 20px; display: flex; gap: 14px; }
        .info-card.yellow { border-color: rgba(201,168,76,0.2); }
        .info-card.blue { border-color: rgba(59,130,246,0.2); }
        .info-card.green { border-color: rgba(34,197,94,0.2); }
        .ic-icon { font-size: 1.8rem; flex-shrink: 0; }
        .ic-title { font-size: 0.88rem; font-weight: 700; color: var(--text-primary); margin-bottom: 4px; }
        .ic-desc { font-size: 0.78rem; color: var(--text-secondary); line-height: 1.5; }
        .conf-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        @media (max-width: 768px) {
          .conf-details-grid { grid-template-columns: repeat(2, 1fr); }
          .conf-info-cards { grid-template-columns: 1fr; }
          .conf-actions { flex-direction: column; }
          .conf-hotel { flex-direction: column; }
        }
        @media (max-width: 480px) { .conf-info-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
