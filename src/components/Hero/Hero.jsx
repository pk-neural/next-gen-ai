import React, { memo, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import ThreeLogo from './ThreeLogo.jsx';

/* ── Animated Counter hook ──────────────────────────────────── */
const useCounter = (target, duration = 1800, start = false) => {
  const [count, setCount] = useState(0);
  const raf = useRef(null);

  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();
    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quart
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * target));
      if (progress < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration, start]);

  return count;
};

/* ── Animated stat with counter ─────────────────────────────── */
const HeroStat = memo(({ value, label, prefix = '', suffix = '', started }) => {
  const count = useCounter(value, 1600, started);
  return (
    <div className="flex flex-col gap-0.5">
      <span className="stat-number text-2xl lg:text-3xl" aria-live="polite">
        {prefix}{count.toLocaleString()}{suffix}
      </span>
      <span className="font-sans text-xs text-light/40 uppercase tracking-wider">{label}</span>
    </div>
  );
});
HeroStat.displayName = 'HeroStat';

/* ── Floating stat card (Framer Motion) ──────────────────────── */
const FloatingCard = memo(({ icon, label, value, delay, color = '#FFC801', className }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Parallax float animation
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 50, damping: 20, delay }}
      className={`absolute ${className}`}
    >
      <motion.div
        animate={{ 
          y: isHovered ? -12 : [-5, 5, -5],
          rotate: isHovered ? 2 : [-1, 1, -1] 
        }}
        transition={{ 
          y: {
            duration: isHovered ? 0.3 : 4,
            repeat: isHovered ? 0 : Infinity,
            ease: "easeInOut"
          },
          rotate: {
            duration: isHovered ? 0.3 : 5,
            repeat: isHovered ? 0 : Infinity,
            ease: "easeInOut"
          }
        }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="card border-gradient px-4 py-3 min-w-[152px] cursor-pointer"
        style={{
          boxShadow: isHovered 
            ? `0 16px 40px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.1), 0 0 32px ${color}30`
            : `0 8px 32px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.04), 0 0 24px ${color}18`,
        }}
      >
        <div className="flex items-center gap-2 mb-1.5">
          <div
            className="w-5 h-5 rounded-md flex items-center justify-center"
            style={{ background: `${color}20`, border: `1px solid ${color}30` }}
            aria-hidden="true"
          >
            {icon}
          </div>
          <span className="text-2xs font-sans text-light/45 uppercase tracking-widest">{label}</span>
        </div>
        <div className="font-mono font-bold text-lg text-light">{value}</div>
        <div className="flex items-center gap-1.5 mt-1.5">
          <div className="pulse-dot" style={{ background: '#22c55e' }} aria-hidden="true" />
          <span className="text-2xs font-sans text-light/30">Live</span>
        </div>
      </motion.div>
    </motion.div>
  );
});
FloatingCard.displayName = 'FloatingCard';

/* ── Hero Background ────────────────────────────────────────── */
const HeroBackground = memo(() => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -150]);

  // Mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Animated grid */}
      <div className="absolute inset-0 bg-grid opacity-100" />

      {/* Mesh gradient blobs with parallax */}
      <motion.div
        className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(17,76,90,0.5) 0%, transparent 70%)',
          filter: 'blur(60px)',
          y: y1,
          x: springX,
        }}
      />
      <motion.div
        className="absolute -bottom-60 -left-40 w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,153,50,0.07) 0%, transparent 70%)',
          filter: 'blur(80px)',
          y: y2,
          x: useTransform(springX, (v) => -v),
        }}
      />
      <div
        className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,200,1,0.05) 0%, transparent 70%)',
          animation: 'float-slow 20s ease-in-out infinite',
          filter: 'blur(50px)',
        }}
      />

      {/* Tiny flowing particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-accent/40 rounded-full blur-[1px]"
          animate={{
            y: ['0vh', '100vh'],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 10 + Math.random() * 15,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: 'linear'
          }}
          style={{ left: `${Math.random() * 100}%`, top: '-10vh' }}
        />
      ))}

      {/* Accent glow top center */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-64"
        style={{ background: 'linear-gradient(to bottom, rgba(255,200,1,0.4), transparent)' }}
      />
    </div>
  );
});
HeroBackground.displayName = 'HeroBackground';

/* ── Scroll Indicator ───────────────────────────────────────── */
const ScrollIndicator = ({ visible }) => (
  <div
    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    style={{
      transition: 'opacity 0.5s ease',
      opacity: visible ? 1 : 0,
      pointerEvents: visible ? 'auto' : 'none',
    }}
    aria-hidden="true"
  >
    <span className="font-mono text-2xs text-light/25 uppercase tracking-widest">Scroll</span>
    <div
      className="w-6 h-10 rounded-full border border-light/15 flex items-start justify-center p-1.5"
    >
      <div
        className="w-1.5 h-1.5 rounded-full bg-accent"
        style={{ animation: 'scroll-bounce 1.8s ease-in-out infinite' }}
      />
    </div>
  </div>
);

/* ── Trusted By logos ───────────────────────────────────────── */
const TRUSTED = ['Stripe', 'Vercel', 'Linear', 'Notion', 'Figma', 'Shopify'];
const TrustedBy = memo(() => (
  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
    <span className="font-sans text-xs text-light/30 uppercase tracking-widest whitespace-nowrap">
      Trusted by
    </span>
    {TRUSTED.map((name, i) => (
      <motion.span
        key={name}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 + i * 0.1 }}
        className="font-mono text-xs text-light/25 hover:text-light/50 transition-colors duration-250 cursor-default"
      >
        {name}
      </motion.span>
    ))}
  </div>
));
TrustedBy.displayName = 'TrustedBy';

/* ── Arrow icon ─────────────────────────────────────────────── */
const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"
    className="transition-transform duration-200 group-hover:translate-x-0.5">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PlayTriangle = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
    <path d="M4 2.5l8 4.5-8 4.5V2.5Z" />
  </svg>
);

/* ── Hero Section ───────────────────────────────────────────── */
const Hero = memo(() => {
  const [scrolled, setScrolled] = useState(false);
  const [countersStarted, setCountersStarted] = useState(false);

  // Hide scroll indicator on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] flex items-center pt-16 overflow-hidden"
    >
      <HeroBackground />

      <div className="section-container relative z-10 py-20 lg:py-28 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* ── Left content ── */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onViewportEnter={() => setCountersStarted(true)}
            className="max-w-2xl"
          >

            {/* Announcement badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-6"
            >
              <span className="announcement-badge">
                <span className="pulse-dot" style={{ background: '#FFC801' }} aria-hidden="true" />
                ✦ Series B · $50M raised · Now Generally Available
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="heading-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-light mb-6 text-balance"
            >
              Automate Everything.
              <br />
              <span className="text-gradient">Think in AI.</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-sans text-lg sm:text-xl text-light/55 max-w-xl mb-10 leading-relaxed text-balance"
            >
              Deploy autonomous AI agents, automate complex workflows, and unlock
              real-time intelligence — all from a single enterprise-grade control plane.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <a
                href="#pricing"
                id="hero-cta-primary"
                className="btn btn-primary px-8 py-4 text-base group"
              >
                Start Free Trial
                <ArrowRight />
              </a>
              <a
                href="#demo-video"
                id="hero-cta-secondary"
                className="btn btn-outline px-8 py-4 text-base group"
              >
                <PlayTriangle />
                Watch Demo
              </a>
            </motion.div>

            {/* Animated counters */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-8 lg:gap-10 mb-10"
            >
              <HeroStat value={10000} suffix="+" label="AI Agents deployed" prefix="" started={countersStarted} />
              <HeroStat value={9999} suffix="%" label="Platform uptime" prefix="99." started={countersStarted} />
              <HeroStat value={500} suffix="+" label="Enterprise clients" started={countersStarted} />
              <HeroStat value={2400} suffix="M" label="Value automated" prefix="$" started={countersStarted} />
            </motion.div>

            {/* Trusted by */}
            <TrustedBy />
          </motion.div>

          {/* ── Right illustration + floating cards ── */}
          <div className="relative hidden lg:flex items-center justify-center">
            {/* 3D Rotating Logo */}
            <ThreeLogo />

            {/* Floating stat cards */}
            <FloatingCard
              className="top-4 right-0 xl:-right-4"
              icon={
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="#FFC801" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22" />
                </svg>
              }
              label="Efficiency"
              value="+340%"
              delay={0.7}
              color="#FFC801"
            />
            <FloatingCard
              className="top-28 -left-8 xl:-left-16"
              icon={
                <svg className="w-3 h-3" fill="#FF9932" viewBox="0 0 24 24">
                  <path d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                </svg>
              }
              label="AI Agents"
              value="12,400"
              delay={0.9}
              color="#FF9932"
            />
            <FloatingCard
              className="bottom-4 right-8 xl:right-0"
              icon={
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="#FFC801" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12" />
                </svg>
              }
              label="Deploy Time"
              value="< 2 min"
              delay={1.1}
              color="#FFC801"
            />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 inset-x-0 h-40 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'linear-gradient(to top, #172B36, transparent)' }}
      />

      {/* Scroll indicator */}
      <ScrollIndicator visible={!scrolled} />
    </section>
  );
});

Hero.displayName = 'Hero';
export default Hero;
