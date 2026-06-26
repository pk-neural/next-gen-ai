import React, { memo, useEffect, useRef, useState } from 'react';

/* ── Testimonial data ───────────────────────────────────────── */
const TESTIMONIALS = [
  {
    id: 't1',
    quote: "NextGen AI cut our data processing time by 90%. We went from 3-day batch jobs to real-time insights. It's genuinely transformed how we operate.",
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'Finova Capital',
    initials: 'SC',
    color: '#FFC801',
    rating: 5,
  },
  {
    id: 't2',
    quote: "We automated our entire compliance workflow in two weeks. The LLM integration is seamless — it understands our domain out of the box.",
    name: 'Marcus Williams',
    role: 'VP Engineering',
    company: 'HealthBridge AI',
    initials: 'MW',
    color: '#FF9932',
    rating: 5,
  },
  {
    id: 't3',
    quote: "The enterprise security features are phenomenal. SOC 2, zero-trust, RBAC — everything we needed for our banking clients was already there.",
    name: 'Priya Sharma',
    role: 'Head of Platform',
    company: 'Orbis Bank',
    initials: 'PS',
    color: '#FFC801',
    rating: 5,
  },
  {
    id: 't4',
    quote: "50 AI agents running 24/7, handling customer support, fraud detection, and reporting. NextGen AI made us 10x more efficient in 60 days.",
    name: 'James Okafor',
    role: 'Chief AI Officer',
    company: 'Retail Giant Inc.',
    initials: 'JO',
    color: '#FF9932',
    rating: 5,
  },
  {
    id: 't5',
    quote: "The natural language query interface is magic. My non-technical team now runs complex analyses without touching SQL. Game changer.",
    name: 'Elena Petrov',
    role: 'Director of Analytics',
    company: 'LogiStream',
    initials: 'EP',
    color: '#FFC801',
    rating: 5,
  },
  {
    id: 't6',
    quote: "We evaluated 12 platforms. NextGen AI was the only one that could handle our 1M+ events/day without breaking a sweat. Rock solid.",
    name: 'David Kim',
    role: 'Principal Engineer',
    company: 'Nexus Logistics',
    initials: 'DK',
    color: '#FF9932',
    rating: 5,
  },
];

/* ── Social stats ────────────────────────────────────────────── */
const SOCIAL_STATS = [
  { value: '10,000+', label: 'Teams worldwide' },
  { value: '4.9 ★',  label: 'Average rating' },
  { value: '98%',    label: 'Customer satisfaction' },
  { value: '$2.4B',  label: 'Value automated' },
];

/* ── Scrolling ticker ────────────────────────────────────────── */
const CASE_RESULTS = [
  '↑ 340% efficiency at Finova Capital',
  '↓ 90% processing time at HealthBridge',
  '✦ $12M saved at Orbis Bank in Q4',
  '↑ 10x agent capacity at Retail Giant',
  '↓ 78% manual work at LogiStream',
  '✦ 99.99% uptime at Nexus Logistics',
];

/* ── Star Rating ─────────────────────────────────────────────── */
const Stars = ({ count = 5 }) => (
  <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < count ? '#FFC801' : 'rgba(241,246,244,0.15)'} aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
  </div>
);

/* ── Avatar ─────────────────────────────────────────────────── */
const Avatar = ({ initials, color }) => (
  <div
    className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 font-mono font-bold text-sm"
    style={{ background: `${color}20`, border: `2px solid ${color}30`, color }}
    aria-hidden="true"
  >
    {initials}
  </div>
);

/* ── Testimonial card ───────────────────────────────────────── */
const TestimonialCard = memo(({ testimonial, delay }) => {
  const { quote, name, role, company, initials, color, rating } = testimonial;
  return (
    <article
      className="card border-gradient card-hover flex flex-col gap-5 p-6 h-full cursor-default"
      style={{ animation: `slideUp 0.5s ease ${delay} both` }}
      aria-label={`Testimonial from ${name}, ${role} at ${company}`}
    >
      {/* Stars */}
      <Stars count={rating} />

      {/* Quote */}
      <blockquote className="font-sans text-sm text-light/70 leading-relaxed flex-1">
        "{quote}"
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-light/6">
        <Avatar initials={initials} color={color} />
        <div>
          <p className="font-mono font-semibold text-sm text-light">{name}</p>
          <p className="font-sans text-xs text-light/40">{role} · {company}</p>
        </div>
        <div
          className="ml-auto px-2 py-0.5 rounded-full font-mono text-2xs font-medium"
          style={{ background: `${color}12`, border: `1px solid ${color}20`, color }}
        >
          Verified
        </div>
      </div>
    </article>
  );
});
TestimonialCard.displayName = 'TestimonialCard';

/* ── Stat counter ───────────────────────────────────────────── */
const SocialStatItem = memo(({ value, label }) => (
  <div className="flex flex-col items-center gap-1 text-center">
    <span className="font-mono font-bold text-2xl lg:text-3xl text-light">{value}</span>
    <span className="font-sans text-xs text-light/40 uppercase tracking-wider">{label}</span>
  </div>
));
SocialStatItem.displayName = 'SocialStatItem';

/* ── Ticker ─────────────────────────────────────────────────── */
const Ticker = memo(() => (
  <div className="overflow-hidden relative py-4 border-y border-light/8 my-12">
    <div className="flex items-center" style={{ animation: 'marquee 20s linear infinite' }}>
      {[...CASE_RESULTS, ...CASE_RESULTS].map((item, i) => (
        <span
          key={i}
          className="font-mono text-xs text-light/30 whitespace-nowrap px-8 shrink-0"
        >
          {item}
        </span>
      ))}
    </div>
    <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-primary to-transparent pointer-events-none z-10" />
    <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-primary to-transparent pointer-events-none z-10" />
  </div>
));
Ticker.displayName = 'Ticker';

/* ── CaseStudies (Testimonials + Social Proof) ──────────────── */
const CaseStudies = memo(() => (
  <section
    id="case-studies"
    aria-labelledby="testimonials-heading"
    className="py-24 lg:py-32"
    style={{ background: 'linear-gradient(to bottom, transparent, rgba(17,76,90,0.1), transparent)' }}
  >
    <div className="section-container">
      {/* Header */}
      <div className="reveal text-center mb-14">
        <span className="section-label mb-4 inline-flex">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2v4l-4-4H9a1.994 1.994 0 0 1-1.414-.586m0 0L11 14h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2v4l.586-.586z" />
          </svg>
          Social Proof
        </span>
        <h2
          id="testimonials-heading"
          className="heading-section text-3xl sm:text-4xl lg:text-5xl text-light mt-4 mb-5"
        >
          Loved by World-Class Teams
        </h2>
        <p className="font-sans text-light/50 max-w-lg mx-auto">
          Over 10,000 teams trust NextGen AI to run their critical AI infrastructure.
          Here's what they have to say.
        </p>
      </div>

      {/* Social stats row */}
      <div className="reveal grid grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
        {SOCIAL_STATS.map(({ value, label }, i) => (
          <div
            key={label}
            className="card border-gradient text-center py-6 px-4"
            style={{ animation: `slideUp 0.5s ease ${i * 0.1}s both` }}
          >
            <SocialStatItem value={value} label={label} />
          </div>
        ))}
      </div>

      {/* Testimonials grid */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        role="list"
        aria-label="Customer testimonials"
      >
        {TESTIMONIALS.map((t, i) => (
          <div
            key={t.id}
            role="listitem"
            className={`reveal reveal-delay-${Math.min(i + 1, 6)}`}
          >
            <TestimonialCard testimonial={t} delay={`${i * 0.08}s`} />
          </div>
        ))}
      </div>

      {/* Scrolling ticker */}
      <Ticker />

      {/* Bottom CTA */}
      <div className="reveal text-center">
        <p className="font-sans text-sm text-light/40 mb-5">
          Join 10,000+ teams already using NextGen AI
        </p>
        <div className="flex justify-center gap-4">
          <a href="#pricing" className="btn btn-primary px-6 py-3 text-sm">
            Start Free Trial
          </a>
          <a href="#" className="btn btn-outline px-6 py-3 text-sm">
            Read Case Studies
          </a>
        </div>
      </div>
    </div>
  </section>
));

CaseStudies.displayName = 'CaseStudies';
export default CaseStudies;
