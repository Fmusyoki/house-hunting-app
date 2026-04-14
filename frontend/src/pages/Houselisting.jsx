import React, { useState, useEffect, useRef } from "react";
import Base from "../components/Base";
import { Link } from 'react-router-dom';

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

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
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, ...options },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
};

const TYPES = ["All", "Villa", "Apartment", "House", "Studio"];
const SORT_OPS = [
  "Newest",
  "Price: Low to High",
  "Price: High to Low",
  "Top Rated",
];

// ─────────────────────────────────────────────────────────────
// PRELOADER
// ─────────────────────────────────────────────────────────────
const Preloader = ({ done }) => (
  <div
    className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-slate-900 transition-all duration-700 ${
      done ? "opacity-0 pointer-events-none" : "opacity-100"
    }`}
  >
    <style>{`
      @keyframes houseBuild { 0%{transform:scaleY(0);transform-origin:bottom} 60%{transform:scaleY(1.05);transform-origin:bottom} 100%{transform:scaleY(1);transform-origin:bottom} }
      @keyframes roofSlide  { 0%{transform:translateY(-30px);opacity:0} 100%{transform:translateY(0);opacity:1} }
      @keyframes doorOpen   { 0%{transform:scaleX(0);transform-origin:left} 100%{transform:scaleX(1);transform-origin:left} }
      @keyframes preloaderPulse { 0%,100%{opacity:0.4;transform:scale(0.95)} 50%{opacity:1;transform:scale(1)} }
      .house-body{animation:houseBuild 0.8s ease-out 0.2s both}
      .house-roof{animation:roofSlide 0.5s ease-out 0.7s both}
      .house-door{animation:doorOpen 0.4s ease-out 1s both}
      .pre-dot{animation:preloaderPulse 1.2s ease-in-out infinite}
    `}</style>
    <svg width="100" height="90" viewBox="0 0 100 90" className="mb-6">
      <polygon
        points="50,5 95,42 5,42"
        fill="none"
        stroke="#63dc9b"
        strokeWidth="2.5"
        className="house-roof"
      />
      <rect
        x="15"
        y="42"
        width="70"
        height="43"
        rx="2"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="2"
        className="house-body"
      />
      <rect
        x="40"
        y="62"
        width="20"
        height="23"
        rx="2"
        fill="none"
        stroke="#63dc9b"
        strokeWidth="2"
        className="house-door"
      />
      <rect
        x="21"
        y="50"
        width="16"
        height="14"
        rx="2"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="1.5"
        className="house-body"
      />
      <rect
        x="63"
        y="50"
        width="16"
        height="14"
        rx="2"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="1.5"
        className="house-body"
      />
    </svg>
    <p className="text-white font-bold text-xl tracking-wide mb-1">Kwangu</p>
    <p className="text-slate-400 text-sm mb-6">Finding your perfect home…</p>
    <div className="flex gap-2">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="pre-dot w-2 h-2 rounded-full bg-emerald-400"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// CONTACT MODAL
// ─────────────────────────────────────────────────────────────
const ContactModal = ({ listing, onClose }) => {
  const [sent, setSent] = useState(false);
  const [msg, setMsg] = useState("");
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-600 flex items-center justify-center text-2xl">
                👤
              </div>
              <div>
                <p className="text-white font-bold">{listing.caretaker}</p>
                <p className="text-slate-300 text-xs">Property Caretaker</p>
                <p className="text-emerald-400 text-xs mt-0.5">
                  {listing.phone}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-700 text-slate-300 hover:bg-slate-600 flex items-center justify-center transition-all hover:rotate-90 text-lg"
            >
              ×
            </button>
          </div>
        </div>
        {sent ? (
          <div className="p-8 text-center">
            <div className="text-5xl mb-4">✅</div>
            <p className="font-bold text-slate-800 text-lg mb-1">
              Message Sent!
            </p>
            <p className="text-slate-500 text-sm">
              {listing.caretaker} will get back to you shortly.
            </p>
            <button
              onClick={onClose}
              className="mt-6 bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-700 transition-all duration-200"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="p-6">
            <p className="font-semibold text-slate-700 mb-1">
              About: <span className="text-slate-900">{listing.title}</span>
            </p>
            <p className="text-slate-500 text-sm mb-4">📍 {listing.location}</p>
            <textarea
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              rows={4}
              placeholder="Hi, I'm interested in this property. Can we schedule a viewing?"
              className="w-full px-4 py-3 bg-slate-50 rounded-xl text-sm text-slate-700 placeholder-slate-400 outline-none focus:ring-2 focus:ring-slate-300 resize-none border border-slate-200 transition"
            />
            <div className="flex gap-3 mt-4">
              <a
                href={`tel:${listing.phone}`}
                className="flex-1 flex items-center justify-center gap-2 border border-slate-200 text-slate-700 hover:bg-slate-50 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
              >
                📞 Call
              </a>
              <button
                onClick={() => {
                  if (msg.trim()) setSent(true);
                }}
                className="flex-1 bg-slate-900 hover:bg-slate-700 text-white py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 transform hover:scale-105"
              >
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
  const [step, setStep] = useState(1);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const times = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
  ];
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-5 flex items-center justify-between">
          <div>
            <p className="text-white font-bold text-lg">Book a House Tour</p>
            <p className="text-emerald-100 text-sm">
              {listing.title} · {listing.location}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 text-white hover:bg-white/30 flex items-center justify-center transition-all hover:rotate-90 text-lg"
          >
            ×
          </button>
        </div>
        <div className="flex items-center px-6 pt-4 gap-2">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${step >= s ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400"}`}
              >
                {step > s ? "✓" : s}
              </div>
              {s < 3 && (
                <div
                  className={`flex-1 h-0.5 transition-all duration-500 ${step > s ? "bg-emerald-400" : "bg-slate-200"}`}
                />
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="flex justify-between px-6 mt-1 text-xs text-slate-400 mb-4">
          <span>Pick Date</span>
          <span className="pl-2">Pick Time</span>
          <span>Your Info</span>
        </div>
        <div className="px-6 pb-6">
          {step === 1 && (
            <div>
              <p className="font-semibold text-slate-700 mb-3 text-sm">
                Select a date
              </p>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl text-sm text-slate-700 outline-none focus:ring-2 focus:ring-emerald-300 border border-slate-200 transition"
              />
              <button
                disabled={!date}
                onClick={() => setStep(2)}
                className="mt-4 w-full bg-emerald-500 disabled:bg-slate-200 disabled:text-slate-400 hover:bg-emerald-600 text-white py-3 rounded-xl text-sm font-semibold transition-all duration-200 transform hover:scale-[1.02]"
              >
                Next: Choose Time →
              </button>
            </div>
          )}
          {step === 2 && (
            <div>
              <p className="font-semibold text-slate-700 mb-3 text-sm">
                Select a time slot
              </p>
              <div className="grid grid-cols-3 gap-2">
                {times.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTime(t)}
                    className={`py-2.5 rounded-xl text-xs font-semibold border transition-all duration-200 ${time === t ? "bg-emerald-500 text-white border-emerald-500" : "bg-slate-50 text-slate-600 border-slate-200 hover:border-emerald-300 hover:text-emerald-600"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 border border-slate-200 text-slate-600 py-3 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all"
                >
                  ← Back
                </button>
                <button
                  disabled={!time}
                  onClick={() => setStep(3)}
                  className="flex-1 bg-emerald-500 disabled:bg-slate-200 disabled:text-slate-400 hover:bg-emerald-600 text-white py-3 rounded-xl text-sm font-semibold transition-all duration-200"
                >
                  Next →
                </button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <p className="font-semibold text-slate-700 mb-3 text-sm">
                Your contact details
              </p>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 rounded-xl text-sm text-slate-700 placeholder-slate-400 outline-none focus:ring-2 focus:ring-emerald-300 border border-slate-200 transition"
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 rounded-xl text-sm text-slate-700 placeholder-slate-400 outline-none focus:ring-2 focus:ring-emerald-300 border border-slate-200 transition"
                />
              </div>
              <div className="mt-4 bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                <p className="text-xs font-semibold text-emerald-700 mb-2">
                  Tour summary
                </p>
                <div className="space-y-1 text-xs text-slate-600">
                  <p>🏠 {listing.title}</p>
                  <p>
                    📅 {date} at {time}
                  </p>
                  <p>👤 {listing.caretaker}</p>
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 border border-slate-200 text-slate-600 py-3 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all"
                >
                  ← Back
                </button>
                <button
                  disabled={!name || !phone}
                  onClick={onClose}
                  className="flex-1 bg-emerald-500 disabled:bg-slate-200 disabled:text-slate-400 hover:bg-emerald-600 text-white py-3 rounded-xl text-sm font-semibold transition-all duration-200 transform hover:scale-[1.02]"
                >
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
// LISTING CARD
// ─────────────────────────────────────────────────────────────
const ListingCard = ({
  listing,
  onContact,
  onTour,
  onCart,
  inCart,
  inView,
}) => {
  const [saved, setSaved] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const priceLabel = `KSh ${(listing.price / 1000000).toFixed(1)}M`;

  return (
    <div
      className={`bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 transform group ${
        inView
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-10 scale-95"
      } hover:-translate-y-2`}
    >
      <div className="relative overflow-hidden h-52 bg-slate-100">
        {!imgLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin" />
          </div>
        )}
        <img
          src={listing.image}
          alt={listing.title}
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
        />
        <span
          className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${listing.tagColor}`}
        >
          {listing.tag}
        </span>
        {!listing.available && (
          <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center">
            <span className="bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-full">
              Not Available
            </span>
          </div>
        )}
        <button
          onClick={() => setSaved(!saved)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all duration-200 shadow-md ${saved ? "bg-rose-500 text-white scale-110" : "bg-white/90 text-slate-400 hover:text-rose-500 hover:scale-110"}`}
        >
          {saved ? "❤️" : "🤍"}
        </button>
        <div className="absolute bottom-3 left-3 text-white font-bold text-base drop-shadow-lg">
          {priceLabel}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-bold text-slate-800 text-base leading-tight">
            {listing.title}
          </h3>
          <div className="flex items-center gap-1 text-xs text-amber-500 flex-shrink-0 ml-2">
            ★ {listing.rating}{" "}
            <span className="text-slate-400">({listing.reviews})</span>
          </div>
        </div>
        <p className="text-slate-500 text-xs mb-3">📍 {listing.location}</p>
        <div className="flex items-center gap-3 text-xs text-slate-500 pb-3 border-b border-slate-100">
          <span className="flex items-center gap-1">
            <span>🛏</span>
            {listing.beds}
          </span>
          <span className="flex items-center gap-1">
            <span>🚿</span>
            {listing.baths}
          </span>
          <span className="flex items-center gap-1">
            <span>📐</span>
            {listing.sqft} sqft
          </span>
          <span className="ml-auto px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full">
            {listing.type}
          </span>
        </div>
          <div className="pt-3 space-y-2">
            {/* View Details — full width link to detail page */}
            <Link
              to={`/property/${listing._id}`}
              className="flex items-center justify-center gap-2 w-full bg-slate-900 hover:bg-slate-700 text-white py-2.5 rounded-xl text-xs font-bold transition-all duration-200 transform hover:scale-[1.02]"
            >
              🏠 View Details
            </Link>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onContact(listing)}
                className="flex items-center justify-center gap-1.5 border border-slate-200 hover:border-slate-400 text-slate-600 hover:text-slate-900 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover:bg-slate-50"
              >
                💬 Contact
              </button>
              <button
                onClick={() => onTour(listing)}
                disabled={!listing.available}
                className="flex items-center justify-center gap-1.5 border border-emerald-200 hover:border-emerald-500 text-emerald-600 hover:text-emerald-700 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover:bg-emerald-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                🗓 Book Tour
              </button>
              <button
                onClick={() => onCart(listing)}
                disabled={!listing.available}
                className={`col-span-2 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed ${
                  inCart
                    ? "bg-emerald-500 text-white hover:bg-emerald-600"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {inCart ? "✓ Added to Shortlist" : "+ Add to Shortlist"}
              </button>
            </div>
          </div>
          <button
            onClick={() => onCart(listing)}
            disabled={!listing.available}
            className={`col-span-2 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed ${inCart ? "bg-emerald-500 text-white hover:bg-emerald-600" : "bg-slate-900 text-white hover:bg-slate-700"}`}
          >
            {inCart ? "✓ Added to Shortlist" : "+ Add to Shortlist"}
          </button>
        </div>
      </div>
  );
};

// ─────────────────────────────────────────────────────────────
// CART DRAWER
// ─────────────────────────────────────────────────────────────
const CartDrawer = ({ items, onRemove, onClose }) => (
  <div className="fixed inset-0 z-[100] flex justify-end">
    <div
      className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    />
    <div className="relative bg-white w-full max-w-sm h-full shadow-2xl flex flex-col">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div>
          <p className="font-bold text-slate-800 text-lg">My Shortlist</p>
          <p className="text-slate-500 text-xs">
            {items.length} propert{items.length === 1 ? "y" : "ies"} saved
          </p>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-all hover:rotate-90 text-lg"
        >
          ×
        </button>
      </div>
      {items.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <div className="text-5xl mb-4">🏡</div>
          <p className="font-semibold text-slate-700 mb-1">No properties yet</p>
          <p className="text-slate-400 text-sm">
            Add homes to your shortlist to compare them later.
          </p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.map((item) => (
            <div
              key={item._id || item.id}
              className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 text-sm truncate">
                  {item.title}
                </p>
                <p className="text-slate-500 text-xs truncate">
                  {item.location}
                </p>
                <p className="text-slate-900 font-bold text-sm mt-1">
                  KSh {(item.price / 1000000).toFixed(1)}M
                </p>
              </div>
              <button
                onClick={() => onRemove(item._id || item.id)}
                className="w-7 h-7 rounded-full bg-slate-200 hover:bg-rose-100 hover:text-rose-500 text-slate-400 flex items-center justify-center text-sm transition-all duration-200 flex-shrink-0"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
      {items.length > 0 && (
        <div className="p-4 border-t border-slate-100">
          <button className="w-full bg-slate-900 hover:bg-slate-700 text-white py-3 rounded-xl text-sm font-bold transition-all duration-200 transform hover:scale-[1.02]">
            Compare {items.length} Propert{items.length === 1 ? "y" : "ies"} →
          </button>
        </div>
      )}
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// SKELETON CARD
// ─────────────────────────────────────────────────────────────
const SkeletonCard = () => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-md animate-pulse">
    <div className="h-52 bg-slate-200" />
    <div className="p-4 space-y-3">
      <div className="h-4 bg-slate-200 rounded w-3/4" />
      <div className="h-3 bg-slate-100 rounded w-1/2" />
      <div className="flex gap-2">
        <div className="h-3 bg-slate-100 rounded w-16" />
        <div className="h-3 bg-slate-100 rounded w-16" />
        <div className="h-3 bg-slate-100 rounded w-16" />
      </div>
      <div className="grid grid-cols-2 gap-2 pt-2">
        <div className="h-8 bg-slate-100 rounded-xl" />
        <div className="h-8 bg-slate-100 rounded-xl" />
        <div className="h-9 bg-slate-200 rounded-xl col-span-2" />
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// ERROR BANNER
// ─────────────────────────────────────────────────────────────
const ErrorBanner = ({ message, onRetry }) => (
  <div className="flex flex-col items-center justify-center py-24 text-center">
    <div className="text-6xl mb-4">⚠️</div>
    <p className="font-bold text-slate-700 text-xl mb-2">
      Could not load listings
    </p>
    <p className="text-slate-400 text-sm mb-6">{message}</p>
    <button
      onClick={onRetry}
      className="bg-slate-900 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-slate-700 transition-all duration-200"
    >
      Try again
    </button>
  </div>
);

// ─────────────────────────────────────────────────────────────
// LISTINGS PAGE
// ─────────────────────────────────────────────────────────────
const ListingsPage = () => {
  const [preloading, setPreloading] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [listings, setListings] = useState([]);

  const [search, setSearch] = useState("");
  const [typeFilter, setType] = useState("All");
  const [maxPrice, setMaxPrice] = useState(20000000);
  const [minBeds, setMinBeds] = useState(0);
  const [sortBy, setSortBy] = useState("Newest");
  const [availOnly, setAvailOnly] = useState(false);

  const [contact, setContact] = useState(null);
  const [tourModal, setTourModal] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);

  const toggleCart = (listing) => {
    setCart((c) =>
      c.find((i) => (i._id || i.id) === (listing._id || listing.id))
        ? c.filter((i) => (i._id || i.id) !== (listing._id || listing.id))
        : [...c, listing],
    );
  };

  const [headerRef, headerIn] = useScrollReveal({ threshold: 0.05 });
  const [filtersRef, filtersIn] = useScrollReveal({ threshold: 0.05 });
  const [cardsVisible, setCardsVisible] = useState([]);
  const cardRefs = useRef([]);

  // ── Fetch from MongoDB ──────────────────────────────────
  const fetchListings = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API}/api/listings`);
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setListings(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => setPreloading(false), 800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    fetchListings();
  }, []);

  // Card stagger observer
  useEffect(() => {
    if (loading) return;
    const observers = cardRefs.current.map((el, i) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(
              () =>
                setCardsVisible((v) => {
                  const n = [...v];
                  n[i] = true;
                  return n;
                }),
              i * 80,
            );
            obs.unobserve(el);
          }
        },
        { threshold: 0.1 },
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, [loading, listings]);

  // ── Filter & Sort ───────────────────────────────────────
  const filtered = listings
    .filter((l) => {
      const q = search.toLowerCase();
      return (
        (l.title.toLowerCase().includes(q) ||
          l.location.toLowerCase().includes(q)) &&
        (typeFilter === "All" || l.type === typeFilter) &&
        l.price <= maxPrice &&
        l.beds >= minBeds &&
        (!availOnly || l.available)
      );
    })
    .sort((a, b) => {
      if (sortBy === "Price: Low to High") return a.price - b.price;
      if (sortBy === "Price: High to Low") return b.price - a.price;
      if (sortBy === "Top Rated") return b.rating - a.rating;
      return new Date(b.createdAt) - new Date(a.createdAt); // Newest
    });

  return (
    <Base>
      <Preloader done={!preloading} />

      {contact && (
        <ContactModal listing={contact} onClose={() => setContact(null)} />
      )}
      {tourModal && (
        <BookTourModal listing={tourModal} onClose={() => setTourModal(null)} />
      )}
      {cartOpen && (
        <CartDrawer
          items={cart}
          onRemove={(id) =>
            setCart((c) => c.filter((i) => (i._id || i.id) !== id))
          }
          onClose={() => setCartOpen(false)}
        />
      )}

      <style>{`
        @keyframes slideInLeft { from{opacity:0;transform:translateX(-30px)} to{opacity:1;transform:translateX(0)} }
        @keyframes fadeUp      { from{opacity:0;transform:translateY(20px)}  to{opacity:1;transform:translateY(0)} }
        .anim-slide-left{animation:slideInLeft 0.6s ease-out both}
        .anim-fade-up   {animation:fadeUp 0.6s ease-out both}
        input[type=range]::-webkit-slider-thumb{appearance:none;width:18px;height:18px;border-radius:50%;background:#1e293b;cursor:pointer}
        input[type=range]::-webkit-slider-runnable-track{background:#e2e8f0;border-radius:4px;height:4px}
      `}</style>

      <div className="min-h-screen bg-slate-50">
        {/* HEADER */}
        <section
          ref={headerRef}
          className="bg-slate-900 text-white py-14 relative overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <p
                  className={`text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2 ${headerIn ? "anim-slide-left" : "opacity-0"}`}
                  style={{ animationDelay: "100ms" }}
                >
                  Browse Properties
                </p>
                <h1
                  className={`text-4xl lg:text-5xl font-bold leading-tight mb-2 ${headerIn ? "anim-slide-left" : "opacity-0"}`}
                  style={{ animationDelay: "200ms" }}
                >
                  Find Your <span className="text-emerald-400">Kwangu</span>
                </h1>
                <p
                  className={`text-slate-400 text-sm ${headerIn ? "anim-fade-up" : "opacity-0"}`}
                  style={{ animationDelay: "350ms" }}
                >
                  {filtered.length} properties available across Kenya
                </p>
              </div>
              <button
                onClick={() => setCartOpen(true)}
                className={`relative flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 ${headerIn ? "anim-fade-up" : "opacity-0"}`}
                style={{ animationDelay: "400ms" }}
              >
                🏡 My Shortlist
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-emerald-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* FILTERS */}
        <div
          ref={filtersRef}
          className={`bg-white border-b border-slate-200 sticky top-16 z-40 shadow-sm transition-all duration-600 ${filtersIn ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
        >
          <div className="container mx-auto px-4 py-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                  🔍
                </span>
                <input
                  type="text"
                  placeholder="Search area or name…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 outline-none focus:ring-2 focus:ring-slate-300 transition"
                />
              </div>
              <div className="flex gap-1.5 flex-wrap">
                {TYPES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${typeFilter === t ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <select
                value={minBeds}
                onChange={(e) => setMinBeds(+e.target.value)}
                className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 outline-none focus:ring-2 focus:ring-slate-300 cursor-pointer"
              >
                <option value={0}>Any beds</option>
                <option value={1}>1+ bed</option>
                <option value={2}>2+ beds</option>
                <option value={3}>3+ beds</option>
                <option value={4}>4+ beds</option>
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 outline-none focus:ring-2 focus:ring-slate-300 cursor-pointer"
              >
                {SORT_OPS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <label className="flex items-center gap-2 cursor-pointer">
                <div
                  onClick={() => setAvailOnly((v) => !v)}
                  className={`w-10 h-5 rounded-full relative transition-all duration-300 ${availOnly ? "bg-emerald-500" : "bg-slate-200"}`}
                >
                  <div
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${availOnly ? "left-5" : "left-0.5"}`}
                  />
                </div>
                <span className="text-xs text-slate-600 font-medium whitespace-nowrap">
                  Available only
                </span>
              </label>
            </div>
            <div className="flex items-center gap-4 mt-2.5">
              <span className="text-xs text-slate-500 whitespace-nowrap">
                Max price:
              </span>
              <input
                type="range"
                min={1000000}
                max={20000000}
                step={500000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(+e.target.value)}
                className="flex-1 accent-slate-900 h-1"
              />
              <span className="text-xs font-semibold text-slate-700 whitespace-nowrap min-w-[80px]">
                KSh {(maxPrice / 1000000).toFixed(1)}M
              </span>
            </div>
          </div>
        </div>

        {/* GRID */}
        <div className="container mx-auto px-4 py-10">
          {!loading && !error && (
            <p className="text-sm text-slate-500 mb-6">
              Showing{" "}
              <span className="font-semibold text-slate-800">
                {filtered.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-800">
                {listings.length}
              </span>{" "}
              properties
              {search && (
                <span>
                  {" "}
                  for "<span className="text-emerald-600">{search}</span>"
                </span>
              )}
            </p>
          )}

          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 9 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {error && <ErrorBanner message={error} onRetry={fetchListings} />}

          {!loading && !error && filtered.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((listing, i) => (
                <div
                  key={listing._id || listing.id}
                  ref={(el) => (cardRefs.current[i] = el)}
                >
                  <ListingCard
                    listing={listing}
                    inView={!!cardsVisible[i]}
                    inCart={
                      !!cart.find(
                        (c) => (c._id || c.id) === (listing._id || listing.id),
                      )
                    }
                    onContact={setContact}
                    onTour={setTourModal}
                    onCart={toggleCart}
                  />
                </div>
              ))}
            </div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="text-6xl mb-4">🏚</div>
              <p className="font-bold text-slate-700 text-xl mb-2">
                No properties found
              </p>
              <p className="text-slate-400 text-sm mb-6">
                Try adjusting your filters or search term.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setType("All");
                  setMinBeds(0);
                  setMaxPrice(20000000);
                  setAvailOnly(false);
                }}
                className="bg-slate-900 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-slate-700 transition-all duration-200"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </Base>
  );
};

export default ListingsPage;
