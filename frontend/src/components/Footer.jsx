import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [email,       setEmail]       = useState('');
  const [subscribed,  setSubscribed]  = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) { setSubscribed(true); setEmail(''); }
  };

  const year = new Date().getFullYear();

  const links = {
    Explore: [
      { label: 'Browse Listings',  to: '/listings' },
      { label: 'Map View',         to: '/listings' },
      { label: 'Virtual Tours',    to: '/listings' },
      { label: 'New Arrivals',     to: '/listings' },
      { label: 'Featured Homes',   to: '/listings' },
    ],
    Company: [
      { label: 'About Us',         to: '/about'   },
      { label: 'Our Team',         to: '/about'   },
      { label: 'Careers',          to: '/contact' },
      { label: 'Press',            to: '/contact' },
      { label: 'Blog',             to: '/'        },
    ],
    Support: [
      { label: 'Contact Us',       to: '/contact' },
      { label: 'Help Centre',      to: '/contact' },
      { label: 'List a Property',  to: '/admin'   },
      { label: 'Report a Listing', to: '/contact' },
      { label: 'Privacy Policy',   to: '/'        },
    ],
    Cities: [
      { label: 'Nairobi',   to: '/listings?search=Nairobi'  },
      { label: 'Mombasa',   to: '/listings?search=Mombasa'  },
      { label: 'Kisumu',    to: '/listings?search=Kisumu'   },
      { label: 'Nakuru',    to: '/listings?search=Nakuru'   },
      { label: 'Eldoret',   to: '/listings?search=Eldoret'  },
    ],
  };

  return (
    <footer className="bg-slate-950 text-slate-400">

      {/* ── TOP BAND ──────────────────────────────────────── */}
      <div className="border-b border-slate-800">
        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">

            {/* Brand */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center gap-2.5 group">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                  <span className="text-white font-black text-lg leading-none">K</span>
                </div>
                <div>
                  <p className="text-white font-black text-xl leading-none">Kwangu</p>
                  <p className="text-slate-500 text-xs mt-0.5">Kenya's property platform</p>
                </div>
              </Link>
            </div>

            {/* Newsletter */}
            <div className="flex-1 max-w-md">
              <p className="text-white text-sm font-semibold mb-1">Stay in the loop</p>
              <p className="text-slate-500 text-xs mb-3">Get new listings, market insights and property tips in your inbox.</p>
              {subscribed ? (
                <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm px-4 py-3 rounded-xl">
                  <span>✅</span> You're subscribed! Welcome to the Kwangu community.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="your@email.com" required
                    className="flex-1 px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"/>
                  <button type="submit"
                    className="bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all duration-200 hover:scale-105 whitespace-nowrap">
                    Subscribe
                  </button>
                </form>
              )}
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3 flex-shrink-0">
              {[
                { label:'𝕏',  href:'#', title:'Twitter' },
                { label:'in', href:'#', title:'LinkedIn' },
                { label:'◎',  href:'#', title:'Instagram' },
                { label:'f',  href:'#', title:'Facebook' },
              ].map(s => (
                <a key={s.title} href={s.href} title={s.title}
                  className="w-9 h-9 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 rounded-xl flex items-center justify-center text-slate-400 hover:text-white text-sm font-bold transition-all duration-200 hover:scale-110">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── LINKS GRID ────────────────────────────────────── */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <p className="text-white text-xs font-bold uppercase tracking-widest mb-4">{section}</p>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item.label}>
                    <Link to={item.to}
                      className="text-slate-500 hover:text-slate-200 text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── TRUST BADGES ──────────────────────────────────── */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {[
              { icon:'🔒', label:'SSL Secured'         },
              { icon:'✅', label:'Verified Listings'    },
              { icon:'🏛️', label:'Kenya Revenue Auth.'  },
              { icon:'⭐', label:'4.9 / 5 Rated'        },
              { icon:'🛡️', label:'Fraud Protected'      },
            ].map(b => (
              <div key={b.label} className="flex items-center gap-2 text-slate-600 text-xs">
                <span>{b.icon}</span>
                <span className="font-medium">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── BOTTOM BAR ────────────────────────────────────── */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
            <p>© {year} Kwangu Kenya Limited. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link to="/" className="hover:text-slate-400 transition-colors">Privacy Policy</Link>
              <Link to="/" className="hover:text-slate-400 transition-colors">Terms of Service</Link>
              <Link to="/" className="hover:text-slate-400 transition-colors">Cookie Policy</Link>
            </div>
            <p className="flex items-center gap-1">
              Made with <span className="text-emerald-500">♥</span> in Nairobi, Kenya 🇰🇪
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;