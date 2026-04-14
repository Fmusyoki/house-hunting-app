import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Base from '../components/Base';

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

const TEAM = [
  { name: 'Amara Osei',      role: 'CEO & Co-founder',        bio: 'Former real estate lawyer with 12 years in Kenyan property law. Built Kwangu to bring transparency to house hunting.',      initials: 'AO', color: 'bg-emerald-100 text-emerald-800' },
  { name: 'David Ndung\'u',  role: 'CTO & Co-founder',        bio: 'Ex-Safaricom engineer. Obsessed with making complex tech invisible. Architected Kwangu\'s entire search engine.',         initials: 'DN', color: 'bg-slate-200 text-slate-800'    },
  { name: 'Grace Achieng',   role: 'Head of Operations',      bio: 'Built our nationwide network of verified agents and caretakers from scratch. Knows every neighbourhood in Nairobi.',     initials: 'GA', color: 'bg-amber-100 text-amber-800'   },
  { name: 'James Kamau',     role: 'Head of Product',         bio: 'Designed every screen you see. Spent 8 years at Andela before joining Kwangu to make property search delightful.',        initials: 'JK', color: 'bg-blue-100 text-blue-800'     },
  { name: 'Fatuma Hassan',   role: 'Head of Sales',           bio: 'Grew up in Mombasa, has closed over 500 property deals. Leads our agent partnerships across the Coast and Rift Valley.',  initials: 'FH', color: 'bg-rose-100 text-rose-800'     },
  { name: 'Peter Waweru',    role: 'Lead Engineer',           bio: 'Full-stack wizard who built the AI price estimator and virtual tour engine. Coffee-powered, deadline-driven.',             initials: 'PW', color: 'bg-violet-100 text-violet-800' },
];

const MILESTONES = [
  { year: '2021', title: 'Kwangu founded',            desc: 'Started in a small office in Westlands with 3 people and a very long list of problems to solve.' },
  { year: '2022', title: '1,000 listings reached',    desc: 'Launched in Nairobi with 1,000 verified properties and our first 100 happy buyers.' },
  { year: '2023', title: 'Expanded to coast & rift',  desc: 'Opened offices in Mombasa and Kisumu. Launched virtual tours and AI price estimator.' },
  { year: '2024', title: '10,000+ listings milestone',desc: 'Surpassed 10,000 active listings. Raised Series A to accelerate growth across all 47 counties.' },
  { year: '2025', title: 'Mobile app launched',       desc: 'Kwangu app hit 50,000 downloads in its first month. Ranked #1 property app in Kenya on Play Store.' },
  { year: '2026', title: 'Where we are today',        desc: '12,400+ listings, 4,800+ happy buyers, 380+ verified agents. Still growing, still improving.' },
];

const VALUES = [
  { icon: '🔍', title: 'Radical Transparency',  desc: 'Every listing is verified. No ghost houses, no bait-and-switch prices. What you see is what you get.' },
  { icon: '🤝', title: 'People First',           desc: 'Behind every property is a family making the biggest financial decision of their lives. We take that seriously.' },
  { icon: '🌍', title: 'Built for Kenya',        desc: 'We understand Kenyan neighbourhoods, pricing, law and culture. Kwangu is not a copy-paste from elsewhere.' },
  { icon: '⚡', title: 'Move Fast, Build Well',  desc: 'We ship constantly, but we never cut corners on the things that matter — data accuracy, security, and trust.' },
];

const STATS = [
  { value: '12,400+', label: 'Active listings',   sub: 'Across all 47 counties' },
  { value: '4,800+',  label: 'Happy buyers',       sub: 'And counting every day'  },
  { value: '380+',    label: 'Verified agents',    sub: 'Vetted and trusted'      },
  { value: '96%',     label: 'Satisfaction rate',  sub: 'From buyer surveys'      },
];

const AboutPage = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setIsLoaded(true), 80); }, []);

  const [heroRef,       heroIn]       = useScrollReveal({ threshold: 0.05 });
  const [missionRef,    missionIn]    = useScrollReveal();
  const [statsRef,      statsIn]      = useScrollReveal();
  const [valuesRef,     valuesIn]     = useScrollReveal({ threshold: 0.05 });
  const [timelineRef,   timelineIn]   = useScrollReveal({ threshold: 0.05 });
  const [teamRef,       teamIn]       = useScrollReveal({ threshold: 0.05 });
  const [ctaRef,        ctaIn]        = useScrollReveal();

  return (
    <Base>
      <style>{`
        @keyframes fadeUp    { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideLeft { from{opacity:0;transform:translateX(-28px)} to{opacity:1;transform:translateX(0)} }
        @keyframes slideRight{ from{opacity:0;transform:translateX(28px)} to{opacity:1;transform:translateX(0)} }
        @keyframes scaleIn   { from{opacity:0;transform:scale(0.9)} to{opacity:1;transform:scale(1)} }
        .anim-fade-up    { animation: fadeUp     0.7s ease-out both; }
        .anim-slide-left { animation: slideLeft  0.7s ease-out both; }
        .anim-slide-right{ animation: slideRight 0.7s ease-out both; }
        .anim-scale-in   { animation: scaleIn    0.7s ease-out both; }
      `}</style>

      <div className="min-h-screen bg-white">

        {/* ── HERO ─────────────────────────────────────────── */}
        <section className="bg-slate-900 text-white relative overflow-hidden py-28">
          <div className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{ backgroundImage:"url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=80')" }}/>
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage:'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize:'32px 32px' }}/>
          {/* Big decorative K */}
          <div className={`absolute right-0 top-0 bottom-0 flex items-center pr-16 transition-all duration-1000 ${isLoaded?'opacity-100 translate-x-0':'opacity-0 translate-x-20'}`}
            style={{ transitionDelay:'400ms' }}>
            <span className="text-[20rem] font-black text-white/[0.03] leading-none select-none">K</span>
          </div>

          <div ref={heroRef} className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
              <p className={`text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-3 ${heroIn?'anim-slide-left':'opacity-0'}`} style={{ animationDelay:'100ms' }}>
                Our story
              </p>
              <h1 className={`text-5xl lg:text-7xl font-bold leading-tight mb-6 ${heroIn?'anim-slide-left':'opacity-0'}`} style={{ animationDelay:'200ms' }}>
                We exist to make<br/><span className="text-emerald-400">home finding</span><br/>human again.
              </h1>
              <p className={`text-slate-400 text-lg leading-relaxed max-w-xl ${heroIn?'anim-fade-up':'opacity-0'}`} style={{ animationDelay:'400ms' }}>
                Kwangu was born out of frustration with opaque listings, unreliable agents, and a process that felt designed to confuse rather than help. We're changing that — one verified property at a time.
              </p>
              <div className={`flex gap-4 mt-10 ${heroIn?'anim-fade-up':'opacity-0'}`} style={{ animationDelay:'550ms' }}>
                <Link to="/listings" className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-7 py-3.5 rounded-xl text-sm transition-all duration-200 transform hover:scale-105">
                  Browse listings →
                </Link>
                <Link to="/contact" className="border border-white/30 text-white hover:bg-white/10 font-semibold px-7 py-3.5 rounded-xl text-sm transition-all duration-200">
                  Get in touch
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── MISSION ──────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div ref={missionRef} className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Image side */}
              <div className={`relative transition-all duration-700 ${missionIn?'opacity-100 translate-x-0':'opacity-0 -translate-x-10'}`}>
                <div className="rounded-3xl overflow-hidden h-96">
                  <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80" alt="Our team"
                    className="w-full h-full object-cover"/>
                </div>
                {/* Floating stat card */}
                <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white rounded-2xl p-5 shadow-2xl">
                  <p className="text-3xl font-black text-emerald-400">2021</p>
                  <p className="text-sm text-slate-400 mt-1">Founded in Nairobi</p>
                </div>
              </div>

              {/* Text side */}
              <div className={`transition-all duration-700 ${missionIn?'opacity-100 translate-x-0':'opacity-0 translate-x-10'}`} style={{ transitionDelay:'150ms' }}>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Our mission</p>
                <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
                  Every Kenyan deserves to find home with confidence.
                </h2>
                <p className="text-slate-500 leading-relaxed mb-5">
                  The property market in Kenya is full of friction — ghost listings, inflated prices, inaccessible information and a lack of accountability. Kwangu was built to remove all of it.
                </p>
                <p className="text-slate-500 leading-relaxed mb-8">
                  We verify every listing, vet every agent, and build tools that empower buyers and renters to make informed decisions. Our AI price estimator, virtual tours, and real-time data put the power back in your hands.
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {['AO','DN','GA','JK'].map((init,i) => (
                      <div key={init} className={`w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold ${['bg-emerald-200 text-emerald-800','bg-slate-200 text-slate-800','bg-amber-200 text-amber-800','bg-blue-200 text-blue-800'][i]}`}>
                        {init}
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-slate-500">A team of <span className="font-semibold text-slate-800">20+ people</span> passionate about property.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── STATS ────────────────────────────────────────── */}
        <section ref={statsRef} className="py-16 bg-slate-900 text-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-700">
              {STATS.map((s, i) => (
                <div key={s.label}
                  className={`bg-slate-900 py-12 px-8 text-center transition-all duration-700 ${statsIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay:`${i*100}ms` }}>
                  <p className="text-4xl lg:text-5xl font-black text-white mb-1">{s.value}</p>
                  <p className="text-emerald-400 font-semibold text-sm mb-1">{s.label}</p>
                  <p className="text-slate-500 text-xs">{s.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── VALUES ───────────────────────────────────────── */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div ref={valuesRef} className={`text-center mb-14 transition-all duration-700 ${valuesIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">What drives us</p>
              <h2 className="text-4xl font-bold text-slate-900">Our values</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUES.map((v, i) => (
                <div key={v.title}
                  className={`bg-white rounded-2xl p-7 border border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${valuesIn?'opacity-100 translate-y-0':'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay:`${i*90}ms` }}>
                  <div className="text-4xl mb-5">{v.icon}</div>
                  <h3 className="font-bold text-slate-900 text-lg mb-3">{v.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TIMELINE ─────────────────────────────────────── */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div ref={timelineRef} className={`text-center mb-14 transition-all duration-700 ${timelineIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">How we got here</p>
              <h2 className="text-4xl font-bold text-slate-900">Our journey</h2>
            </div>
            <div className="relative max-w-3xl mx-auto">
              {/* Vertical line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-200"/>
              <div className="space-y-8">
                {MILESTONES.map((m, i) => (
                  <div key={m.year}
                    className={`relative flex gap-8 transition-all duration-700 ${timelineIn?'opacity-100 translate-x-0':'opacity-0 -translate-x-8'}`}
                    style={{ transitionDelay:`${i*100}ms` }}>
                    {/* Dot */}
                    <div className="flex-shrink-0 w-16 flex flex-col items-center">
                      <div className={`w-5 h-5 rounded-full border-2 border-slate-900 mt-1 flex-shrink-0 z-10 ${i===MILESTONES.length-1?'bg-emerald-500 border-emerald-500':'bg-white'}`}/>
                    </div>
                    {/* Content */}
                    <div className="bg-slate-50 rounded-2xl px-6 py-5 flex-1 border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-300 -mt-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`text-xs font-black px-2.5 py-1 rounded-full ${i===MILESTONES.length-1?'bg-emerald-500 text-white':'bg-slate-900 text-white'}`}>{m.year}</span>
                        <h3 className="font-bold text-slate-900 text-sm">{m.title}</h3>
                      </div>
                      <p className="text-slate-500 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── TEAM ─────────────────────────────────────────── */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div ref={teamRef} className={`text-center mb-14 transition-all duration-700 ${teamIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">The people behind Kwangu</p>
              <h2 className="text-4xl font-bold text-slate-900">Meet our team</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {TEAM.map((member, i) => (
                <div key={member.name}
                  className={`bg-white rounded-2xl p-7 border border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 ${teamIn?'opacity-100 translate-y-0':'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay:`${i*80}ms` }}>
                  <div className={`w-14 h-14 rounded-2xl ${member.color} flex items-center justify-center text-lg font-black mb-5`}>
                    {member.initials}
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg leading-tight">{member.name}</h3>
                  <p className="text-xs font-semibold text-emerald-600 mb-3 mt-0.5">{member.role}</p>
                  <p className="text-slate-500 text-sm leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────── */}
        <section ref={ctaRef} className="py-24 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage:'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize:'40px 40px' }}/>
          <div className={`container mx-auto px-4 text-center relative z-10 transition-all duration-700 ${ctaIn?'opacity-100 translate-y-0':'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl font-bold mb-4">Come build with us</h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto text-sm leading-relaxed">
              We're always looking for talented people who care deeply about making housing accessible in Kenya.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-8 py-3.5 rounded-xl text-sm transition-all duration-200 transform hover:scale-105">
                Get in touch →
              </Link>
              <Link to="/listings" className="border border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-3.5 rounded-xl text-sm transition-all duration-200">
                Browse listings
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Base>
  );
};

export default AboutPage;