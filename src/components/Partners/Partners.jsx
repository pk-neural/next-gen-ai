import React, { memo } from 'react';
import { PARTNER_LOGOS } from '../../data/companies.js';

/* ── Word-mark style logo pill ───────────────────────────────── */
const LogoPill = memo(({ name, abbr }) => (
  <div className="flex items-center gap-2.5 group cursor-default shrink-0" aria-label={name}>
    <div
      className="w-8 h-8 rounded-md flex items-center justify-center transition-all duration-300
                 group-hover:scale-110"
      style={{
        background: 'rgba(241,246,244,0.05)',
        border: '1px solid rgba(241,246,244,0.08)',
      }}
    >
      <span className="font-mono font-bold text-xs text-light/40 group-hover:text-light/70 transition-colors duration-300">
        {abbr}
      </span>
    </div>
    <span
      className="font-sans font-medium text-sm text-light/25 group-hover:text-light/50
                 transition-colors duration-300 hidden sm:block whitespace-nowrap"
    >
      {name}
    </span>
  </div>
));
LogoPill.displayName = 'LogoPill';

const Partners = memo(() => (
  <section
    id="partners"
    aria-label="Trusted by industry leaders"
    className="py-14 border-y border-light/6 overflow-hidden"
  >
    <div className="section-container mb-8">
      <p className="reveal text-center font-sans text-xs text-light/25 uppercase tracking-[0.25em]">
        Trusted by world-class engineering teams
      </p>
    </div>

    {/* Scrolling marquee — CSS only */}
    <div className="relative">
      {/* Fade edges */}
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, #172B36, transparent)' }}
        aria-hidden="true"
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(270deg, #172B36, transparent)' }}
        aria-hidden="true"
      />

      <div className="flex overflow-hidden">
        <ul
          role="list"
          aria-label="Partner logos"
          className="flex items-center gap-10 lg:gap-14 flex-shrink-0"
          style={{ animation: 'marquee 30s linear infinite' }}
        >
          {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, i) => (
            <li key={`${logo.id}-${i}`} className="shrink-0">
              <LogoPill name={logo.name} abbr={logo.abbr} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
));

Partners.displayName = 'Partners';
export default Partners;
