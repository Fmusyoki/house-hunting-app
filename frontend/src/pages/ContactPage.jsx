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

const OFFICES = [
  {
    city: 'Nairobi HQ',
    address: 'Westlands Business Park, Waiyaki Way',
    phone: '+254 700 123 456',
    email: 'nairobi@kwangu.co.ke',
    hours: 'Mon–Fri, 8am–6pm',
    icon: '🏙️',
  },
  {
    city: 'Mombasa',
    address: 'Nyali Centre, Links Road, Mombasa',
    phone: '+254 711 234 567',
    email: 'mombasa@kwangu.co.ke',
    hours: 'Mon–Fri, 8am–5pm',
    icon: '🌊',
  },
  {
    city: 'Kisumu',
    address: 'Mega Plaza, Oginga Odinga Street',
    phone: '+254 722 345 678',
    email: 'kisumu@kwangu.co.ke',
    hours: 'Mon–Fri, 8am–5pm',
    icon: '🌿',
  },
];

const FAQS = [
  { q: 'How do I list my property on Kwangu?', a: 'Visit the admin panel or contact our team. We verify all listings before they go live to ensure quality for buyers.' },
  { q: 'Is Kwangu free to use for buyers?', a: 'Yes, browsing and contacting property managers is completely free. We charge a small commission only on successful transactions.' },
  { q: 'How quickly will I hear back after enquiring?', a: 'Our team responds within 24 hours. Property caretakers typically respond within 2–4 hours during business hours.' },
  { q: 'Can I schedule a virtual tour?', a: 'Yes, many of our listings support virtual 360° tours. Look for the virtual tour badge on property cards.' },
];

const ContactPage = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: 'General Enquiry', message: '' });
  const [sending,  setSending]  = useState(false);
  const [sent,     setSent]     = useState(false);
  const [openFaq,  setOpenFaq]  = useState(null);

  const [heroRef,    heroIn]    = useScrollReveal({ threshold: 0.05 });
  const [formRef,    formIn]    = useScrollReveal();
  const [officesRef, officesIn] = useScrollReveal();
  const [faqRef,     faqIn]     = useScrollReveal();
  const [ctaRef,     ctaIn]     = useScrollReveal();

  useEffect(() => { setTimeout(() => setIsLoaded(true), 80); }, []);

  const set = (k, v) => setFormData(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1800);
  };

  return (
    <Base>
      <style>{`
        @keyframes fadeUp    { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideLeft { from{opacity:0;transform:translateX(-28px)} to{opacity:1;transform:translateX(0)} }
        @keyframes slideRight{ from{opacity:0;transform:translateX(28px)} to{opacity:1;transform:translateX(0)} }
        .anim-fade-up    { animation: fadeUp    0.7s ease-out both; }
        .anim-slide-left { animation: slideLeft 0.7s ease-out both; }
        .anim-slide-right{ animation: slideRight 0.7s ease-out both; }
      `}</style>

      <div className="min-h-screen bg-white">

        {/* ── HERO ─────────────────────────────────────────── */}
        <section className="bg-slate-900 text-white relative overflow-hidden py-24">
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}/>
          {/* Decorative arcs */}
          <div className={`absolute -right-24 -top-24 w-96 h-96 border border-emerald-500/10 rounded-full transition-all duration-1000 ${isLoaded?'opacity-100 scale-100':'opacity-0 scale-75'}`}/>
          <div className={`absolute -right-12 -top-12 w-64 h-64 border border-emerald-500/10 rounded-full transition-all duration-1000 ${isLoaded?'opacity-100 scale-100':'opacity-0 scale-75'}`} style={{ transitionDelay:'200ms' }}/>

          <div ref={heroRef} className="container mx-auto px-4 relative z-10">
            <div className="max-w-2xl">
              <p className={`text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-3 ${heroIn?'anim-slide-left':'opacity-0'}`} style={{ animationDelay:'100ms' }}>
                Get in touch
              </p>
              <h1 className={`text-5xl lg:text-6xl font-bold leading-tight mb-5 ${heroIn?'anim-slide-left':'opacity-0'}`} style={{ animationDelay:'200ms' }}>
                We'd love to<br/><span className="text-emerald-400">hear from you.</span>
              </h1>
              <p className={`text-slate-400 text-lg leading-relaxed max-w-lg ${heroIn?'anim-fade-up':'opacity-0'}`} style={{ animationDelay:'350ms' }}>
                Whether you're buying, selling, or just browsing — our team is here to help you find your perfect kwangu.
              </p>
              {/* Quick contact pills */}
              <div className={`flex flex-wrap gap-3 mt-8 ${heroIn?'anim-fade-up':'opacity-0'}`} style={{ animationDelay:'500ms' }}>
                {[
                  { icon:'📞', label:'+254 700 123 456', href:'tel:+254700123456' },
                  { icon:'✉️', label:'hello@kwangu.co.ke', href:'mailto:hello@kwangu.co.ke' },
                  { icon:'📍', label:'Westlands, Nairobi', href:'#offices' },
                ].map(item => (
                  <a key={item.label} href={item.href}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 hover:text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105">
                    <span>{item.icon}</span> {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FORM + SIDEBAR ───────────────────────────────── */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-5 gap-12 items-start">

              {/* Contact form — 3 cols */}
              <div ref={formRef} className={`lg:col-span-3 transition-all duration-700 ${formIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}>
                <h2 className="text-2xl font-bold text-slate-900 mb-1">Send us a message</h2>
                <p className="text-slate-500 text-sm mb-8">We'll get back to you within 24 hours.</p>

                {sent ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-12 text-center">
                    <div className="text-6xl mb-5">✅</div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Message received!</h3>
                    <p className="text-slate-500 text-sm mb-6">Thanks {formData.name.split(' ')[0]}, we'll be in touch shortly.</p>
                    <button onClick={() => { setSent(false); setFormData({ name:'', email:'', phone:'', subject:'General Enquiry', message:'' }); }}
                      className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-700 transition-all">
                      Send another →
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Full name *</label>
                        <input type="text" value={formData.name} onChange={e=>set('name',e.target.value)} required placeholder="Jane Mwangi"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-300 transition"/>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Email address *</label>
                        <input type="email" value={formData.email} onChange={e=>set('email',e.target.value)} required placeholder="jane@email.com"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-300 transition"/>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Phone number</label>
                        <input type="tel" value={formData.phone} onChange={e=>set('phone',e.target.value)} placeholder="+254 700 000 000"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-300 transition"/>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Subject</label>
                        <select value={formData.subject} onChange={e=>set('subject',e.target.value)}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 outline-none focus:ring-2 focus:ring-slate-300 transition cursor-pointer">
                          {['General Enquiry','Buy a Property','Sell / List Property','Partnership','Technical Support','Other'].map(o=><option key={o}>{o}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Message *</label>
                      <textarea value={formData.message} onChange={e=>set('message',e.target.value)} required rows={6}
                        placeholder="Tell us how we can help you…"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-300 transition resize-none"/>
                    </div>
                    <button type="submit" disabled={sending}
                      className="w-full bg-slate-900 hover:bg-slate-700 disabled:bg-slate-400 text-white font-bold py-4 rounded-xl text-sm transition-all duration-200 transform hover:scale-[1.01] flex items-center justify-center gap-2">
                      {sending ? (
                        <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"/> Sending…</>
                      ) : 'Send Message →'}
                    </button>
                  </form>
                )}
              </div>

              {/* Sidebar — 2 cols */}
              <div className={`lg:col-span-2 space-y-6 transition-all duration-700 ${formIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`} style={{ transitionDelay:'150ms' }}>

                {/* Response time card */}
                <div className="bg-slate-900 rounded-2xl p-6 text-white">
                  <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wide mb-4">We respond fast</p>
                  {[
                    { channel:'Email', time:'Within 24 hrs', icon:'✉️' },
                    { channel:'Phone', time:'Immediate',     icon:'📞' },
                    { channel:'WhatsApp', time:'Within 2 hrs', icon:'💬' },
                  ].map((r,i) => (
                    <div key={r.channel} className={`flex items-center justify-between py-3 ${i<2?'border-b border-slate-700':''}`}>
                      <div className="flex items-center gap-3">
                        <span>{r.icon}</span>
                        <span className="text-sm font-medium text-slate-300">{r.channel}</span>
                      </div>
                      <span className="text-xs bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full font-semibold">{r.time}</span>
                    </div>
                  ))}
                </div>

                {/* Direct contacts */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-4">Direct contacts</p>
                  <div className="space-y-4">
                    {[
                      { name:'Sales Team',    email:'sales@kwangu.co.ke',   icon:'🏠' },
                      { name:'Support',       email:'support@kwangu.co.ke', icon:'🛠️' },
                      { name:'Partnerships',  email:'biz@kwangu.co.ke',     icon:'🤝' },
                    ].map(c => (
                      <div key={c.name} className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-base flex-shrink-0">{c.icon}</div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800">{c.name}</p>
                          <a href={`mailto:${c.email}`} className="text-xs text-slate-500 hover:text-slate-900 transition-colors">{c.email}</a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Social links */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-4">Follow us</p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name:'Twitter / X', handle:'@kwangukenya', icon:'𝕏' },
                      { name:'Instagram',   handle:'@kwangu.ke',   icon:'◎' },
                      { name:'LinkedIn',    handle:'Kwangu Kenya', icon:'in' },
                      { name:'Facebook',    handle:'Kwangu Kenya', icon:'f'  },
                    ].map(s => (
                      <div key={s.name} className="flex items-center gap-2.5 bg-slate-50 rounded-xl px-3 py-2.5 cursor-pointer hover:bg-slate-100 transition-colors group">
                        <span className="text-sm font-bold text-slate-600 group-hover:text-slate-900 w-5 text-center">{s.icon}</span>
                        <div>
                          <p className="text-xs font-semibold text-slate-700">{s.name}</p>
                          <p className="text-xs text-slate-400">{s.handle}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── OFFICES ──────────────────────────────────────── */}
        <section id="offices" className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div ref={officesRef} className={`text-center mb-12 transition-all duration-700 ${officesIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Find us</p>
              <h2 className="text-3xl font-bold text-slate-900">Our offices</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {OFFICES.map((office, i) => (
                <div key={office.city}
                  className={`bg-white rounded-2xl p-7 border border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 ${officesIn?'opacity-100 translate-y-0':'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay:`${i*100}ms` }}>
                  <div className="text-4xl mb-5">{office.icon}</div>
                  <h3 className="font-bold text-slate-900 text-lg mb-1">{office.city}</h3>
                  <p className="text-slate-500 text-sm mb-4 leading-relaxed">{office.address}</p>
                  <div className="space-y-2.5 text-sm">
                    <a href={`tel:${office.phone.replace(/\s/g,'')}`} className="flex items-center gap-2.5 text-slate-600 hover:text-slate-900 transition-colors">
                      <span className="text-base">📞</span> {office.phone}
                    </a>
                    <a href={`mailto:${office.email}`} className="flex items-center gap-2.5 text-slate-600 hover:text-slate-900 transition-colors">
                      <span className="text-base">✉️</span> {office.email}
                    </a>
                    <div className="flex items-center gap-2.5 text-slate-500">
                      <span className="text-base">🕐</span> {office.hours}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────── */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <div ref={faqRef} className={`text-center mb-12 transition-all duration-700 ${faqIn?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Common questions</p>
              <h2 className="text-3xl font-bold text-slate-900">Frequently asked</h2>
            </div>
            <div className="space-y-3">
              {FAQS.map((faq, i) => (
                <div key={i}
                  className={`border border-slate-200 rounded-2xl overflow-hidden transition-all duration-700 ${faqIn?'opacity-100 translate-y-0':'opacity-0 translate-y-6'}`}
                  style={{ transitionDelay:`${i*80}ms` }}>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-slate-50 transition-colors">
                    <span className="font-semibold text-slate-800 text-sm pr-4">{faq.q}</span>
                    <span className={`text-slate-400 text-xl flex-shrink-0 transition-transform duration-300 ${openFaq===i?'rotate-45':''}`}>+</span>
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-5 text-slate-500 text-sm leading-relaxed border-t border-slate-100">
                      <div className="pt-4">{faq.a}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────── */}
        <section ref={ctaRef} className="py-20 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage:'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize:'40px 40px' }}/>
          <div className={`container mx-auto px-4 text-center relative z-10 transition-all duration-700 ${ctaIn?'opacity-100 translate-y-0':'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl font-bold mb-4">Ready to find your kwangu<span className="text-emerald-400">?</span></h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto text-sm leading-relaxed">Browse thousands of verified properties across Kenya and take the first step home.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/listings" className="bg-white text-slate-900 hover:bg-slate-100 font-bold px-8 py-3.5 rounded-xl text-sm transition-all duration-200 transform hover:scale-105">
                Browse Listings →
              </Link>
              <Link to="/about" className="border border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-3.5 rounded-xl text-sm transition-all duration-200 transform hover:scale-105">
                Learn About Us
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Base>
  );
};

export default ContactPage;