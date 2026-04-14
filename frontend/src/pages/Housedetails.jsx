import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Base from '../components/Base';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// ─────────────────────────────────────────────────────────────
// SCROLL REVEAL
// ─────────────────────────────────────────────────────────────
const useScrollReveal = (options = {}) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.unobserve(el); } },
      { threshold: 0.1, ...options }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
};

// ─────────────────────────────────────────────────────────────
// CONTACT MODAL
// ─────────────────────────────────────────────────────────────
const ContactModal = ({ listing, onClose }) => {
  const [sent, setSent] = useState(false);
  const [msg,  setMsg]  = useState('');
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-600 flex items-center justify-center text-2xl">👤</div>
              <div>
                <p className="text-white font-bold">{listing.caretaker}</p>
                <p className="text-slate-300 text-xs">Property Caretaker</p>
                <p className="text-emerald-400 text-xs mt-0.5">{listing.phone}</p>
              </div>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-700 text-slate-300 hover:bg-slate-600 flex items-center justify-center transition-all hover:rotate-90 text-lg">×</button>
          </div>
        </div>
        {sent ? (
          <div className="p-8 text-center">
            <div className="text-5xl mb-4">✅</div>
            <p className="font-bold text-slate-800 text-lg mb-1">Message Sent!</p>
            <p className="text-slate-500 text-sm">{listing.caretaker} will get back to you shortly.</p>
            <button onClick={onClose} className="mt-6 bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-700 transition-all">Done</button>
          </div>
        ) : (
          <div className="p-6">
            <p className="font-semibold text-slate-700 mb-1">About: <span className="text-slate-900">{listing.title}</span></p>
            <p className="text-slate-500 text-sm mb-4">📍 {listing.location}</p>
            <textarea value={msg} onChange={e => setMsg(e.target.value)} rows={4}
              placeholder="Hi, I'm interested in this property. Can we schedule a viewing?"
              className="w-full px-4 py-3 bg-slate-50 rounded-xl text-sm text-slate-700 placeholder-slate-400 outline-none focus:ring-2 focus:ring-slate-300 resize-none border border-slate-200 transition"/>
            <div className="flex gap-3 mt-4">
              <a href={`tel:${listing.phone}`}
                className="flex-1 flex items-center justify-center gap-2 border border-slate-200 text-slate-700 hover:bg-slate-50 py-2.5 rounded-xl text-sm font-semibold transition-all">
                📞 Call
              </a>
              <button onClick={() => { if (msg.trim()) setSent(true); }}
                className="flex-1 bg-slate-900 hover:bg-slate-700 text-white py-2.5 rounded-xl text-sm font-semibold transition-all transform hover:scale-105">
                Send Message →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// BOOK TOUR MODAL
// ─────────────────────────────────────────────────────────────
const BookTourModal = ({ listing, onClose }) => {
  const [step,  setStep]  = useState(1);
  const [date,  setDate]  = useState('');
  const [time,  setTime]  = useState('');
  const [name,  setName]  = useState('');
  const [phone, setPhone] = useState('');
  const times = ['9:00 AM','10:00 AM','11:00 AM','2:00 PM','3:00 PM','4:00 PM'];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-5 flex items-center justify-between">
          <div>
            <p className="text-white font-bold text-lg">Book a House Tour</p>
            <p className="text-emerald-100 text-sm">{listing.title} · {listing.location}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/20 text-white hover:bg-white/30 flex items-center justify-center transition-all hover:rotate-90 text-lg">×</button>
        </div>
        <div className="flex items-center px-6 pt-4 gap-2">
          {[1,2,3].map(s => (
            <React.Fragment key={s}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${step>=s?'bg-emerald-500 text-white':'bg-slate-100 text-slate-400'}`}>{step>s?'✓':s}</div>
              {s<3 && <div className={`flex-1 h-0.5 transition-all duration-500 ${step>s?'bg-emerald-400':'bg-slate-200'}`}/>}
            </React.Fragment>
          ))}
        </div>
        <div className="flex justify-between px-6 mt-1 text-xs text-slate-400 mb-4">
          <span>Pick Date</span><span>Pick Time</span><span>Your Info</span>
        </div>
        <div className="px-6 pb-6">
          {step===1 && (
            <div>
              <p className="font-semibold text-slate-700 mb-3 text-sm">Select a date</p>
              <input type="date" value={date} onChange={e=>setDate(e.target.value)} min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-300 border border-slate-200 transition"/>
              <button disabled={!date} onClick={()=>setStep(2)}
                className="mt-4 w-full bg-emerald-500 disabled:bg-slate-200 disabled:text-slate-400 hover:bg-emerald-600 text-white py-3 rounded-xl text-sm font-semibold transition-all">
                Next: Choose Time →
              </button>
            </div>
          )}
          {step===2 && (
            <div>
              <p className="font-semibold text-slate-700 mb-3 text-sm">Select a time slot</p>
              <div className="grid grid-cols-3 gap-2">
                {times.map(t=>(
                  <button key={t} onClick={()=>setTime(t)}
                    className={`py-2.5 rounded-xl text-xs font-semibold border transition-all ${time===t?'bg-emerald-500 text-white border-emerald-500':'bg-slate-50 text-slate-600 border-slate-200 hover:border-emerald-300'}`}>{t}</button>
                ))}
              </div>
              <div className="flex gap-3 mt-4">
                <button onClick={()=>setStep(1)} className="flex-1 border border-slate-200 text-slate-600 py-3 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all">← Back</button>
                <button disabled={!time} onClick={()=>setStep(3)} className="flex-1 bg-emerald-500 disabled:bg-slate-200 disabled:text-slate-400 hover:bg-emerald-600 text-white py-3 rounded-xl text-sm font-semibold transition-all">Next →</button>
              </div>
            </div>
          )}
          {step===3 && (
            <div>
              <p className="font-semibold text-slate-700 mb-3 text-sm">Your contact details</p>
              <div className="space-y-3">
                <input type="text" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 rounded-xl text-sm placeholder-slate-400 outline-none focus:ring-2 focus:ring-emerald-300 border border-slate-200 transition"/>
                <input type="tel" placeholder="Phone number" value={phone} onChange={e=>setPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 rounded-xl text-sm placeholder-slate-400 outline-none focus:ring-2 focus:ring-emerald-300 border border-slate-200 transition"/>
              </div>
              <div className="mt-4 bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                <p className="text-xs font-semibold text-emerald-700 mb-2">Tour summary</p>
                <div className="space-y-1 text-xs text-slate-600">
                  <p>🏠 {listing.title}</p>
                  <p>📅 {date} at {time}</p>
                  <p>👤 {listing.caretaker}</p>
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <button onClick={()=>setStep(2)} className="flex-1 border border-slate-200 text-slate-600 py-3 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all">← Back</button>
                <button disabled={!name||!phone} onClick={onClose}
                  className="flex-1 bg-emerald-500 disabled:bg-slate-200 disabled:text-slate-400 hover:bg-emerald-600 text-white py-3 rounded-xl text-sm font-semibold transition-all transform hover:scale-[1.02]">
                  Confirm Tour ✓
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// STAT PILL
// ─────────────────────────────────────────────────────────────
const StatPill = ({ icon, value, label }) => (
  <div className="flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 text-center">
    <span className="text-2xl mb-2">{icon}</span>
    <p className="text-xl font-bold text-slate-900">{value}</p>
    <p className="text-xs text-slate-500 mt-0.5">{label}</p>
  </div>
);

// ─────────────────────────────────────────────────────────────
// FEATURE BADGE
// ─────────────────────────────────────────────────────────────
const FeatureBadge = ({ icon, label }) => (
  <div className="flex items-center gap-2.5 bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700">
    <span className="text-base">{icon}</span>
    <span className="font-medium">{label}</span>
  </div>
);

// ─────────────────────────────────────────────────────────────
// SIMILAR LISTING CARD
// ─────────────────────────────────────────────────────────────
const SimilarCard = ({ listing }) => {
  const [imgErr, setImgErr] = useState(false);
  return (
    <Link to={`/property/${listing._id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex-shrink-0 w-64">
      <div className="h-40 bg-slate-100 overflow-hidden relative">
        {listing.image && !imgErr
          ? <img src={listing.image} alt={listing.title} onError={()=>setImgErr(true)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
          : <div className="w-full h-full flex items-center justify-center text-4xl">🏠</div>
        }
        <span className={`absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded-full ${listing.tagColor||'bg-slate-800 text-white'}`}>{listing.tag}</span>
      </div>
      <div className="p-4">
        <p className="font-bold text-slate-800 text-sm truncate">{listing.title}</p>
        <p className="text-slate-400 text-xs mb-2">📍 {listing.location}</p>
        <p className="text-slate-900 font-bold">KSh {(listing.price/1000000).toFixed(1)}M</p>
      </div>
    </Link>
  );
};

// ─────────────────────────────────────────────────────────────
// PROPERTY DETAIL PAGE
// ─────────────────────────────────────────────────────────────
const PropertyDetailPage = () => {
  const { id }       = useParams();
  const navigate     = useNavigate();
  const [listing,    setListing]   = useState(null);
  const [similar,    setSimilar]   = useState([]);
  const [loading,    setLoading]   = useState(true);
  const [error,      setError]     = useState(null);
  const [saved,      setSaved]     = useState(false);
  const [imgLoaded,  setImgLoaded] = useState(false);
  const [imgError,   setImgError]  = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showTour,    setShowTour]    = useState(false);
  const [isLoaded,   setIsLoaded]  = useState(false);

  // Scroll reveal refs
  const [heroRef,    heroIn]    = useScrollReveal({ threshold: 0.05 });
  const [statsRef,   statsIn]   = useScrollReveal();
  const [detailRef,  detailIn]  = useScrollReveal();
  const [agentRef,   agentIn]   = useScrollReveal();
  const [similarRef, similarIn] = useScrollReveal({ threshold: 0.05 });

  useEffect(() => {
    setLoading(true);
    setError(null);
    setIsLoaded(false);
    setImgLoaded(false);
    setImgError(false);
    window.scrollTo(0, 0);

    fetch(`${API}/api/listings/${id}`)
      .then(res => { if (!res.ok) throw new Error('Listing not found'); return res.json(); })
      .then(data => {
        setListing(data);
        setLoading(false);
        setTimeout(() => setIsLoaded(true), 80);
        // Fetch similar listings (same type, exclude current)
        return fetch(`${API}/api/listings`);
      })
      .then(res => res.json())
      .then(all => {
        setSimilar(all.filter(l => l._id !== id).slice(0, 6));
      })
      .catch(err => { setError(err.message); setLoading(false); });
  }, [id]);

  // ── Loading state ───────────────────────────────────────
  if (loading) return (
    <Base>
      <div className="min-h-screen bg-slate-50">
        {/* Hero skeleton */}
        <div className="h-[55vh] bg-slate-200 animate-pulse"/>
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <div className="h-8 bg-slate-200 rounded-xl w-3/4 animate-pulse"/>
              <div className="h-4 bg-slate-100 rounded w-1/2 animate-pulse"/>
              <div className="grid grid-cols-4 gap-4 mt-6">
                {[...Array(4)].map((_,i) => <div key={i} className="h-24 bg-slate-200 rounded-2xl animate-pulse"/>)}
              </div>
              <div className="h-48 bg-slate-100 rounded-2xl animate-pulse mt-4"/>
            </div>
            <div className="h-72 bg-slate-200 rounded-2xl animate-pulse"/>
          </div>
        </div>
      </div>
    </Base>
  );

  // ── Error state ─────────────────────────────────────────
  if (error) return (
    <Base>
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-center p-8">
        <div className="text-6xl mb-4">🏚</div>
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Property not found</h1>
        <p className="text-slate-500 mb-6">{error}</p>
        <Link to="/listings" className="bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-slate-700 transition-all">
          ← Back to Listings
        </Link>
      </div>
    </Base>
  );

  if (!listing) return null;

  const priceLabel = `KSh ${(listing.price / 1000000).toFixed(1)}M`;

  const features = [
    { icon: '🛏', label: `${listing.beds} Bedrooms`  },
    { icon: '🚿', label: `${listing.baths} Bathrooms` },
    { icon: '📐', label: `${listing.sqft} sqft`       },
    { icon: '🏠', label: listing.type                  },
    { icon: '📍', label: listing.location              },
    { icon: listing.available ? '✅' : '❌', label: listing.available ? 'Available Now' : 'Not Available' },
    { icon: '⭐', label: `${listing.rating} Rating (${listing.reviews} reviews)` },
    { icon: '👤', label: `Managed by ${listing.caretaker}` },
  ];

  return (
    <Base>
      {/* Modals */}
      {showContact && <ContactModal listing={listing} onClose={() => setShowContact(false)}/>}
      {showTour    && <BookTourModal listing={listing} onClose={() => setShowTour(false)}/>}

      <style>{`
        @keyframes fadeUp   { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
        @keyframes slideLeft{ from{opacity:0;transform:translateX(-24px)} to{opacity:1;transform:translateX(0)} }
        .anim-fade-up   { animation: fadeUp    0.65s ease-out both; }
        .anim-fade-in   { animation: fadeIn    0.65s ease-out both; }
        .anim-slide-left{ animation: slideLeft 0.65s ease-out both; }
      `}</style>

      <div className="min-h-screen bg-white">

        {/* ── HERO IMAGE ──────────────────────────────────── */}
        <div className="relative w-full h-[55vh] lg:h-[65vh] bg-slate-900 overflow-hidden">
          {/* Back button */}
          <button onClick={() => navigate(-1)}
            className={`absolute top-6 left-6 z-20 flex items-center gap-2 bg-white/90 backdrop-blur-sm hover:bg-white text-slate-800 text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg transition-all duration-200 hover:scale-105 ${isLoaded?'anim-fade-in':'opacity-0'}`}
            style={{ animationDelay:'200ms' }}>
            ← Back
          </button>

          {/* Save button */}
          <button onClick={() => setSaved(!saved)}
            className={`absolute top-6 right-6 z-20 flex items-center gap-2 ${saved?'bg-rose-500 text-white':'bg-white/90 backdrop-blur-sm text-slate-700 hover:bg-white'} text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg transition-all duration-200 hover:scale-105 ${isLoaded?'anim-fade-in':'opacity-0'}`}
            style={{ animationDelay:'300ms' }}>
            {saved ? '❤️ Saved' : '🤍 Save'}
          </button>

          {/* Tag */}
          <div className={`absolute top-6 left-1/2 -translate-x-1/2 z-20 ${isLoaded?'anim-fade-in':'opacity-0'}`} style={{ animationDelay:'400ms' }}>
            <span className={`text-sm font-bold px-4 py-1.5 rounded-full shadow-lg ${listing.tagColor||'bg-slate-800 text-white'}`}>{listing.tag}</span>
          </div>

          {/* Image */}
          {!imgError && listing.image ? (
            <>
              {!imgLoaded && <div className="absolute inset-0 bg-slate-800 flex items-center justify-center"><div className="w-10 h-10 border-2 border-slate-600 border-t-slate-300 rounded-full animate-spin"/></div>}
              <img
                src={listing.image}
                alt={listing.title}
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgError(true)}
                className={`w-full h-full object-cover transition-all duration-700 ${imgLoaded?'opacity-100 scale-100':'opacity-0 scale-105'}`}
              />
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-slate-800">
              <div className="text-center">
                <div className="text-8xl mb-4">🏠</div>
                <p className="text-slate-400 text-sm">No image available</p>
              </div>
            </div>
          )}

          {/* Bottom gradient overlay */}
          <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-white via-white/20 to-transparent"/>

          {/* Price floating at bottom */}
          <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-center ${isLoaded?'anim-fade-up':'opacity-0'}`} style={{ animationDelay:'300ms' }}>
            <div className="bg-slate-900/80 backdrop-blur-md text-white px-8 py-3 rounded-2xl shadow-2xl border border-white/10">
              <p className="text-xs text-slate-400 uppercase tracking-widest mb-0.5">Asking Price</p>
              <p className="text-3xl font-bold">{priceLabel}</p>
            </div>
          </div>
        </div>

        {/* ── MAIN CONTENT ────────────────────────────────── */}
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="grid lg:grid-cols-3 gap-10">

            {/* ── LEFT COLUMN ─────────────────────────────── */}
            <div className="lg:col-span-2 space-y-10">

              {/* Title & location */}
              <div ref={heroRef} className={`transition-all duration-700 ${heroIn?'opacity-100 translate-y-0':'opacity-0 translate-y-6'}`}>
                <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                  <div>
                    <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">{listing.title}</h1>
                    <p className="text-slate-500 mt-1 flex items-center gap-1.5">
                      <span>📍</span> {listing.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl">
                    <span className="text-amber-500 text-lg">★</span>
                    <span className="font-bold text-slate-800">{listing.rating}</span>
                    <span className="text-slate-400 text-sm">({listing.reviews})</span>
                  </div>
                </div>

                {/* Availability badge */}
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${listing.available?'bg-emerald-100 text-emerald-700':'bg-slate-100 text-slate-500'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${listing.available?'bg-emerald-500 animate-pulse':'bg-slate-400'}`}/>
                  {listing.available ? 'Available for viewing' : 'Currently unavailable'}
                </span>
              </div>

              {/* Stats grid */}
              <div ref={statsRef}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { icon:'🛏', value: listing.beds,  label:'Bedrooms'  },
                    { icon:'🚿', value: listing.baths, label:'Bathrooms' },
                    { icon:'📐', value: `${listing.sqft}`, label:'Square Feet' },
                    { icon:'🏠', value: listing.type,  label:'Type'      },
                  ].map((s, i) => (
                    <div key={s.label}
                      className={`transition-all duration-700 ${statsIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}
                      style={{ transitionDelay:`${i*80}ms` }}>
                      <StatPill {...s}/>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div ref={detailRef} className={`transition-all duration-700 ${detailIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}>
                <h2 className="text-xl font-bold text-slate-900 mb-4">About this property</h2>
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                  <p className="text-slate-600 leading-relaxed text-sm">
                    This {listing.type.toLowerCase()} is located in {listing.location}, offering {listing.beds} spacious bedroom{listing.beds !== 1 ? 's' : ''} and {listing.baths} well-appointed bathroom{listing.baths !== 1 ? 's' : ''} across {listing.sqft} square feet of thoughtfully designed living space.
                  </p>
                  <p className="text-slate-600 leading-relaxed text-sm mt-3">
                    Listed at {priceLabel}, this property represents an exceptional opportunity in one of Kenya's most sought-after locations. {listing.available ? 'The property is currently available for viewing and purchase.' : 'Please contact the caretaker for availability updates.'}
                  </p>
                </div>
              </div>

              {/* Features */}
              <div className={`transition-all duration-700 ${detailIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`} style={{ transitionDelay:'100ms' }}>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Property details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {features.map((f, i) => (
                    <div key={f.label}
                      className={`transition-all duration-500 ${detailIn?'opacity-100 translate-x-0':'opacity-0 -translate-x-4'}`}
                      style={{ transitionDelay:`${i*50}ms` }}>
                      <FeatureBadge {...f}/>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location section */}
              <div className={`transition-all duration-700 ${detailIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`} style={{ transitionDelay:'200ms' }}>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Location</h2>
                <div className="bg-slate-900 rounded-2xl overflow-hidden h-52 relative">
                  <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=900&q=80" alt="Map"
                    className="w-full h-full object-cover opacity-50"/>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="bg-white rounded-2xl px-5 py-3 shadow-2xl text-center">
                      <p className="font-bold text-slate-900 text-sm">📍 {listing.location}</p>
                      <p className="text-slate-500 text-xs mt-0.5">Kenya</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── RIGHT COLUMN — sticky action card ───────── */}
            <div className="lg:col-span-1">
              <div ref={agentRef}
                className={`sticky top-24 space-y-4 transition-all duration-700 ${agentIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}>

                {/* Price card */}
                <div className="bg-slate-900 rounded-2xl p-6 text-white">
                  <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">Asking Price</p>
                  <p className="text-3xl font-bold mb-1">{priceLabel}</p>
                  <p className="text-slate-400 text-xs">
                    ≈ KSh {Math.round(listing.price / listing.sqft).toLocaleString()} per sqft
                  </p>

                  <div className="border-t border-slate-700 mt-5 pt-5 space-y-3">
                    <button
                      onClick={() => setShowTour(true)}
                      disabled={!listing.available}
                      className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl text-sm transition-all duration-200 transform hover:scale-[1.02]">
                      🗓 Book a Viewing
                    </button>
                    <button
                      onClick={() => setShowContact(true)}
                      className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold py-3.5 rounded-xl text-sm transition-all duration-200">
                      💬 Contact Caretaker
                    </button>
                    <a href={`tel:${listing.phone}`}
                      className="w-full flex items-center justify-center gap-2 border border-white/10 hover:bg-white/10 text-slate-300 font-medium py-3 rounded-xl text-sm transition-all duration-200">
                      📞 {listing.phone}
                    </a>
                  </div>
                </div>

                {/* Agent card */}
                <div className="bg-white border border-slate-200 rounded-2xl p-5">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-4">Your point of contact</p>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-200 flex items-center justify-center text-2xl flex-shrink-0">👤</div>
                    <div>
                      <p className="font-bold text-slate-800">{listing.caretaker}</p>
                      <p className="text-slate-500 text-xs">Property Caretaker</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-slate-600">
                      <span>📞</span>
                      <a href={`tel:${listing.phone}`} className="hover:text-slate-900 transition-colors">{listing.phone}</a>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <span>⭐</span>
                      <span>{listing.rating} rating · {listing.reviews} reviews</span>
                    </div>
                  </div>
                </div>

                {/* Quick stats */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Quick facts</p>
                  <div className="space-y-2.5">
                    {[
                      { label:'Property type', value: listing.type      },
                      { label:'Bedrooms',       value: listing.beds      },
                      { label:'Bathrooms',      value: listing.baths     },
                      { label:'Floor area',     value: `${listing.sqft} sqft` },
                      { label:'Status',         value: listing.available ? 'Available' : 'Unavailable' },
                      { label:'Listed',         value: new Date(listing.createdAt).toLocaleDateString('en-KE', { day:'numeric', month:'short', year:'numeric' }) },
                    ].map(row => (
                      <div key={row.label} className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">{row.label}</span>
                        <span className="font-semibold text-slate-800">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── SIMILAR LISTINGS ──────────────────────────── */}
          {similar.length > 0 && (
            <div ref={similarRef} className="mt-16 pt-10 border-t border-slate-100">
              <div className={`flex items-end justify-between mb-6 transition-all duration-700 ${similarIn?'opacity-100 translate-y-0':'opacity-0 translate-y-6'}`}>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">You might also like</p>
                  <h2 className="text-2xl font-bold text-slate-900">Similar Properties</h2>
                </div>
                <Link to="/listings" className="text-sm font-semibold text-slate-600 hover:text-slate-900 underline underline-offset-4 transition-colors">
                  View all →
                </Link>
              </div>
              <div className="flex gap-5 overflow-x-auto pb-4" style={{ scrollbarWidth:'none' }}>
                {similar.map((s, i) => (
                  <div key={s._id}
                    className={`transition-all duration-700 ${similarIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay:`${i*80}ms` }}>
                    <SimilarCard listing={s}/>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── BOTTOM CTA BAR (mobile sticky) ──────────────── */}
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-slate-200 px-4 py-3 flex gap-3 shadow-2xl">
          <button onClick={() => setShowContact(true)}
            className="flex-1 border border-slate-300 text-slate-700 font-semibold py-3 rounded-xl text-sm transition-all hover:bg-slate-50">
            💬 Contact
          </button>
          <button onClick={() => setShowTour(true)} disabled={!listing.available}
            className="flex-1 bg-slate-900 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl text-sm transition-all hover:bg-slate-700">
            🗓 Book Tour
          </button>
        </div>
        <div className="lg:hidden h-20"/>
      </div>
    </Base>
  );
};

export default PropertyDetailPage;