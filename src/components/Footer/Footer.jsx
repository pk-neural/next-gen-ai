import React, { useState, memo } from 'react';

const FOOTER_LINKS = {
  Product: ['AI Agents', 'Workflow Engine', 'Analytics', 'Integrations', 'Security', 'API Docs'],
  Solutions: ['Financial Services', 'Healthcare', 'Logistics', 'Retail', 'Government'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Partners', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security', 'GDPR', 'SOC 2'],
};

const SocialIcon = ({ label, children, href = '#' }) => (
  <a
    href={href}
    aria-label={label}
    className="w-9 h-9 rounded-lg border border-light/10 flex items-center justify-center
               text-light/40 hover:text-accent hover:border-accent/30
               transition-all duration-250 hover:scale-110 focus-visible:outline-none
               focus-visible:ring-2 focus-visible:ring-accent/50"
  >
    {children}
  </a>
);

/* Minimal social SVGs inline */
const TwitterIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.261 5.633L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

/* Logo — reused from Navbar */
const FooterLogo = () => (
  <div className="flex items-center gap-2.5">
    <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shrink-0">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M9 2L16 6V12L9 16L2 12V6L9 2Z" fill="#172B36"/>
        <path d="M9 5L13 7.5V12.5L9 15L5 12.5V7.5L9 5Z" fill="#FFC801" opacity="0.5"/>
        <circle cx="9" cy="9" r="2" fill="#172B36"/>
      </svg>
    </div>
    <span className="font-mono font-semibold text-base text-light tracking-tight">
      NextGen<span className="text-accent">AI</span>
    </span>
  </div>
);

/* Newsletter form */
const NewsletterForm = memo(() => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div>
      <p className="font-sans text-xs text-light/40 uppercase tracking-widest mb-3">Newsletter</p>
      <p className="font-sans text-sm text-light/55 mb-4">
        AI insights and platform updates — delivered weekly.
      </p>
      {submitted ? (
        <p className="font-mono text-sm text-accent">✓ You're on the list!</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2" aria-label="Newsletter signup">
          <label htmlFor="footer-email" className="sr-only">Email address</label>
          <input
            id="footer-email"
            type="email"
            name="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 min-w-0 bg-secondary/50 border border-light/10 text-light
                       font-sans text-sm px-3.5 py-2.5 rounded-xl placeholder:text-light/25
                       focus:outline-none focus:border-accent/40 transition-colors duration-200"
          />
          <button
            type="submit"
            className="btn-primary px-4 py-2.5 text-sm shrink-0"
            aria-label="Subscribe to newsletter"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
});
NewsletterForm.displayName = 'NewsletterForm';

const Footer = memo(() => (
  <footer
    id="footer"
    role="contentinfo"
    className="bg-primary border-t border-light/8 relative overflow-hidden"
    aria-label="Site footer"
  >
    {/* Background Watermark Logo */}
    <div 
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none"
      aria-hidden="true"
    >
      <svg width="800" height="800" viewBox="0 0 18 18" fill="none">
        <path d="M9 2L16 6V12L9 16L2 12V6L9 2Z" fill="#F1F6F4"/>
        <path d="M9 5L13 7.5V12.5L9 15L5 12.5V7.5L9 5Z" fill="#FFC801"/>
        <circle cx="9" cy="9" r="2" fill="#F1F6F4"/>
      </svg>
    </div>

    {/* Subtle Particle Glows */}
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-saffron/5 rounded-full blur-[100px] pointer-events-none" />

    <div className="section-container pt-16 pb-10 relative z-10">

      {/* Top section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8 mb-14">

        {/* Brand column — spans 2 */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <FooterLogo />
          <p className="font-sans text-sm text-light/45 leading-relaxed max-w-xs">
            Enterprise AI infrastructure for autonomous agents, workflow automation,
            and real-time business intelligence.
          </p>

          {/* Social */}
          <div className="flex gap-2" role="list" aria-label="Social media links">
            {[
              { label: 'X (Twitter)', Icon: TwitterIcon },
              { label: 'LinkedIn',   Icon: LinkedInIcon },
              { label: 'GitHub',     Icon: GitHubIcon },
              { label: 'YouTube',    Icon: YoutubeIcon },
            ].map(({ label, Icon }) => (
              <div key={label} role="listitem">
                <SocialIcon label={label}><Icon /></SocialIcon>
              </div>
            ))}
          </div>

          <NewsletterForm />
        </div>

        {/* Link columns */}
        {Object.entries(FOOTER_LINKS).map(([category, links]) => (
          <nav
            key={category}
            aria-label={`${category} links`}
            className="flex flex-col gap-3"
          >
            <p className="font-mono font-semibold text-xs text-light/50 uppercase tracking-widest">
              {category}
            </p>
            <ul className="flex flex-col gap-2.5" role="list">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-sans text-sm text-light/45 hover:text-light
                               transition-colors duration-200 focus-visible:outline-none
                               focus-visible:text-accent"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Divider */}
      <div className="divider mb-8" />

      {/* Bottom bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-sans text-xs text-light/30 text-center sm:text-left">
          © {new Date().getFullYear()} NextGen AI Platform, Inc. All rights reserved.
        </p>
        <div className="flex items-center gap-1">
          {[
            { label: 'SOC 2', color: '#FFC801' },
            { label: 'GDPR',  color: '#FF9932' },
            { label: 'ISO 27001', color: '#FFC801' },
          ].map(({ label, color }) => (
            <span
              key={label}
              className="font-mono text-2xs px-2 py-0.5 rounded-full border"
              style={{ color, borderColor: `${color}30`, background: `${color}08` }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  </footer>
));

Footer.displayName = 'Footer';
export default Footer;
