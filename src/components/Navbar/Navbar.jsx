import React, { useState, useEffect, useCallback, memo } from 'react';
import { Bars3Icon, XMarkIcon } from '../../assets/icons/index.jsx';

const NAV_LINKS = [
  { label: 'Product',      href: '#features' },
  { label: 'How It Works', href: '#workflow' },
  { label: 'Pricing',      href: '#pricing' },
  { label: 'Testimonials', href: '#case-studies' },
  { label: 'FAQ',          href: '#faq' },
];

const Logo = () => (
  <a href="#" aria-label="NextGen AI Home" className="flex items-center gap-2.5 group">
    <div
      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0
                 group-hover:scale-105 transition-transform duration-250"
      style={{ background: '#FFC801' }}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M9 2L16 6V12L9 16L2 12V6L9 2Z" fill="#172B36"/>
        <path d="M9 5L13 7.5V12.5L9 15L5 12.5V7.5L9 5Z" fill="#FFC801" opacity="0.5"/>
        <circle cx="9" cy="9" r="2" fill="#172B36"/>
      </svg>
    </div>
    <span className="font-mono font-bold text-base text-light tracking-tight">
      NextGen<span style={{ color: '#FFC801' }}>AI</span>
    </span>
  </a>
);

/* ── Scroll progress bar ────────────────────────────────────── */
const ScrollProgress = memo(() => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="absolute bottom-0 left-0 h-px transition-none"
      style={{
        width: `${progress}%`,
        background: 'linear-gradient(90deg, #FFC801, #FF9932)',
        boxShadow: '0 0 8px rgba(255,200,1,0.6)',
      }}
      aria-hidden="true"
      role="progressbar"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
    />
  );
});
ScrollProgress.displayName = 'ScrollProgress';

const Navbar = memo(() => {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <header
      role="banner"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-400
        ${scrolled
          ? 'bg-primary/90 backdrop-blur-xl border-b border-light/6 shadow-lg shadow-black/20'
          : 'bg-transparent'
        }`}
    >
      {/* Scroll progress */}
      {scrolled && <ScrollProgress />}

      <nav
        role="navigation"
        aria-label="Main navigation"
        className="section-container flex items-center justify-between h-16 lg:h-[4.5rem]"
      >
        {/* Logo */}
        <Logo />

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-0.5" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="px-3.5 py-2 text-sm font-sans font-medium text-light/60
                           hover:text-light rounded-lg hover:bg-white/5
                           transition-all duration-200 focus-visible:outline-none
                           focus-visible:ring-2 focus-visible:ring-accent/50"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a href="#" className="btn btn-ghost text-sm px-3 py-2">Log in</a>
          <a
            href="#pricing"
            className="btn btn-primary text-sm px-4 py-2"
            style={{ fontSize: '0.8125rem' }}
          >
            Get Started
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          id="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((o) => !o)}
          className="lg:hidden p-2 rounded-lg text-light/80 hover:text-light
                     hover:bg-white/8 transition-colors duration-200
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          {menuOpen ? <XMarkIcon className="w-5 h-5" /> : <Bars3Icon className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-label="Mobile navigation"
        aria-modal="true"
        className={`lg:hidden fixed inset-0 top-16 z-40 flex flex-col
                    transition-all duration-300
                    ${menuOpen
                      ? 'opacity-100 pointer-events-auto'
                      : 'opacity-0 pointer-events-none'
                    }`}
        style={{ background: 'rgba(23,43,54,0.97)', backdropFilter: 'blur(20px)' }}
      >
        <nav className="section-container py-6 flex flex-col gap-1 flex-1">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              style={{
                transitionDelay: menuOpen ? `${i * 60}ms` : '0ms',
                transform: menuOpen ? 'translateX(0)' : 'translateX(-16px)',
                transition: `transform 0.3s ease ${i * 60}ms, opacity 0.3s ease ${i * 60}ms, color 0.2s ease`,
              }}
              className={`px-4 py-4 text-base font-sans font-medium rounded-xl
                          border border-transparent
                          hover:text-accent hover:bg-white/4 hover:border-accent/10
                          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50
                          ${menuOpen ? 'text-light opacity-100' : 'text-transparent opacity-0'}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="section-container pb-8 flex flex-col gap-3">
          <a href="#" onClick={closeMenu} className="btn btn-outline w-full justify-center py-3.5 text-base">
            Log in
          </a>
          <a href="#pricing" onClick={closeMenu} className="btn btn-primary w-full justify-center py-3.5 text-base">
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
});

Navbar.displayName = 'Navbar';
export default Navbar;
