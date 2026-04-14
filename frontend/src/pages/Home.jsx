import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Base from '../components/Base';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// ─────────────────────────────────────────────────────────────
// SCROLL REVEAL HOOK
// ─────────────────────────────────────────────────────────────
const useScrollReveal = (options = {}) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.unobserve(el); } },
      { threshold: 0.1, ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
};

// ─────────────────────────────────────────────────────────────
// STATIC DATA
// ─────────────────────────────────────────────────────────────
const FEATURES = [
  { icon: '🔍', title: 'Smart Search & Filters',  desc: 'Filter by location, price range, bedrooms and amenities with intelligent search.',       color: 'bg-slate-100'   },
  { icon: '🗺️', title: 'Interactive Map View',    desc: 'Explore neighbourhoods, schools, hospitals and commute times on a live property map.',    color: 'bg-blue-50'     },
  { icon: '❤️', title: 'Saved Favourites',         desc: 'Bookmark properties and compare them side-by-side to make the best decision.',            color: 'bg-rose-50'     },
  { icon: '🤖', title: 'AI Price Estimator',       desc: 'Get instant AI-powered valuations based on real market data across Kenya.',               color: 'bg-violet-50'   },
  { icon: '🧮', title: 'Mortgage Calculator',      desc: 'Calculate monthly repayments, total interest and affordability in seconds.',              color: 'bg-amber-50'    },
  { icon: '🏠', title: 'Virtual Tours',            desc: 'Walk through properties from your phone with immersive 360° virtual tours.',              color: 'bg-emerald-50'  },
];

const STATS = [
  { value: '12,400+', label: 'Active Listings'  },
  { value: '4,800+',  label: 'Happy Buyers'     },
  { value: '380+',    label: 'Verified Agents'  },
  { value: '47',      label: 'Counties Covered' },
];

// ─────────────────────────────────────────────────────────────
// SEARCH BAR
// ─────────────────────────────────────────────────────────────
const SearchBar = ({ isLoaded }) => {
  const [type, setType] = useState('Buy');
  return (
    <div className={`bg-white rounded-2xl shadow-2xl p-2 max-w-3xl w-full mx-auto transition-all duration-700 ${
      isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
    }`} style={{ transitionDelay: '700ms' }}>
      <div className="flex gap-1 mb-2 px-1 pt-1">
        {['Buy', 'Rent', 'Sell'].map(t => (
          <button key={t} onClick={() => setType(t)}
            className={`px-5 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
              type === t ? 'bg-slate-900 text-white shadow' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
            }`}>{t}</button>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row gap-2 p-1">
        <input type="text" placeholder="🔍  Search by city, area or estate…"
          className="flex-1 px-4 py-3 bg-slate-50 rounded-xl text-sm text-slate-700 placeholder-slate-400 outline-none focus:ring-2 focus:ring-slate-300 transition"/>
        <select className="px-4 py-3 bg-slate-50 rounded-xl text-sm text-slate-600 outline-none focus:ring-2 focus:ring-slate-300 transition cursor-pointer">
          <option>Any price</option><option>Under KSh 5M</option><option>KSh 5M – 15M</option><option>Above KSh 15M</option>
        </select>
        <select className="px-4 py-3 bg-slate-50 rounded-xl text-sm text-slate-600 outline-none focus:ring-2 focus:ring-slate-300 transition cursor-pointer">
          <option>Any beds</option><option>1 bed</option><option>2 beds</option><option>3+ beds</option>
        </select>
        <Link to="/listings"
          className="bg-slate-900 hover:bg-slate-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all duration-200 transform hover:scale-105 hover:shadow-lg whitespace-nowrap text-center">
          Search →
        </Link>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// LISTING CARD — uses real MongoDB data
// ─────────────────────────────────────────────────────────────
const ListingCard = ({ listing, inView, delay }) => {
  const [saved,     setSaved]     = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError,  setImgError]  = useState(false);

  const priceLabel = listing.priceLabel || `KSh ${(listing.price / 1000000).toFixed(1)}M`;

  return (
    <div className={`bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 transform group flex-shrink-0 w-72 sm:w-80 hover:-translate-y-2 ${
      inView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'
    }`} style={{ transitionDelay: `${delay}ms` }}>

      {/* Image */}
      <div className="relative overflow-hidden h-48 bg-slate-100">
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-7 h-7 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin"/>
          </div>
        )}
        {imgError || !listing.image ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100">
            <span className="text-4xl mb-2">🏠</span>
            <span className="text-xs text-slate-400">No image</span>
          </div>
        ) : (
          <img
            src={listing.image}
            alt={listing.title}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
        )}

        {/* Tag badge */}
        <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${listing.tagColor || 'bg-slate-800 text-white'}`}>
          {listing.tag}
        </span>

        {/* Unavailable overlay */}
        {!listing.available && (
          <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center">
            <span className="bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-full">Not Available</span>
          </div>
        )}

        {/* Save button */}
        <button onClick={() => setSaved(!saved)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all duration-200 shadow ${
            saved ? 'bg-rose-500 text-white scale-110' : 'bg-white/90 text-slate-400 hover:text-rose-500'
          }`}>{saved ? '❤️' : '🤍'}</button>

        {/* Price overlay */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/50 to-transparent h-16"/>
        <div className="absolute bottom-3 left-3 text-white font-bold text-lg drop-shadow">{priceLabel}</div>
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="font-semibold text-slate-800 text-base mb-1 truncate">{listing.title}</h3>
        <p className="text-slate-400 text-xs mb-3">📍 {listing.location}</p>
        <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
          <span>🛏 {listing.beds} beds</span>
          <span>🚿 {listing.baths} baths</span>
          <span>📐 {listing.sqft} sqft</span>
        </div>
        <div className="flex gap-2">
          <Link to="/listings"
            className="flex-1 text-center bg-slate-900 hover:bg-slate-700 text-white text-xs font-semibold py-2 rounded-lg transition-all duration-200">
            View Details
          </Link>
          <button className="px-3 py-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 text-xs transition-all duration-200">
            🗓 Tour
          </button>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// LISTINGS CAROUSEL — fetches from MongoDB
// ─────────────────────────────────────────────────────────────
const ListingsCarousel = () => {
  const scrollRef            = useRef(null);
  const [canLeft,  setCanLeft]  = useState(false);
  const [canRight, setCanRight] = useState(true);
  const [headerRef, headerIn]   = useScrollReveal();
  const [rowRef,    rowIn]      = useScrollReveal({ threshold: 0.05 });

  const [listings, setListings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  useEffect(() => {
    fetch(`${API}/api/listings`)
      .then(res => { if (!res.ok) throw new Error('Failed to load'); return res.json(); })
      .then(data => { setListings(data.slice(0, 8)); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 10);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div ref={headerRef} className="flex items-end justify-between mb-8">
          <div className={`transition-all duration-700 ease-out ${headerIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Fresh on the market</p>
            <h2 className="text-3xl font-bold text-slate-900">Latest Listings</h2>
          </div>
          <div className={`flex items-center gap-2 transition-all duration-700 ease-out ${headerIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: '150ms' }}>
            <button onClick={() => scroll(-1)} disabled={!canLeft}
              className={`w-10 h-10 rounded-full border flex items-center justify-center text-sm transition-all duration-200 ${
                canLeft ? 'border-slate-300 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900' : 'border-slate-200 text-slate-300 cursor-not-allowed'
              }`}>←</button>
            <button onClick={() => scroll(1)} disabled={!canRight}
              className={`w-10 h-10 rounded-full border flex items-center justify-center text-sm transition-all duration-200 ${
                canRight ? 'border-slate-300 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900' : 'border-slate-200 text-slate-300 cursor-not-allowed'
              }`}>→</button>
            <Link to="/listings" className="ml-2 text-sm font-semibold text-slate-600 hover:text-slate-900 underline underline-offset-4 transition-colors duration-200">
              View all
            </Link>
          </div>
        </div>

        {/* Loading skeletons */}
        {loading && (
          <div className="flex gap-5 overflow-hidden pb-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex-shrink-0 w-72 sm:w-80 bg-white rounded-2xl overflow-hidden shadow-md animate-pulse">
                <div className="h-48 bg-slate-200"/>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-slate-200 rounded w-3/4"/>
                  <div className="h-3 bg-slate-100 rounded w-1/2"/>
                  <div className="h-8 bg-slate-200 rounded-lg"/>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="text-4xl mb-3">⚠️</div>
            <p className="text-slate-500 text-sm mb-4">Could not load listings. Make sure your backend is running.</p>
            <Link to="/listings" className="bg-slate-900 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-slate-700 transition-all">
              Browse all listings →
            </Link>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && listings.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="text-5xl mb-4">🏚</div>
            <p className="font-semibold text-slate-700 mb-1">No listings yet</p>
            <p className="text-slate-400 text-sm mb-5">Add properties via the admin panel to see them here.</p>
            <Link to="/admin" className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-700 transition-all">
              Go to Admin Panel →
            </Link>
          </div>
        )}

        {/* Scrollable row */}
        {!loading && !error && listings.length > 0 && (
          <div
            ref={(el) => { rowRef.current = el; scrollRef.current = el; }}
            className="flex gap-5 overflow-x-auto pb-4 scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onScroll={onScroll}
          >
            {listings.map((listing, i) => (
              <ListingCard
                key={listing._id}
                listing={listing}
                inView={rowIn}
                delay={i * 100}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────
// HOMEPAGE
// ─────────────────────────────────────────────────────────────
const HomePage = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const [statsRef,      statsIn]      = useScrollReveal();
  const [featHeaderRef, featHeaderIn] = useScrollReveal();
  const [featGridRef,   featGridIn]   = useScrollReveal({ threshold: 0.05 });
  const [mapRef,        mapIn]        = useScrollReveal();
  const [aiCardRef,     aiCardIn]     = useScrollReveal();
  const [aiTextRef,     aiTextIn]     = useScrollReveal();
  const [ctaRef,        ctaIn]        = useScrollReveal();
  const [footerRef,     footerIn]     = useScrollReveal();

  return (
    <Base>
      <style>{`
        @keyframes slideInLeft  { from{opacity:0;transform:translateX(-40px)} to{opacity:1;transform:translateX(0)} }
        @keyframes slideInRight { from{opacity:0;transform:translateX(40px)}  to{opacity:1;transform:translateX(0)} }
        @keyframes fadeUp       { from{opacity:0;transform:translateY(30px)}  to{opacity:1;transform:translateY(0)} }
        @keyframes countUp      { from{opacity:0;transform:translateY(16px)}  to{opacity:1;transform:translateY(0)} }
        .anim-slide-left  { animation: slideInLeft  0.7s ease-out both; }
        .anim-slide-right { animation: slideInRight 0.7s ease-out both; }
        .anim-fade-up     { animation: fadeUp       0.7s ease-out both; }
        .anim-count-up    { animation: countUp      0.8s ease-out both; }
      `}</style>

      <div className="min-h-screen bg-white">

        {/* ── HERO ─────────────────────────────────────────── */}
        <section className="relative bg-slate-900 text-white overflow-hidden min-h-screen flex items-center">
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1600&q=80')" }}/>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/40"/>

          <div className={`absolute top-20 right-20 w-64 h-64 border border-white/5 rounded-full transition-all duration-1000 ${isLoaded?'opacity-100 scale-100':'opacity-0 scale-75'}`} style={{ transitionDelay:'600ms' }}/>
          <div className={`absolute top-32 right-32 w-40 h-40 border border-white/5 rounded-full transition-all duration-1000 ${isLoaded?'opacity-100 scale-100':'opacity-0 scale-75'}`} style={{ transitionDelay:'800ms' }}/>

          <div className="container mx-auto px-4 relative z-10 py-32">
            <div className="max-w-2xl">
              <div className={`inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm text-slate-200 mb-6 transition-all duration-700 ${isLoaded?'translate-y-0 opacity-100':'translate-y-6 opacity-0'}`}>
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"/>
                Kenya's #1 property platform
              </div>

              <h1 className="font-bold leading-tight mb-6">
                {[
                  { text:'Find Your',   cls:'text-white',    delay:'200ms', anim:'anim-slide-left'  },
                  { text:'Perfect',     cls:'text-slate-300', delay:'350ms', anim:'anim-slide-left'  },
                  { text:'Home.',     cls:'text-white',    delay:'500ms', anim:'anim-slide-right' },
                ].map(({ text, cls, delay, anim }) => (
                  <span key={text} className={`block text-5xl lg:text-7xl ${cls} ${isLoaded ? anim : 'opacity-0'}`}
                    style={{ animationDelay: delay }}>
                    {text === 'Kwangu.'
                      ? <>{text.slice(0,-1)}<span className="text-emerald-400">.</span></>
                      : text}
                  </span>
                ))}
              </h1>

              <p className={`text-lg text-slate-300 mb-10 leading-relaxed max-w-lg transition-all duration-700 ${isLoaded?'translate-y-0 opacity-100':'translate-y-8 opacity-0'}`}
                style={{ transitionDelay:'650ms' }}>
                Browse thousands of verified homes across Kenya. Buy, rent or sell — with AI-powered insights and virtual tours.
              </p>

              <SearchBar isLoaded={isLoaded}/>

              <div className={`flex flex-wrap gap-3 mt-6 transition-all duration-700 ${isLoaded?'translate-y-0 opacity-100':'translate-y-6 opacity-0'}`}
                style={{ transitionDelay:'950ms' }}>
                {['Nairobi','Mombasa','Kisumu','Nakuru','Eldoret'].map((city, i) => (
                  <Link key={city} to={`/listings?search=${city}`}
                    className={`px-4 py-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-xs text-slate-200 transition-all duration-200 hover:scale-105 ${isLoaded?'anim-fade-up':'opacity-0'}`}
                    style={{ animationDelay:`${1000 + i * 80}ms` }}>
                    📍 {city}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── STATS ────────────────────────────────────────── */}
        <section ref={statsRef} className="bg-white border-b border-slate-100">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-slate-100">
              {STATS.map((stat, i) => (
                <div key={stat.label}
                  className={`py-10 px-6 text-center transition-all duration-700 ease-out ${statsIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay:`${i*120}ms` }}>
                  <div className={`text-3xl lg:text-4xl font-bold text-slate-900 mb-1 ${statsIn?'anim-count-up':'opacity-0'}`}
                    style={{ animationDelay:`${i*120}ms` }}>{stat.value}</div>
                  <div className="text-sm text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── LISTINGS CAROUSEL (live from MongoDB) ────────── */}
        <ListingsCarousel />

        {/* ── FEATURES ─────────────────────────────────────── */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div ref={featHeaderRef} className="text-center mb-14">
              <p className={`text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2 transition-all duration-700 ${featHeaderIn?'opacity-100 translate-y-0':'opacity-0 translate-y-4'}`}>
                Everything you need
              </p>
              <h2 className={`text-4xl font-bold text-slate-900 transition-all duration-700 ${featHeaderIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}
                style={{ transitionDelay:'100ms' }}>
                Why hunt with Kwangu?
              </h2>
            </div>
            <div ref={featGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((f, i) => (
                <div key={f.title}
                  className={`group p-7 rounded-2xl border border-slate-100 hover:border-slate-300 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer ${
                    featGridIn?'opacity-100 translate-y-0 scale-100':'opacity-0 translate-y-12 scale-95'
                  }`}
                  style={{ transitionDelay:`${i*90}ms` }}>
                  <div className={`w-14 h-14 ${f.color} rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                    {f.icon}
                  </div>
                  <h3 className="font-bold text-slate-800 text-lg mb-2">{f.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MAP TEASER ───────────────────────────────────── */}
        <section className="py-16 bg-slate-50">
          <div className="container mx-auto px-4">
            <div ref={mapRef}
              className={`bg-slate-900 rounded-3xl overflow-hidden flex flex-col lg:flex-row items-center transition-all duration-700 ease-out ${
                mapIn?'opacity-100 translate-y-0 scale-100':'opacity-0 translate-y-16 scale-95'
              }`}>
              <div className={`lg:w-1/2 p-10 lg:p-14 transition-all duration-700 ease-out ${mapIn?'opacity-100 translate-x-0':'opacity-0 -translate-x-10'}`}
                style={{ transitionDelay:'200ms' }}>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Explore by map</p>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
                  See every listing<br/>on the map
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  Visualise properties near schools, hospitals, transport links and amenities. Pan, zoom and discover your perfect neighbourhood.
                </p>
                <Link to="/listings"
                  className="inline-flex items-center gap-2 bg-white text-slate-900 font-semibold px-7 py-3 rounded-xl hover:bg-slate-100 transition-all duration-200 transform hover:scale-105 hover:shadow-xl group">
                  🗺️ Browse All Listings
                  <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                </Link>
              </div>
              <div className={`lg:w-1/2 h-64 lg:h-80 w-full relative overflow-hidden transition-all duration-700 ease-out ${mapIn?'opacity-100 translate-x-0':'opacity-0 translate-x-10'}`}
                style={{ transitionDelay:'350ms' }}>
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80" alt="Map view"
                  className="w-full h-full object-cover opacity-60"/>
                {[
                  { top:'30%', left:'40%', price:'KSh 8M'  },
                  { top:'55%', left:'60%', price:'KSh 12M' },
                  { top:'25%', left:'70%', price:'KSh 5M'  },
                ].map((pin, i) => (
                  <div key={i}
                    className={`absolute bg-white rounded-full px-3 py-1 text-xs font-bold text-slate-900 shadow-lg transition-all duration-500 ${mapIn?'opacity-100 scale-100 animate-bounce':'opacity-0 scale-75'}`}
                    style={{ top:pin.top, left:pin.left, transitionDelay:`${500+i*150}ms`, animationDelay:`${i*0.3}s`, animationDuration:'2s' }}>
                    {pin.price}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── AI ESTIMATOR ─────────────────────────────────── */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div ref={aiCardRef} className="lg:w-1/2">
                <div className={`bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-8 border border-slate-200 shadow-inner max-w-md mx-auto transition-all duration-700 ease-out ${
                  aiCardIn?'opacity-100 translate-x-0 scale-100':'opacity-0 -translate-x-16 scale-95'
                }`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center text-xl transition-all duration-500 ${aiCardIn?'rotate-0 scale-100':'rotate-12 scale-75'}`}
                      style={{ transitionDelay:'300ms' }}>🤖</div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm">AI Price Estimator</p>
                      <p className="text-xs text-slate-500">Powered by Kwangu AI</p>
                    </div>
                  </div>
                  <div className="space-y-3 mb-6">
                    {[
                      { label:'Location', value:'Karen, Nairobi' },
                      { label:'Bedrooms', value:'4 beds'          },
                      { label:'Size',     value:'2,400 sqft'      },
                    ].map((row, i) => (
                      <div key={row.label}
                        className={`flex justify-between items-center bg-white rounded-xl px-4 py-3 border border-slate-100 transition-all duration-500 ${aiCardIn?'opacity-100 translate-x-0':'opacity-0 translate-x-6'}`}
                        style={{ transitionDelay:`${200+i*100}ms` }}>
                        <span className="text-xs text-slate-500">{row.label}</span>
                        <span className="text-sm font-semibold text-slate-800">{row.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className={`bg-slate-900 text-white rounded-2xl p-5 text-center transition-all duration-700 ${aiCardIn?'opacity-100 translate-y-0 scale-100':'opacity-0 translate-y-6 scale-95'}`}
                    style={{ transitionDelay:'550ms' }}>
                    <p className="text-xs text-slate-400 mb-1">Estimated Value</p>
                    <p className="text-3xl font-bold mb-1">KSh 11.8M</p>
                    <p className="text-xs text-emerald-400">↑ 4.2% above market average</p>
                  </div>
                </div>
              </div>
              <div ref={aiTextRef} className={`lg:w-1/2 transition-all duration-700 ease-out ${aiTextIn?'opacity-100 translate-x-0':'opacity-0 translate-x-16'}`}>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">AI-powered insights</p>
                <h2 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
                  Know what a<br/>home is <span className="italic text-slate-500">really</span> worth
                </h2>
                <p className="text-slate-500 leading-relaxed mb-8">
                  Our AI analyses thousands of recent sales, neighbourhood trends and property data to give you an accurate, unbiased price estimate — before you make an offer.
                </p>
                <Link to="/listings"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-700 text-white font-semibold px-7 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-xl">
                  Browse Properties →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA BANNER ───────────────────────────────────── */}
        <section ref={ctaRef} className="py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage:'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize:'40px 40px'
          }}/>
          <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className={`text-4xl lg:text-5xl font-bold mb-5 leading-tight transition-all duration-700 ${ctaIn?'opacity-100 translate-y-0':'opacity-0 translate-y-10'}`}>
              Ready to find your<br/>
              <span className="text-slate-300">Home</span><span className="text-emerald-400">?</span>
            </h2>
            <p className={`text-slate-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed transition-all duration-700 ${ctaIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}
              style={{ transitionDelay:'150ms' }}>
              Join over 4,800 Kenyans who found their perfect home with Kwangu. Start your search today — it's free.
            </p>
            <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 ${ctaIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}
              style={{ transitionDelay:'300ms' }}>
              <Link to="/listings"
                className="bg-white text-slate-900 hover:bg-slate-100 font-bold px-9 py-4 rounded-xl text-base transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
                Browse Listings →
              </Link>
              <Link to="/admin"
                className="border-2 border-white/30 text-white hover:bg-white/10 font-semibold px-9 py-4 rounded-xl text-base transition-all duration-300 transform hover:scale-105">
                List Your Property
              </Link>
            </div>
          </div>
        </section>

        {/* ── FOOTER ───────────────────────────────────────── */}
        <footer ref={footerRef} className="bg-slate-950 text-slate-400 py-12">
          <div className="container mx-auto px-4">
            <div className={`flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-700 ${footerIn?'opacity-100 translate-y-0':'opacity-0 translate-y-6'}`}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-slate-400 to-slate-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">K</span>
                </div>
                <span className="font-bold text-white text-lg">Kwangu</span>
                <span className="text-xs text-slate-600 ml-1">© 2026</span>
              </div>
              <div className="flex flex-wrap gap-6 text-sm">
                {[
                  { label:'Listings',      to:'/listings' },
                  { label:'Admin Panel',   to:'/admin'    },
                  { label:'Virtual Tours', to:'/listings' },
                  { label:'Calculator',    to:'/'         },
                ].map((l, i) => (
                  <Link key={l.label} to={l.to}
                    className={`hover:text-white transition-all duration-300 ${footerIn?'opacity-100 translate-y-0':'opacity-0 translate-y-4'}`}
                    style={{ transitionDelay:`${i*60}ms` }}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </footer>

      </div>
    </Base>
  );
};

export default HomePage;