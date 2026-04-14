import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getHotelById } from '../data/hotels';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { useToast } from '../context/ToastContext';

export default function BookingPage() {
  const { hotelId, roomId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createBooking } = useBookings();
  const toast = useToast();
  const hotel = getHotelById(hotelId);
  const room = hotel?.rooms.find(r => r.id === roomId);

  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [form, setForm] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
    email: user?.email || '',
    phone: user?.phone || '',
    checkIn: today,
    checkOut: tomorrow,
    guests: 1,
    specialRequests: '',
    paymentMethod: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCVV: '',
    cardHolder: '',
    agreeTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: Guest Info, 2: Payment

  if (!hotel || !room) {
    return (
      <div style={{ paddingTop: 120, textAlign: 'center', minHeight: '100vh' }}>
        <h2 style={{ color: 'var(--text-primary)' }}>Room not found</h2>
        <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/hotels')}>Browse Hotels</button>
      </div>
    );
  }

  const nights = Math.max(1, Math.round((new Date(form.checkOut) - new Date(form.checkIn)) / 86400000));
  const subtotal = room.price * nights;
  const taxes = Math.round(subtotal * 0.12);
  const serviceFee = 500;
  const total = subtotal + taxes + serviceFee;

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validateStep1 = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'First name is required';
    if (!form.lastName.trim()) e.lastName = 'Last name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ''))) e.phone = 'Enter a valid 10-digit phone number';
    if (!form.checkIn) e.checkIn = 'Check-in date required';
    if (!form.checkOut) e.checkOut = 'Check-out date required';
    if (form.checkIn >= form.checkOut) e.checkOut = 'Check-out must be after check-in';
    if (form.guests < 1 || form.guests > room.capacity) e.guests = `Max ${room.capacity} guests for this room`;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e = {};
    if (form.paymentMethod === 'card') {
      if (!form.cardHolder.trim()) e.cardHolder = 'Card holder name required';
      if (!form.cardNumber.replace(/\s/g, '') || !/^\d{16}$/.test(form.cardNumber.replace(/\s/g, ''))) e.cardNumber = 'Enter a valid 16-digit card number';
      if (!form.cardExpiry || !/^\d{2}\/\d{2}$/.test(form.cardExpiry)) e.cardExpiry = 'Enter valid expiry (MM/YY)';
      if (!form.cardCVV || !/^\d{3,4}$/.test(form.cardCVV)) e.cardCVV = 'Enter valid CVV';
    }
    if (!form.agreeTerms) e.agreeTerms = 'Please accept terms and conditions';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep2()) return;
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 1500));
      const booking = createBooking({
        userId: user.id,
        hotelId: hotel.id,
        hotelName: hotel.name,
        hotelImage: hotel.image,
        hotelLocation: hotel.location,
        roomId: room.id,
        roomType: room.type,
        roomPrice: room.price,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        guests: form.guests,
        nights,
        subtotal,
        taxes,
        serviceFee,
        total,
        guestName: `${form.firstName} ${form.lastName}`,
        guestEmail: form.email,
        guestPhone: form.phone,
        specialRequests: form.specialRequests,
        paymentMethod: form.paymentMethod,
      });
      toast.success('Booking confirmed! 🎉', 'Your room has been reserved successfully');
      navigate(`/booking-confirmation/${booking.id}`);
    } catch (err) {
      toast.error('Booking failed', 'Please try again');
    } finally {
      setLoading(false);
    }
  };

  const formatCard = (val) => val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = (val) => {
    const v = val.replace(/\D/g, '').slice(0, 4);
    return v.length >= 2 ? `${v.slice(0, 2)}/${v.slice(2)}` : v;
  };

  return (
    <div className="booking-page">
      <div className="page-header">
        <div className="container">
          <button className="back-link" onClick={() => navigate(-1)}>← Back to Hotel</button>
          <h1 className="page-title" style={{ marginTop: 8 }}>Complete Your <span className="text-gradient">Booking</span></h1>
        </div>
      </div>

      <div className="container booking-layout">
        {/* Left: Form */}
        <div className="booking-form-wrap">
          {/* Steps */}
          <div className="steps-bar">
            <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'done' : ''}`}>
              <div className="step-num">{step > 1 ? '✓' : '1'}</div>
              <span>Guest Details</span>
            </div>
            <div className="step-line" />
            <div className={`step ${step >= 2 ? 'active' : ''}`}>
              <div className="step-num">2</div>
              <span>Payment</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {step === 1 && (
              <div className="form-section animate-fade">
                <h2 className="form-section-title">Guest Information</h2>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">First Name *</label>
                    <input id="firstName" className={`form-control ${errors.firstName ? 'error' : ''}`} value={form.firstName} onChange={e => update('firstName', e.target.value)} placeholder="John" />
                    {errors.firstName && <div className="form-error">⚠ {errors.firstName}</div>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name *</label>
                    <input id="lastName" className={`form-control ${errors.lastName ? 'error' : ''}`} value={form.lastName} onChange={e => update('lastName', e.target.value)} placeholder="Doe" />
                    {errors.lastName && <div className="form-error">⚠ {errors.lastName}</div>}
                  </div>
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input id="email" type="email" className={`form-control ${errors.email ? 'error' : ''}`} value={form.email} onChange={e => update('email', e.target.value)} placeholder="john@example.com" />
                    {errors.email && <div className="form-error">⚠ {errors.email}</div>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input id="phone" type="tel" className={`form-control ${errors.phone ? 'error' : ''}`} value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="9876543210" />
                    {errors.phone && <div className="form-error">⚠ {errors.phone}</div>}
                  </div>
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Check-In Date *</label>
                    <input id="checkIn" type="date" className={`form-control ${errors.checkIn ? 'error' : ''}`} value={form.checkIn} min={today} onChange={e => update('checkIn', e.target.value)} />
                    {errors.checkIn && <div className="form-error">⚠ {errors.checkIn}</div>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Check-Out Date *</label>
                    <input id="checkOut" type="date" className={`form-control ${errors.checkOut ? 'error' : ''}`} value={form.checkOut} min={form.checkIn || today} onChange={e => update('checkOut', e.target.value)} />
                    {errors.checkOut && <div className="form-error">⚠ {errors.checkOut}</div>}
                  </div>
                </div>
                <div className="form-group" style={{ maxWidth: 160 }}>
                  <label className="form-label">Number of Guests *</label>
                  <input id="guests" type="number" className={`form-control ${errors.guests ? 'error' : ''}`} value={form.guests} min={1} max={room.capacity} onChange={e => update('guests', Number(e.target.value))} />
                  {errors.guests && <div className="form-error">⚠ {errors.guests}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label">Special Requests (Optional)</label>
                  <textarea id="specialRequests" className="form-control" rows={3} value={form.specialRequests} onChange={e => update('specialRequests', e.target.value)} placeholder="Any special requests, dietary requirements, room preferences..." style={{ resize: 'vertical' }} />
                </div>
                <button type="button" className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={handleNext}>
                  Continue to Payment →
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="form-section animate-fade">
                <h2 className="form-section-title">Payment Details</h2>

                {/* Payment Method */}
                <div className="payment-methods">
                  {[
                    { value: 'card', label: 'Credit/Debit Card', icon: '💳' },
                    { value: 'upi', label: 'UPI', icon: '📱' },
                    { value: 'netbanking', label: 'Net Banking', icon: '🏦' },
                  ].map(pm => (
                    <button
                      key={pm.value}
                      type="button"
                      className={`pm-option ${form.paymentMethod === pm.value ? 'active' : ''}`}
                      onClick={() => update('paymentMethod', pm.value)}
                    >
                      <span>{pm.icon}</span>
                      <span>{pm.label}</span>
                    </button>
                  ))}
                </div>

                {form.paymentMethod === 'card' && (
                  <div>
                    <div className="form-group">
                      <label className="form-label">Card Holder Name *</label>
                      <input id="cardHolder" className={`form-control ${errors.cardHolder ? 'error' : ''}`} value={form.cardHolder} onChange={e => update('cardHolder', e.target.value)} placeholder="Name as on card" />
                      {errors.cardHolder && <div className="form-error">⚠ {errors.cardHolder}</div>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Card Number *</label>
                      <input id="cardNumber" className={`form-control ${errors.cardNumber ? 'error' : ''}`} value={form.cardNumber} onChange={e => update('cardNumber', formatCard(e.target.value))} placeholder="1234 5678 9012 3456" maxLength={19} />
                      {errors.cardNumber && <div className="form-error">⚠ {errors.cardNumber}</div>}
                    </div>
                    <div className="grid-2">
                      <div className="form-group">
                        <label className="form-label">Expiry Date *</label>
                        <input id="cardExpiry" className={`form-control ${errors.cardExpiry ? 'error' : ''}`} value={form.cardExpiry} onChange={e => update('cardExpiry', formatExpiry(e.target.value))} placeholder="MM/YY" maxLength={5} />
                        {errors.cardExpiry && <div className="form-error">⚠ {errors.cardExpiry}</div>}
                      </div>
                      <div className="form-group">
                        <label className="form-label">CVV *</label>
                        <input id="cardCVV" className={`form-control ${errors.cardCVV ? 'error' : ''}`} value={form.cardCVV} onChange={e => update('cardCVV', e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="123" type="password" />
                        {errors.cardCVV && <div className="form-error">⚠ {errors.cardCVV}</div>}
                      </div>
                    </div>
                  </div>
                )}

                {form.paymentMethod === 'upi' && (
                  <div className="form-group">
                    <label className="form-label">UPI ID *</label>
                    <input className="form-control" placeholder="yourname@upi" />
                  </div>
                )}

                {form.paymentMethod === 'netbanking' && (
                  <div className="form-group">
                    <label className="form-label">Select Bank *</label>
                    <select className="form-control">
                      <option value="">Choose your bank</option>
                      {['SBI', 'HDFC', 'ICICI', 'Axis Bank', 'Kotak', 'Yes Bank'].map(b => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Terms */}
                <div className={`terms-check ${errors.agreeTerms ? 'error' : ''}`}>
                  <label className="check-label">
                    <input type="checkbox" checked={form.agreeTerms} onChange={e => update('agreeTerms', e.target.checked)} id="agreeTerms" />
                    <span>I agree to the <a href="#" style={{ color: '#c9a84c' }}>Terms & Conditions</a> and <a href="#" style={{ color: '#c9a84c' }}>Privacy Policy</a></span>
                  </label>
                  {errors.agreeTerms && <div className="form-error">⚠ {errors.agreeTerms}</div>}
                </div>

                <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                  <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ flex: 1 }} disabled={loading}>
                    {loading ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span className="spinner" />
                        Processing...
                      </span>
                    ) : `Pay ₹${total.toLocaleString('en-IN')} →`}
                  </button>
                </div>
                <div className="secure-badge">
                  🔒 Secured by 256-bit SSL encryption · PCI DSS Compliant
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Right: Booking Summary */}
        <aside className="booking-summary">
          <div className="bs-hotel">
            <img src={hotel.image} alt={hotel.name} className="bs-hotel-img" onError={e => { e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&q=60'; }} />
            <div>
              <div className="bs-hotel-name">{hotel.name}</div>
              <div className="bs-hotel-loc">📍 {hotel.location}</div>
              <div className="bs-room-type">🛏 {room.type}</div>
            </div>
          </div>

          <div className="divider" />

          <div className="bs-dates">
            <div className="bs-date-item">
              <div className="bs-date-label">Check-In</div>
              <div className="bs-date-val">{form.checkIn ? new Date(form.checkIn).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}</div>
            </div>
            <div className="bs-date-arrow">→</div>
            <div className="bs-date-item">
              <div className="bs-date-label">Check-Out</div>
              <div className="bs-date-val">{form.checkOut ? new Date(form.checkOut).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}</div>
            </div>
          </div>

          <div className="bs-nights">{nights} {nights === 1 ? 'Night' : 'Nights'} · {form.guests} {form.guests === 1 ? 'Guest' : 'Guests'}</div>

          <div className="divider" />

          <div className="bs-breakdown">
            <div className="bs-row"><span>₹{room.price.toLocaleString('en-IN')} × {nights} nights</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
            <div className="bs-row"><span>Taxes & Fees (12%)</span><span>₹{taxes.toLocaleString('en-IN')}</span></div>
            <div className="bs-row"><span>Service Fee</span><span>₹{serviceFee.toLocaleString('en-IN')}</span></div>
          </div>

          <div className="divider" />

          <div className="bs-total">
            <span>Total</span>
            <span className="bs-total-val">₹{total.toLocaleString('en-IN')}</span>
          </div>

          <div className="bs-badges">
            <span className="bs-badge">✓ Free Cancellation</span>
            <span className="bs-badge">✓ Best Price</span>
            <span className="bs-badge">🔒 Secure</span>
          </div>
        </aside>
      </div>

      <style>{`
        .booking-page { padding-top: 80px; min-height: 100vh; }
        .back-link { background: none; border: none; color: var(--text-secondary); cursor: pointer; font-size: 0.88rem; display: flex; align-items: center; gap: 6px; }
        .back-link:hover { color: #c9a84c; }
        .booking-layout { display: grid; grid-template-columns: 1fr 360px; gap: 40px; padding-top: 40px; padding-bottom: 80px; align-items: start; }
        .steps-bar { display: flex; align-items: center; gap: 12px; margin-bottom: 32px; }
        .step { display: flex; align-items: center; gap: 10px; }
        .step-num {
          width: 32px; height: 32px; border-radius: 50%; background: var(--border);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.85rem; font-weight: 700; color: var(--text-secondary); transition: all 0.3s;
        }
        .step.active .step-num { background: linear-gradient(135deg, #c9a84c, #a8873a); color: var(--bg); }
        .step.done .step-num { background: #22c55e; color: #fff; }
        .step span { font-size: 0.88rem; color: var(--text-secondary); font-weight: 600; }
        .step.active span { color: var(--text-primary); }
        .step-line { flex: 0 0 40px; height: 2px; background: var(--border); border-radius: 2px; }
        .form-section { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 32px; }
        .form-section-title { font-size: 1.25rem; font-weight: 700; color: var(--text-primary); margin-bottom: 24px; }
        .payment-methods { display: flex; gap: 10px; margin-bottom: 24px; }
        .pm-option {
          flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px;
          padding: 14px 8px; border-radius: 12px; border: 1.5px solid var(--border);
          background: var(--surface); color: var(--text-secondary); cursor: pointer; transition: all 0.2s;
          font-size: 0.8rem; font-weight: 600;
        }
        .pm-option.active { border-color: #c9a84c; background: rgba(201,168,76,0.08); color: #c9a84c; }
        .pm-option span:first-child { font-size: 1.4rem; }
        .terms-check { margin-bottom: 20px; }
        .check-label { display: flex; align-items: flex-start; gap: 10px; font-size: 0.85rem; color: var(--text-secondary); cursor: pointer; }
        .check-label input { margin-top: 3px; accent-color: #c9a84c; width: 16px; height: 16px; cursor: pointer; }
        .terms-check.error .check-label { color: #ef4444; }
        .spinner {
          width: 16px; height: 16px; border: 2px solid rgba(0,0,0,0.3);
          border-top-color: var(--bg); border-radius: 50%;
          animation: spin 0.7s linear infinite; flex-shrink: 0;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .secure-badge { text-align: center; font-size: 0.75rem; color: var(--text-muted); margin-top: 14px; }
        .booking-summary {
          background: var(--card); border: 1px solid var(--border); border-radius: 20px;
          padding: 24px; position: sticky; top: 100px;
        }
        .bs-hotel { display: flex; gap: 14px; align-items: flex-start; margin-bottom: 4px; }
        .bs-hotel-img { width: 80px; height: 70px; border-radius: 10px; object-fit: cover; flex-shrink: 0; }
        .bs-hotel-name { font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 4px; }
        .bs-hotel-loc, .bs-room-type { font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 3px; }
        .bs-dates { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
        .bs-date-item { flex: 1; }
        .bs-date-label { font-size: 0.7rem; color: #c9a84c; text-transform: uppercase; letter-spacing: 0.06em; font-weight: 700; margin-bottom: 4px; }
        .bs-date-val { font-size: 0.88rem; font-weight: 700; color: var(--text-primary); }
        .bs-date-arrow { color: var(--text-muted); font-size: 1.2rem; }
        .bs-nights { font-size: 0.8rem; color: var(--text-secondary); text-align: center; margin-bottom: 4px; }
        .bs-breakdown { display: flex; flex-direction: column; gap: 10px; }
        .bs-row { display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-secondary); }
        .bs-total { display: flex; justify-content: space-between; align-items: center; }
        .bs-total span:first-child { font-size: 0.95rem; font-weight: 700; color: var(--text-primary); }
        .bs-total-val { font-size: 1.6rem; font-weight: 800; color: #c9a84c; }
        .bs-badges { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 16px; }
        .bs-badge { padding: 4px 10px; background: rgba(34,197,94,0.08); border: 1px solid rgba(34,197,94,0.2); border-radius: 20px; font-size: 0.72rem; color: #22c55e; }
        @media (max-width: 1024px) { .booking-layout { grid-template-columns: 1fr; } .booking-summary { position: static; order: -1; } }
        @media (max-width: 480px) { .payment-methods { flex-direction: column; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
