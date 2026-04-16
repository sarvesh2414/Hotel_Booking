import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import HotelCard from '../components/HotelCard';
import SearchBar from '../components/SearchBar';
import { HOTELS, LOCATIONS, CATEGORIES, searchHotels } from '../data/hotels';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'reviews', label: 'Most Reviewed' },
];

export default function HotelsPage() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    location: searchParams.get('location') || 'All Locations',
    category: searchParams.get('category') || 'All',
    minPrice: '',
    maxPrice: '',
    rating: '',
    query: searchParams.get('query') || '',
    sort: 'featured',
  });
  const [results, setResults] = useState(HOTELS);
  const [loading, setLoading] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      let filtered = searchHotels({
        location: filters.location !== 'All Locations' ? filters.location : '',
        category: filters.category !== 'All' ? filters.category : '',
        minPrice: filters.minPrice ? Number(filters.minPrice) : null,
        maxPrice: filters.maxPrice ? Number(filters.maxPrice) : null,
        rating: filters.rating ? Number(filters.rating) : null,
        query: filters.query,
      });

      // Sort
      switch (filters.sort) {
        case 'price_asc': filtered.sort((a, b) => a.priceFrom - b.priceFrom); break;
        case 'price_desc': filtered.sort((a, b) => b.priceFrom - a.priceFrom); break;
        case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
        case 'reviews': filtered.sort((a, b) => b.reviewCount - a.reviewCount); break;
        default: break;
      }

      setResults(filtered);
      setLoading(false);
    }, 300);
    return () => clearTimeout(timeout);
  }, [filters]);

  const update = (field, value) => setFilters(prev => ({ ...prev, [field]: value }));
  const resetFilters = () => setFilters({ location: 'All Locations', category: 'All', minPrice: '', maxPrice: '', rating: '', query: '', sort: 'featured' });

  const activeFilterCount = [
    filters.location !== 'All Locations',
    filters.category !== 'All',
    !!filters.minPrice,
    !!filters.maxPrice,
    !!filters.rating,
    !!filters.query,
  ].filter(Boolean).length;

  return (
    <div className="hotels-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <div className="ph-inner">
            <div>
              <p className="ph-eyebrow">Explore</p>
              <h1 className="page-title">Luxury Hotels <span className="text-gradient">Across India</span></h1>
              <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>
                {results.length} {results.length === 1 ? 'property' : 'properties'} found
                {filters.location !== 'All Locations' ? ` in ${filters.location}` : ''}
              </p>
            </div>
          </div>
          <div style={{ marginTop: 24 }}>
            <SearchBar compact initialValues={{ location: filters.location !== 'All Locations' ? filters.location : '' }} />
          </div>
        </div>
      </div>

      <div className="container hotels-layout">
        {/* Sidebar Filters */}
        <aside className={`filters-sidebar ${filtersOpen ? 'open' : ''}`}>
          <div className="filters-header">
            <h3>Filters {activeFilterCount > 0 && <span className="filter-badge">{activeFilterCount}</span>}</h3>
            {activeFilterCount > 0 && (
              <button className="reset-btn" onClick={resetFilters}>Clear All</button>
            )}
          </div>

          {/* Search */}
          <div className="filter-group">
            <label className="filter-label">Search</label>
            <div className="search-wrap">
              <input
                className="filter-input"
                placeholder="Hotel name, amenity..."
                value={filters.query}
                onChange={e => update('query', e.target.value)}
              />
              {filters.query && <button className="clear-input" onClick={() => update('query', '')}>✕</button>}
            </div>
          </div>

          {/* Location */}
          <div className="filter-group">
            <label className="filter-label">Destination</label>
            <div className="location-chips">
              {LOCATIONS.map(loc => (
                <button
                  key={loc}
                  className={`location-chip ${filters.location === loc ? 'active' : ''}`}
                  onClick={() => update('location', loc)}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div className="filter-group">
            <label className="filter-label">Category</label>
            <div className="location-chips">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`location-chip ${filters.category === cat ? 'active' : ''}`}
                  onClick={() => update('category', cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="filter-group">
            <label className="filter-label">Price per Night (₹)</label>
            <div className="price-inputs">
              <input
                type="number"
                className="filter-input"
                placeholder="Min"
                value={filters.minPrice}
                onChange={e => update('minPrice', e.target.value)}
              />
              <span style={{ color: 'var(--text-muted)' }}>—</span>
              <input
                type="number"
                className="filter-input"
                placeholder="Max"
                value={filters.maxPrice}
                onChange={e => update('maxPrice', e.target.value)}
              />
            </div>
          </div>

          {/* Rating */}
          <div className="filter-group">
            <label className="filter-label">Minimum Rating</label>
            <div className="rating-options">
              {[4.5, 4.0, 3.5, ''].map(r => (
                <button
                  key={r}
                  className={`rating-chip ${filters.rating === String(r) ? 'active' : ''}`}
                  onClick={() => update('rating', String(r))}
                >
                  {r ? `${r}★+` : 'Any'}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="hotels-main">
          {/* Toolbar */}
          <div className="hotels-toolbar">
            <button className={`mobile-filter-btn ${activeFilterCount > 0 ? 'has-filter' : ''}`} onClick={() => setFiltersOpen(!filtersOpen)}>
              ⚙ Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
            <div className="sort-wrap">
              <label style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Sort by:</label>
              <select className="sort-select" value={filters.sort} onChange={e => update('sort', e.target.value)}>
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>

          {/* Results */}
          {loading ? (
            <div className="loading-grid">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="skeleton-card">
                  <div className="skeleton" style={{ height: 220 }} />
                  <div style={{ padding: 20 }}>
                    <div className="skeleton" style={{ height: 14, marginBottom: 10 }} />
                    <div className="skeleton" style={{ height: 20, marginBottom: 8, width: '80%' }} />
                    <div className="skeleton" style={{ height: 12, marginBottom: 6 }} />
                    <div className="skeleton" style={{ height: 12, width: '60%' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : results.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🏨</div>
              <h3>No hotels found</h3>
              <p>Try adjusting your search filters for more results.</p>
              <button className="btn btn-primary" onClick={resetFilters}>Clear Filters</button>
            </div>
          ) : (
            <div className="hotels-grid">
              {results.map((hotel, i) => (
                <HotelCard key={hotel.id} hotel={hotel} index={i} />
              ))}
            </div>
          )}
        </main>
      </div>

      <style>{`
        .hotels-page { padding-top: 80px; min-height: 100vh; }
        .ph-inner { display: flex; align-items: flex-end; justify-content: space-between; }
        .ph-eyebrow { font-size: 0.75rem; font-weight: 700; color: #c9a84c; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px; }
        .hotels-layout {
          display: grid; grid-template-columns: 280px 1fr; gap: 32px;
          padding-top: 40px; padding-bottom: 80px; align-items: start;
        }
        .filters-sidebar {
          background: var(--card); border: 1px solid var(--border); border-radius: 16px;
          padding: 24px; position: sticky; top: 100px;
          max-height: calc(100vh - 120px); overflow-y: auto;
        }
        .filters-header {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 24px;
        }
        .filters-header h3 { font-size: 1rem; font-weight: 700; color: var(--text-primary); display: flex; align-items: center; gap: 8px; }
        .filter-badge {
          background: #c9a84c; color: var(--bg); border-radius: 50%;
          width: 20px; height: 20px; font-size: 0.7rem; font-weight: 800;
          display: inline-flex; align-items: center; justify-content: center;
        }
        .reset-btn { background: none; border: none; color: #c9a84c; font-size: 0.8rem; cursor: pointer; font-weight: 600; }
        .filter-group { margin-bottom: 24px; padding-bottom: 24px; border-bottom: 1px solid var(--border); }
        .filter-group:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
        .filter-label { display: block; font-size: 0.75rem; font-weight: 700; color: #c9a84c; text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 12px; }
        .filter-input {
          width: 100%; padding: 10px 14px; background: var(--surface);
          border: 1px solid var(--border); border-radius: 10px;
          color: var(--text-primary); font-size: 0.88rem;
          transition: border-color 0.2s; outline: none;
          font-family: 'Outfit', sans-serif;
        }
        .filter-input:focus { border-color: #c9a84c; }
        .filter-input::placeholder { color: var(--text-muted); }
        .search-wrap { position: relative; }
        .clear-input {
          position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
          background: none; border: none; color: var(--text-muted); cursor: pointer; font-size: 0.8rem;
        }
        .location-chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .location-chip {
          padding: 5px 12px; border-radius: 20px; font-size: 0.78rem;
          background: var(--surface); border: 1px solid var(--border); color: var(--text-secondary);
          cursor: pointer; transition: all 0.2s;
        }
        .location-chip.active { background: rgba(201,168,76,0.15); border-color: #c9a84c; color: #c9a84c; }
        .location-chip:hover:not(.active) { border-color: var(--text-secondary); color: var(--text-primary); }
        .price-inputs { display: flex; align-items: center; gap: 8px; }
        .price-inputs .filter-input { flex: 1; }
        .rating-options { display: flex; gap: 6px; }
        .rating-chip {
          padding: 5px 12px; border-radius: 20px; font-size: 0.78rem;
          background: var(--surface); border: 1px solid var(--border); color: var(--text-secondary);
          cursor: pointer; transition: all 0.2s;
        }
        .rating-chip.active { background: rgba(201,168,76,0.15); border-color: #c9a84c; color: #c9a84c; }
        .hotels-main { min-width: 0; }
        .hotels-toolbar {
          display: flex; align-items: center; justify-content: flex-end;
          gap: 12px; margin-bottom: 24px;
        }
        .mobile-filter-btn {
          display: none; padding: 9px 18px; border-radius: 10px;
          background: var(--card); border: 1px solid var(--border); color: var(--text-secondary);
          font-size: 0.85rem; cursor: pointer;
        }
        .mobile-filter-btn.has-filter { border-color: #c9a84c; color: #c9a84c; }
        .sort-wrap { display: flex; align-items: center; gap: 8px; }
        .sort-select {
          padding: 9px 14px; border-radius: 10px;
          background: var(--card); border: 1px solid var(--border);
          color: var(--text-primary); font-size: 0.85rem; outline: none;
          cursor: pointer; font-family: 'Outfit', sans-serif;
        }
        .hotels-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
        .loading-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
        .skeleton-card { background: var(--card); border-radius: 16px; overflow: hidden; border: 1px solid var(--border); }
        .empty-state {
          text-align: center; padding: 80px 24px;
          background: var(--card); border-radius: 16px; border: 1px solid var(--border);
        }
        .empty-icon { font-size: 3rem; margin-bottom: 16px; }
        .empty-state h3 { font-size: 1.2rem; font-weight: 700; color: var(--text-primary); margin-bottom: 8px; }
        .empty-state p { color: var(--text-secondary); margin-bottom: 24px; }
        @media (max-width: 1024px) {
          .hotels-layout { grid-template-columns: 1fr; }
          .filters-sidebar { position: fixed; left: 0; top: 80px; bottom: 0; z-index: 200; transform: translateX(-110%); transition: transform 0.3s; border-radius: 0; max-height: 100vh; width: 300px; }
          .filters-sidebar.open { transform: translateX(0); }
          .mobile-filter-btn { display: flex; }
        }
        @media (max-width: 640px) { .hotels-grid, .loading-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
