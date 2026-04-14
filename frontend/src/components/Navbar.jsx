import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'House listings', to: '/listings' },
  { label: 'myHouses', to: '/dashboard' },
  { label: 'Contact us', to: '/contact' },
  { label: 'About us', to: '/about' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-nav-scrolled backdrop-blur-md shadow-lg border-b border-nav-border'
            : 'bg-nav shadow-sm'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">

            {/* LOGO */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 bg-gradient-to-br from-nav-accent to-nav-accent-dark rounded-xl flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                <span className="text-nav-logo font-bold text-sm">K</span>
              </div>
              <span className="font-bold text-xl text-nav-logo transition-colors duration-300">
                Kwangu
              </span>
            </Link>

            {/* DESKTOP NAV */}
            <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
              {NAV_LINKS.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className={`nav-bubble relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center
                      ${isActive(to)
                        ? 'text-nav-logo bg-nav-active'
                        : 'text-nav-link hover:text-nav-logo hover:bg-nav-active'
                      }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* HAMBURGER */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-nav-active transition-colors duration-200"
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-0.5 bg-nav-link rounded transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-nav-link rounded transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-nav-link rounded transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-nav-border bg-nav ${
            menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_LINKS.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className={`nav-bubble px-4 py-3 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2
                  ${isActive(to)
                    ? 'text-nav-logo bg-nav-active'
                    : 'text-nav-link hover:text-nav-logo hover:bg-nav-active hover:pl-6'
                  }`}
              >
                {isActive(to) && (
                  <span className="w-1.5 h-1.5 rounded-full bg-nav-accent flex-shrink-0" />
                )}
                {label}
              </Link>
            ))}
            <div className="pt-2 pb-1">
              <Link
                to="/calculator"
                className="nav-bubble bg-gradient-to-r from-nav-accent to-nav-accent-dark text-nav-logo text-sm font-semibold px-5 py-3 rounded-full transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2 group"
              >
                Start Tracking
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="h-16" />
    </>
  );
};

export default Navbar;
