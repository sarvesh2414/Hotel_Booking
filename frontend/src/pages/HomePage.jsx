import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import HotelCard from '../components/HotelCard';
import { HOTELS } from '../data/hotels';

const STATS = [
  { value: '500+', label: 'Premium Hotels' },
  { value: '50K+', label: 'Happy Guests' },
  { value: '100+', label: 'Destinations' },
  { value: '4.9★', label: 'Average Rating' },
];

const DESTINATIONS = [
  { name: 'Mumbai', img: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=400&q=80', hotels: 48, tag: 'City of Dreams' },
  { name: 'Goa', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&q=80', hotels: 62, tag: 'Beach Paradise' },
  { name: 'Jaipur', img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400&q=80', hotels: 35, tag: 'Pink City' },
  { name: 'Kerala', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&q=80', hotels: 54, tag: "God's Own Country" },
  { name: 'Manali', img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400&q=80', hotels: 28, tag: 'Mountain Heaven' },
  { name: 'Delhi', img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&q=80', hotels: 73, tag: 'The Capital' },
];

const TESTIMONIALS = [
  { name: 'Priya Sharma', location: 'Bangalore', rating: 5, text: 'Royal Rooms made our anniversary trip absolutely magical! The Grand Maharaja Palace was beyond our expectations. Every detail was perfect.', avatar: 'P' },
  { name: 'Rahul Mehta', location: 'Mumbai', rating: 5, text: 'Booked the Kerala backwater villa for our honeymoon. The process was seamless and the hotel was even better than the photos. Highly recommended!', avatar: 'R' },
  { name: 'Sneha Iyer', location: 'Chennai', rating: 5, text: 'The best hotel booking experience I\'ve ever had. The Rajputana Heritage Haveli was a dream — authentic, luxurious, and incredibly welcoming.', avatar: 'S' },
];

const WHY_US = [
  { icon: '🔒', title: 'Secure Payments', desc: 'Bank-grade SSL encryption and PCI DSS compliant payment processing for complete peace of mind.' },
  { icon: '✅', title: 'Best Price Guarantee', desc: 'Find a lower price elsewhere? We\'ll match it. Guaranteed lowest rates on over 500 curated properties.' },
  { icon: '🎯', title: 'Curated Selection', desc: 'Every hotel is personally vetted by our team. Only the finest properties make it to our platform.' },
  { icon: '🌟', title: '24/7 Concierge', desc: 'Our team of luxury travel experts is available around the clock to assist with any request.' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [heroVisible, setHeroVisible] = useState(false);
  const featuredHotels = HOTELS.slice(0, 3);

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 100);
    const interval = setInterval(() => setActiveTestimonial(p => (p + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-page">
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient" />
          <div className="hero-particles">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="particle" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 5}s`, animationDuration: `${3 + Math.random() * 4}s` }} />
            ))}
          </div>
        </div>

        <div className={`hero-content container ${heroVisible ? 'visible' : ''}`}>
          <div className="hero-badge">
            <span className="badge-dot" />
            India's #1 Luxury Hotel Booking Platform
          </div>
          <h1 className="hero-title">
            Find Your <span className="text-gradient">Perfect</span><br />
            Luxury Escape
          </h1>
          <p className="hero-subtitle">
            Discover handpicked heritage palaces, beachfront resorts, and mountain retreats.<br />
            Extraordinary stays for unforgettable memories.
          </p>

          {/* Search Bar */}
          <div className="hero-search">
            <SearchBar />
          </div>

          {/* Quick tags */}
          <div className="hero-tags">
            <span className="tag-label">Popular:</span>
            {['Goa Beach', 'Heritage Jaipur', 'Kerala Backwaters', 'Himalayan Retreat'].map(tag => (
              <button key={tag} className="quick-tag" onClick={() => navigate(`/hotels?query=${tag.split(' ')[0]}`)}>
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="hero-stats container">
          {STATS.map((s, i) => (
            <div key={i} className="stat-item">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== DESTINATIONS ===== */}
      <section className="section destinations-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Explore India</span>
            <h2 className="section-title">Top <span className="text-gradient">Destinations</span></h2>
            <p className="section-subtitle">From coastal paradises to mountain retreats — discover India's most sought-after travel destinations.</p>
          </div>

          <div className="destinations-grid">
            {DESTINATIONS.map((dest, i) => (
              <div
                key={dest.name}
                className={`dest-card ${i === 0 ? 'dest-large' : ''}`}
                onClick={() => navigate(`/hotels?location=${dest.name}`)}
              >
                <img src={dest.img} alt={dest.name} loading="lazy" onError={e => { e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=60'; }} />
                <div className="dest-overlay" />
                <div className="dest-info">
                  <span className="dest-tag">{dest.tag}</span>
                  <h3 className="dest-name">{dest.name}</h3>
                  <span className="dest-count">{dest.hotels} hotels</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED HOTELS ===== */}
      <section className="section featured-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Editor's Picks</span>
            <h2 className="section-title">Featured <span className="text-gradient">Properties</span></h2>
            <p className="section-subtitle">Handpicked by our travel experts — the finest hotels across India right now.</p>
          </div>
          <div className="grid-3">
            {featuredHotels.map((hotel, i) => (
              <HotelCard key={hotel.id} hotel={hotel} index={i} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <button className="btn btn-secondary btn-lg" onClick={() => navigate('/hotels')}>
              View All Hotels →
            </button>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="section why-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Why Royal Rooms</span>
            <h2 className="section-title">The <span className="text-gradient">Royal Rooms</span> Advantage</h2>
          </div>
          <div className="grid-4 why-grid">
            {WHY_US.map((item, i) => (
              <div key={i} className="why-card">
                <div className="why-icon">{item.icon}</div>
                <h3 className="why-title">{item.title}</h3>
                <p className="why-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Guest Stories</span>
            <h2 className="section-title">What Our <span className="text-gradient">Guests</span> Say</h2>
          </div>
          <div className="testimonials-wrapper">
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-text">{TESTIMONIALS[activeTestimonial].text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{TESTIMONIALS[activeTestimonial].avatar}</div>
                <div>
                  <div className="testimonial-name">{TESTIMONIALS[activeTestimonial].name}</div>
                  <div className="testimonial-loc">📍 {TESTIMONIALS[activeTestimonial].location}</div>
                </div>
                <div className="testimonial-stars">{'★'.repeat(TESTIMONIALS[activeTestimonial].rating)}</div>
              </div>
            </div>
            <div className="testimonial-dots">
              {TESTIMONIALS.map((_, i) => (
                <button key={i} className={`dot ${i === activeTestimonial ? 'active' : ''}`} onClick={() => setActiveTestimonial(i)} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-bg" />
            <div className="cta-content">
              <h2 className="cta-title font-serif">Start Your Luxury Journey Today</h2>
              <p className="cta-subtitle">Join 50,000+ travelers who trust Royal Rooms for their premium hotel experiences.</p>
              <div className="cta-buttons">
                <button className="btn btn-primary btn-lg" onClick={() => navigate('/hotels')}>Explore Hotels</button>
                <button className="btn btn-ghost btn-lg" onClick={() => navigate('/signup')}>Create Free Account</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        /* ===== HERO ===== */
        .hero {
          min-height: 100vh; position: relative;
          display: flex; flex-direction: column; justify-content: center;
          padding-top: 80px; overflow: hidden;
        }
        .hero-bg {
          position: absolute; inset: 0; z-index: 0;
          background: linear-gradient(135deg, var(--bg) 0%, #fefcf5 40%, var(--bg) 100%);
        }
        .hero-gradient {
          position: absolute; inset: 0;
          background: radial-gradient(ellipse 80% 60% at 30% 40%, rgba(201,168,76,0.12) 0%, transparent 60%),
                      radial-gradient(ellipse 60% 50% at 80% 70%, rgba(59,130,246,0.06) 0%, transparent 50%);
        }
        .hero-particles { position: absolute; inset: 0; }
        .particle {
          position: absolute; width: 2px; height: 2px;
          background: rgba(201,168,76,0.4); border-radius: 50%;
          animation: particleFloat linear infinite;
        }
        @keyframes particleFloat {
          0% { transform: translateY(0) scale(1); opacity: 0.4; }
          50% { opacity: 0.8; transform: translateY(-30px) scale(1.5); }
          100% { transform: translateY(-60px) scale(0); opacity: 0; }
        }
        .hero-content {
          position: relative; z-index: 1; text-align: center;
          padding-top: 60px; padding-bottom: 60px;
          opacity: 0; transform: translateY(30px);
          transition: all 0.8s ease;
        }
        .hero-content.visible { opacity: 1; transform: translateY(0); }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(201,168,76,0.1); border: 1px solid rgba(201,168,76,0.3);
          border-radius: 30px; padding: 6px 16px; margin-bottom: 24px;
          font-size: 0.8rem; font-weight: 600; color: #c9a84c;
          text-transform: uppercase; letter-spacing: 0.06em;
        }
        .badge-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #c9a84c; animation: pulse 2s ease infinite;
        }
        @keyframes pulse { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.5; transform:scale(1.4); } }
        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.5rem, 7vw, 5rem);
          font-weight: 700; line-height: 1.1;
          color: var(--text-primary); margin-bottom: 20px;
        }
        .hero-subtitle {
          font-size: clamp(1rem, 2vw, 1.15rem);
          color: var(--text-secondary); line-height: 1.7;
          max-width: 600px; margin: 0 auto 40px;
        }
        .hero-search { max-width: 820px; margin: 0 auto 32px; }
        .hero-tags {
          display: flex; align-items: center; justify-content: center;
          gap: 10px; flex-wrap: wrap;
        }
        .tag-label { font-size: 0.82rem; color: var(--text-muted); font-weight: 600; }
        .quick-tag {
          padding: 6px 16px; border-radius: 20px;
          background: var(--overlay-light); border: 1px solid rgba(255,255,255,0.1);
          color: var(--text-secondary); font-size: 0.82rem; cursor: pointer; transition: all 0.2s;
        }
        .quick-tag:hover { background: rgba(201,168,76,0.1); border-color: rgba(201,168,76,0.4); color: #c9a84c; }
        .hero-stats {
          position: relative; z-index: 1;
          display: flex; justify-content: center; gap: 0;
          background: rgba(255,255,255,0.8); backdrop-filter: blur(20px);
          border-top: 1px solid var(--overlay-light);
          border-bottom: 1px solid var(--overlay-light);
        }
        .stat-item {
          flex: 1; max-width: 200px; text-align: center;
          padding: 24px 16px; border-right: 1px solid var(--overlay-light);
        }
        .stat-item:last-child { border-right: none; }
        .stat-value { display: block; font-size: 1.8rem; font-weight: 800; color: #c9a84c; line-height: 1; }
        .stat-label { display: block; font-size: 0.8rem; color: var(--text-secondary); margin-top: 4px; }

        /* ===== SECTION HEADERS ===== */
        .section-header { text-align: center; margin-bottom: 48px; }
        .section-eyebrow {
          display: inline-block; font-size: 0.75rem; font-weight: 700;
          color: #c9a84c; text-transform: uppercase; letter-spacing: 0.12em;
          margin-bottom: 10px;
          padding: 4px 16px; background: rgba(201,168,76,0.08);
          border-radius: 20px; border: 1px solid rgba(201,168,76,0.2);
        }
        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          font-weight: 700; color: var(--text-primary);
          line-height: 1.2; margin-bottom: 12px;
        }
        .section-subtitle { color: var(--text-secondary); font-size: 1rem; max-width: 520px; margin: 0 auto; }

        /* ===== DESTINATIONS ===== */
        .destinations-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-template-rows: repeat(2, 200px);
          gap: 16px;
        }
        .dest-large { grid-column: span 2; grid-row: span 2; }
        .dest-card {
          border-radius: 16px; overflow: hidden;
          position: relative; cursor: pointer;
        }
        .dest-card img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.5s ease;
        }
        .dest-card:hover img { transform: scale(1.1); }
        .dest-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.7) 100%);
        }
        .dest-info {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: 20px;
        }
        .dest-tag {
          display: block; font-size: 0.7rem; color: #c9a84c;
          text-transform: uppercase; letter-spacing: 0.08em;
          font-weight: 600; margin-bottom: 4px;
        }
        .dest-name { font-size: 1.3rem; font-weight: 700; color: #fff; margin-bottom: 4px; }
        .dest-count { font-size: 0.8rem; color: rgba(255,255,255,0.7); }
        .dest-large .dest-name { font-size: 2rem; }

        /* ===== WHY CARDS ===== */
        .why-section { background: linear-gradient(135deg, rgba(201,168,76,0.03) 0%, transparent 100%); }
        .why-card {
          background: var(--card); border: 1px solid var(--border);
          border-radius: 16px; padding: 32px;
          transition: all 0.3s; text-align: center;
        }
        .why-card:hover { transform: translateY(-4px); border-color: rgba(201,168,76,0.3); box-shadow: 0 8px 30px rgba(0,0,0,0.3); }
        .why-icon { font-size: 2.5rem; margin-bottom: 16px; }
        .why-title { font-size: 1rem; font-weight: 700; color: var(--text-primary); margin-bottom: 10px; }
        .why-desc { font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6; }

        /* ===== TESTIMONIALS ===== */
        .testimonials-section { background: var(--bg-alt); }
        .testimonials-wrapper { max-width: 700px; margin: 0 auto; }
        .testimonial-card {
          background: var(--card); border: 1px solid var(--border);
          border-radius: 20px; padding: 40px;
          position: relative; text-align: center;
          animation: fadeIn 0.5s ease;
        }
        .quote-icon {
          font-size: 5rem; line-height: 1; color: rgba(201,168,76,0.15);
          font-family: 'Playfair Display', serif;
          position: absolute; top: 10px; left: 30px;
        }
        .testimonial-text {
          font-size: 1.05rem; color: var(--text-secondary); line-height: 1.8;
          margin-bottom: 28px; position: relative; z-index: 1; font-style: italic;
        }
        .testimonial-author { display: flex; align-items: center; justify-content: center; gap: 14px; }
        .testimonial-avatar {
          width: 50px; height: 50px; border-radius: 50%;
          background: linear-gradient(135deg, #c9a84c, #a8873a);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.2rem; font-weight: 800; color: var(--bg);
        }
        .testimonial-name { font-weight: 700; color: var(--text-primary); font-size: 0.95rem; }
        .testimonial-loc { font-size: 0.8rem; color: var(--text-secondary); }
        .testimonial-stars { color: #c9a84c; font-size: 1.1rem; margin-left: auto; }
        .testimonial-dots { display: flex; justify-content: center; gap: 8px; margin-top: 24px; }
        .dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: var(--border); border: none; cursor: pointer; transition: all 0.3s;
        }
        .dot.active { background: #c9a84c; width: 24px; border-radius: 4px; }

        /* ===== CTA ===== */
        .cta-card {
          border-radius: 24px; padding: 72px 48px;
          position: relative; overflow: hidden; text-align: center;
          background: linear-gradient(135deg, var(--surface), var(--card));
          border: 1px solid rgba(201,168,76,0.2);
        }
        .cta-bg {
          position: absolute; inset: 0;
          background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.08) 0%, transparent 70%);
        }
        .cta-content { position: relative; z-index: 1; }
        .cta-title { font-size: clamp(1.8rem, 4vw, 2.4rem); color: var(--text-primary); margin-bottom: 16px; }
        .cta-subtitle { color: var(--text-secondary); font-size: 1.05rem; margin-bottom: 36px; }
        .cta-buttons { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 1024px) {
          .destinations-grid { grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(2, 180px); }
          .dest-large { grid-column: span 1; grid-row: span 1; }
          .dest-large .dest-name { font-size: 1.3rem; }
        }
        @media (max-width: 768px) {
          .destinations-grid { grid-template-columns: repeat(2, 1fr); grid-template-rows: auto; }
          .dest-card { height: 160px; }
          .hero-stats { flex-wrap: wrap; }
          .stat-item { flex: 0 0 50%; border-bottom: 1px solid var(--overlay-light); }
          .cta-card { padding: 48px 24px; }
          .why-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 480px) {
          .destinations-grid { grid-template-columns: 1fr; }
          .dest-card { height: 180px; }
          .why-grid { grid-template-columns: 1fr; }
        }
        @keyframes fadeIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
      `}</style>
    </div>
  );
}
