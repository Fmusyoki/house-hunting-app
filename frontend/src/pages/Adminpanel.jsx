import React, { useState, useEffect, useRef } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// ─────────────────────────────────────────────────────────────
// AUTH HELPERS
// ─────────────────────────────────────────────────────────────
const getToken = () => localStorage.getItem('kwangu_admin_token');
const setToken = (t) => localStorage.setItem('kwangu_admin_token', t);
const clearToken = () => localStorage.removeItem('kwangu_admin_token');

const authHeaders = () => ({
  Authorization: `Bearer ${getToken()}`,
});

// ─────────────────────────────────────────────────────────────
// LOGIN SCREEN
// ─────────────────────────────────────────────────────────────
const LoginScreen = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      setToken(data.token);
      onLogin();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 rounded-2xl mb-4 border border-emerald-500/20">
            <span className="text-3xl">🏡</span>
          </div>
          <h1 className="text-white font-bold text-2xl">Kwangu Admin</h1>
          <p className="text-slate-400 text-sm mt-1">Sign in to manage listings</p>
        </div>

        <form onSubmit={handleLogin} className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm px-4 py-3 rounded-xl mb-4">
              {error}
            </div>
          )}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Username</label>
              <input type="text" value={username} onChange={e=>setUsername(e.target.value)} required
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition text-sm"/>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">Password</label>
              <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition text-sm"/>
            </div>
          </div>
          <button type="submit" disabled={loading}
            className="mt-6 w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-white font-bold py-3 rounded-xl text-sm transition-all duration-200 transform hover:scale-[1.02]">
            {loading ? 'Signing in…' : 'Sign In →'}
          </button>
        </form>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// IMAGE UPLOAD ZONE
// ─────────────────────────────────────────────────────────────
const ImageUploadZone = ({ preview, onFileSelect }) => {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) onFileSelect(file);
  };

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={e => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`relative cursor-pointer rounded-xl border-2 border-dashed transition-all duration-200 overflow-hidden ${
        dragging ? 'border-emerald-500 bg-emerald-50' : 'border-slate-300 hover:border-slate-400 bg-slate-50'
      }`}
      style={{ height: 180 }}
    >
      <input ref={inputRef} type="file" accept="image/*" className="hidden"
        onChange={e => { if (e.target.files[0]) onFileSelect(e.target.files[0]); }}/>
      {preview ? (
        <>
          <img src={preview} alt="preview" className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
            <p className="text-white text-sm font-semibold">Click to replace</p>
          </div>
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <div className="text-3xl">📸</div>
          <p className="text-sm font-semibold text-slate-600">Drop image here or click to upload</p>
          <p className="text-xs text-slate-400">JPG, PNG, WebP accepted</p>
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// LISTING FORM MODAL
// ─────────────────────────────────────────────────────────────
const EMPTY_FORM = {
  title:'', location:'', price:'', beds:'', baths:'', sqft:'',
  type:'Apartment', tag:'New', tagColor:'bg-emerald-500 text-white',
  caretaker:'', phone:'', available:true, rating:'4.5', reviews:'0',
};

const TAG_OPTIONS = [
  { label:'New',      value:'New',      color:'bg-emerald-500 text-white' },
  { label:'Featured', value:'Featured', color:'bg-slate-800 text-white'   },
  { label:'Hot Deal', value:'Hot Deal', color:'bg-rose-500 text-white'    },
];

const ListingFormModal = ({ listing, onClose, onSaved }) => {
  const [form,     setForm]     = useState(listing ? {
    title:     listing.title,
    location:  listing.location,
    price:     listing.price,
    beds:      listing.beds,
    baths:     listing.baths,
    sqft:      listing.sqft,
    type:      listing.type,
    tag:       listing.tag,
    tagColor:  listing.tagColor,
    caretaker: listing.caretaker,
    phone:     listing.phone,
    available: listing.available,
    rating:    listing.rating,
    reviews:   listing.reviews,
  } : EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [preview,   setPreview]   = useState(listing?.image || null);
  const [saving,    setSaving]    = useState(false);
  const [error,     setError]     = useState('');

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleFileSelect = (file) => {
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    setSaving(true);
    setError('');
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k,v]) => fd.append(k, v));
      if (imageFile) fd.append('image', imageFile);

      const url    = listing ? `${API}/api/admin/listings/${listing._id}` : `${API}/api/admin/listings`;
      const method = listing ? 'PUT' : 'POST';
      const res    = await fetch(url, { method, headers: authHeaders(), body: fd });
      const data   = await res.json();
      if (!res.ok) throw new Error(data.message || 'Save failed');
      onSaved();
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const fields = [
    { label:'Title',       key:'title',     type:'text',   placeholder:'Modern Villa' },
    { label:'Location',    key:'location',  type:'text',   placeholder:'Karen, Nairobi' },
    { label:'Price (KSh)', key:'price',     type:'number', placeholder:'12500000' },
    { label:'Beds',        key:'beds',      type:'number', placeholder:'4' },
    { label:'Baths',       key:'baths',     type:'number', placeholder:'3' },
    { label:'Sqft',        key:'sqft',      type:'number', placeholder:'2400' },
    { label:'Caretaker',   key:'caretaker', type:'text',   placeholder:'James Mwangi' },
    { label:'Phone',       key:'phone',     type:'text',   placeholder:'+254 712 345 678' },
    { label:'Rating',      key:'rating',    type:'number', placeholder:'4.5' },
    { label:'Reviews',     key:'reviews',   type:'number', placeholder:'0' },
  ];

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl my-8" onClick={e=>e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h2 className="font-bold text-slate-800 text-lg">{listing ? 'Edit Listing' : 'New Listing'}</h2>
            <p className="text-slate-500 text-xs">{listing ? 'Update property details and image' : 'Add a new property to the platform'}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-all hover:rotate-90 text-lg">×</button>
        </div>

        <div className="p-6">
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-600 text-sm px-4 py-3 rounded-xl mb-4">{error}</div>
          )}

          {/* Image upload */}
          <div className="mb-5">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Property Image</label>
            <ImageUploadZone preview={preview} onFileSelect={handleFileSelect}/>
          </div>

          {/* Fields grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map(f => (
              <div key={f.key}>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} value={form[f.key]}
                  onChange={e => set(f.key, e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 outline-none focus:ring-2 focus:ring-slate-300 transition"/>
              </div>
            ))}

            {/* Type */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Type</label>
              <select value={form.type} onChange={e=>set('type',e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 outline-none focus:ring-2 focus:ring-slate-300 transition cursor-pointer">
                {['Villa','Apartment','House','Studio'].map(t=><option key={t}>{t}</option>)}
              </select>
            </div>

            {/* Tag */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Tag</label>
              <select value={form.tag} onChange={e=>{
                const opt = TAG_OPTIONS.find(o=>o.value===e.target.value);
                set('tag', opt.value);
                set('tagColor', opt.color);
              }}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 outline-none focus:ring-2 focus:ring-slate-300 transition cursor-pointer">
                {TAG_OPTIONS.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>

          {/* Available toggle */}
          <div className="flex items-center gap-3 mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <div onClick={()=>set('available',!form.available)}
              className={`w-11 h-6 rounded-full relative cursor-pointer transition-all duration-300 ${form.available?'bg-emerald-500':'bg-slate-300'}`}>
              <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${form.available?'left-6':'left-1'}`}/>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">{form.available?'Available':'Not Available'}</p>
              <p className="text-xs text-slate-400">Controls whether users can book a tour</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-6 py-4 border-t border-slate-100">
          <button onClick={onClose} className="flex-1 border border-slate-200 text-slate-600 hover:bg-slate-50 py-2.5 rounded-xl text-sm font-semibold transition-all">Cancel</button>
          <button onClick={handleSubmit} disabled={saving}
            className="flex-1 bg-slate-900 hover:bg-slate-700 disabled:opacity-60 text-white py-2.5 rounded-xl text-sm font-bold transition-all duration-200 transform hover:scale-[1.02]">
            {saving ? 'Saving…' : (listing ? 'Save Changes' : 'Create Listing')}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// DELETE CONFIRM MODAL
// ─────────────────────────────────────────────────────────────
const DeleteModal = ({ listing, onClose, onDeleted }) => {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch(`${API}/api/admin/listings/${listing._id}`, {
        method: 'DELETE', headers: authHeaders(),
      });
      if (!res.ok) throw new Error('Delete failed');
      onDeleted();
      onClose();
    } catch (err) {
      alert(err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl p-6" onClick={e=>e.stopPropagation()}>
        <div className="text-center">
          <div className="text-5xl mb-4">🗑️</div>
          <h2 className="font-bold text-slate-800 text-lg mb-1">Delete Listing?</h2>
          <p className="text-slate-500 text-sm mb-1">
            <span className="font-semibold text-slate-700">{listing.title}</span> will be permanently removed.
          </p>
          <p className="text-slate-400 text-xs mb-6">The image will also be deleted from Cloudinary.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 border border-slate-200 text-slate-600 hover:bg-slate-50 py-2.5 rounded-xl text-sm font-semibold transition-all">Cancel</button>
          <button onClick={handleDelete} disabled={deleting}
            className="flex-1 bg-rose-500 hover:bg-rose-600 disabled:opacity-60 text-white py-2.5 rounded-xl text-sm font-bold transition-all duration-200">
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// STAT CARD
// ─────────────────────────────────────────────────────────────
const StatCard = ({ label, value, icon, color }) => (
  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
    <div className="flex items-center justify-between mb-3">
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</p>
      <span className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg ${color}`}>{icon}</span>
    </div>
    <p className="text-2xl font-bold text-slate-800">{value}</p>
  </div>
);

// ─────────────────────────────────────────────────────────────
// ADMIN PANEL
// ─────────────────────────────────────────────────────────────
const AdminPanel = () => {
  const [authed,   setAuthed]   = useState(!!getToken());
  const [listings, setListings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState('');
  const [formTarget, setFormTarget] = useState(null);  // null=closed, false=new, object=edit
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [tab,      setTab]      = useState('listings'); // 'listings' | 'images'

  const fetchListings = async () => {
    setLoading(true);
    try {
      const res  = await fetch(`${API}/api/listings`);
      const data = await res.json();
      setListings(data);
    } catch {
      setListings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (authed) fetchListings(); }, [authed]);

  const handleLogout = () => { clearToken(); setAuthed(false); };

  if (!authed) return <LoginScreen onLogin={() => setAuthed(true)}/>;

  const filtered = listings.filter(l =>
    l.title.toLowerCase().includes(search.toLowerCase()) ||
    l.location.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total:     listings.length,
    available: listings.filter(l=>l.available).length,
    villas:    listings.filter(l=>l.type==='Villa').length,
    avgPrice:  listings.length ? Math.round(listings.reduce((s,l)=>s+l.price,0)/listings.length) : 0,
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Modals */}
      {formTarget !== null && (
        <ListingFormModal
          listing={formTarget === false ? null : formTarget}
          onClose={() => setFormTarget(null)}
          onSaved={fetchListings}
        />
      )}
      {deleteTarget && (
        <DeleteModal listing={deleteTarget} onClose={()=>setDeleteTarget(null)} onDeleted={fetchListings}/>
      )}

      {/* Top Nav */}
      <nav className="bg-slate-900 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl">🏡</span>
            <div>
              <p className="font-bold text-sm leading-none">Kwangu</p>
              <p className="text-slate-400 text-xs">Admin Panel</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={()=>setTab('listings')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${tab==='listings'?'bg-white/10 text-white':'text-slate-400 hover:text-white'}`}>
              Listings
            </button>
            <button onClick={()=>setTab('images')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${tab==='images'?'bg-white/10 text-white':'text-slate-400 hover:text-white'}`}>
              Images
            </button>
            <button onClick={handleLogout}
              className="ml-4 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-lg transition-all">
              Sign out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Listings" value={stats.total}     icon="📋" color="bg-slate-100"/>
          <StatCard label="Available"      value={stats.available} icon="✅" color="bg-emerald-100"/>
          <StatCard label="Villas"         value={stats.villas}    icon="🏛️" color="bg-amber-100"/>
          <StatCard label="Avg Price"      value={`KSh ${(stats.avgPrice/1000000).toFixed(1)}M`} icon="💰" color="bg-blue-100"/>
        </div>

        {/* ── LISTINGS TAB ─────────────────────────────────── */}
        {tab === 'listings' && (
          <>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
              <div className="relative flex-1 max-w-sm">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
                <input type="text" placeholder="Search listings…" value={search} onChange={e=>setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 outline-none focus:ring-2 focus:ring-slate-300 transition"/>
              </div>
              <button onClick={()=>setFormTarget(false)}
                className="flex items-center gap-2 bg-slate-900 hover:bg-slate-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 transform hover:scale-[1.02]">
                + New Listing
              </button>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-24">
                <div className="w-8 h-8 border-2 border-slate-300 border-t-slate-700 rounded-full animate-spin"/>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Property</th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden sm:table-cell">Type</th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden md:table-cell">Price</th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden lg:table-cell">Status</th>
                      <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center py-16 text-slate-400 text-sm">No listings found</td>
                      </tr>
                    ) : filtered.map((l, i) => (
                      <tr key={l._id} className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${i===filtered.length-1?'border-b-0':''}`}>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                              {l.image
                                ? <img src={l.image} alt={l.title} className="w-full h-full object-cover"/>
                                : <div className="w-full h-full flex items-center justify-center text-slate-300 text-xl">🏠</div>
                              }
                            </div>
                            <div>
                              <p className="font-semibold text-slate-800 text-sm">{l.title}</p>
                              <p className="text-slate-400 text-xs">{l.location}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden sm:table-cell">
                          <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full">{l.type}</span>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <span className="font-semibold text-slate-700 text-sm">KSh {(l.price/1000000).toFixed(1)}M</span>
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell">
                          <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${l.available?'bg-emerald-100 text-emerald-700':'bg-slate-100 text-slate-500'}`}>
                            {l.available ? 'Available' : 'Unavailable'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-2">
                            <button onClick={()=>setFormTarget(l)}
                              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold rounded-lg transition-all">
                              Edit
                            </button>
                            <button onClick={()=>setDeleteTarget(l)}
                              className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold rounded-lg transition-all">
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* ── IMAGES TAB ────────────────────────────────────── */}
        {tab === 'images' && (
          <>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-bold text-slate-800 text-lg">Image Library</h2>
                <p className="text-slate-500 text-sm">{listings.filter(l=>l.image).length} images stored on Cloudinary</p>
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-24">
                <div className="w-8 h-8 border-2 border-slate-300 border-t-slate-700 rounded-full animate-spin"/>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {listings.filter(l=>l.image).map(l=>(
                  <div key={l._id} className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="aspect-video overflow-hidden">
                      <img src={l.image} alt={l.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                    </div>
                    <div className="p-3">
                      <p className="font-semibold text-slate-800 text-xs truncate">{l.title}</p>
                      <p className="text-slate-400 text-xs truncate">{l.location}</p>
                    </div>
                    {/* Hover actions */}
                    <div className="absolute inset-0 bg-slate-900/70 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-2xl">
                      <button onClick={()=>setFormTarget(l)}
                        className="px-3 py-1.5 bg-white text-slate-800 text-xs font-bold rounded-lg hover:bg-slate-100 transition-all">
                        Replace
                      </button>
                      <button onClick={()=>setDeleteTarget(l)}
                        className="px-3 py-1.5 bg-rose-500 text-white text-xs font-bold rounded-lg hover:bg-rose-600 transition-all">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}

                {/* Upload new card */}
                <div
                  onClick={()=>setFormTarget(false)}
                  className="cursor-pointer aspect-video flex flex-col items-center justify-center gap-2 bg-white rounded-2xl border-2 border-dashed border-slate-300 hover:border-slate-400 transition-all duration-200 hover:bg-slate-50"
                >
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-xl">+</div>
                  <p className="text-xs font-semibold text-slate-500">Add new listing</p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;