import React, { memo, useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FEATURES } from '../../data/features.js';

// Reusing Icon component logic from existing codebase
import * as Icons from '../../assets/icons/index.jsx';

// Data flow mini SVG for the featured card
const DataFlowMini = () => (
  <svg width="100%" height="120" viewBox="0 0 200 120" fill="none" className="opacity-80">
    <path d="M20 60 L60 60 L80 30 L120 90 L140 60 L180 60" 
      stroke="#FFC801" strokeWidth="2" strokeDasharray="4 4" className="opacity-40" />
    <path d="M20 60 L60 60 L80 30 L120 90 L140 60 L180 60" 
      stroke="#FFC801" strokeWidth="2" strokeDasharray="20 200" strokeLinecap="round">
      <animate attributeName="stroke-dashoffset" from="220" to="0" dur="3s" repeatCount="indefinite" />
    </path>
    <circle cx="20" cy="60" r="4" fill="#FFC801" />
    <circle cx="180" cy="60" r="4" fill="#FFC801" />
  </svg>
);

/* ── Individual Feature Card (Bento Desktop) ───────────────────── */
const FeatureCardDesktop = memo(({ feature, index, isFeatured }) => {
  const Icon = Icons[feature.icon] || Icons.CpuChipIcon;
  
  // 3D Tilt Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 20 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);
  
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d"
      }}
      className={`feature-card group ${isFeatured ? 'md:col-span-2 md:row-span-2' : ''}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-light/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="p-6 sm:p-8 h-full flex flex-col relative z-10" style={{ transform: "translateZ(30px)" }}>
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
            style={{ 
              background: `${feature.color}15`, 
              border: `1px solid ${feature.color}25`,
              boxShadow: `0 0 20px ${feature.color}10` 
            }}
          >
            <Icon color={feature.color} />
          </div>
          {feature.stat && (
            <div className="text-right">
              <span className="block font-mono font-bold text-lg text-light">{feature.stat}</span>
              <span className="font-sans text-2xs text-light/40 uppercase tracking-widest">{feature.statLabel}</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="mt-auto">
          <h3 className="font-mono text-xl font-semibold text-light mb-2 group-hover:text-accent transition-colors duration-300">
            {feature.title}
          </h3>
          <p className="font-sans text-sm text-light/50 leading-relaxed">
            {feature.desc}
          </p>
        </div>

        {/* Optional Graphic for featured card */}
        {isFeatured && (
          <div className="mt-8 pt-6 border-t border-light/5 relative overflow-hidden rounded-lg">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-light/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
            <DataFlowMini />
          </div>
        )}
      </div>
    </motion.div>
  );
});
FeatureCardDesktop.displayName = 'FeatureCardDesktop';

/* ── Individual Accordion Item (Mobile) ─────────────────────── */
const AccordionItem = memo(({ feature, index, isActive, onClick }) => {
  const Icon = Icons[feature.icon] || Icons.CpuChipIcon;
  const contentRef = useRef(null);
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="border-b border-light/10 last:border-0"
    >
      <button
        onClick={onClick}
        className="w-full py-5 flex items-center justify-between text-left focus-visible:outline-none focus-visible:bg-light/5 rounded-lg px-2 -mx-2 transition-colors"
        aria-expanded={isActive}
        aria-controls={`feature-content-${index}`}
        id={`feature-btn-${index}`}
      >
        <div className="flex items-center gap-4">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: `${feature.color}15`, border: `1px solid ${feature.color}20` }}
          >
            <Icon color={feature.color} />
          </div>
          <span className={`font-mono text-base font-semibold transition-colors ${isActive ? 'text-accent' : 'text-light'}`}>
            {feature.title}
          </span>
        </div>
        <svg 
          width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          className={`text-light/50 transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      <div
        id={`feature-content-${index}`}
        role="region"
        aria-labelledby={`feature-btn-${index}`}
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: isActive ? `${contentRef.current?.scrollHeight}px` : '0px' }}
      >
        <div ref={contentRef} className="pb-6 pl-14 pr-4">
          <p className="font-sans text-sm text-light/50 leading-relaxed mb-4">
            {feature.desc}
          </p>
          {feature.stat && (
            <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-md bg-light/5 border border-light/10">
              <span className="font-mono font-bold text-sm" style={{ color: feature.color }}>{feature.stat}</span>
              <span className="font-sans text-2xs text-light/40 uppercase tracking-widest">{feature.statLabel}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
});
AccordionItem.displayName = 'AccordionItem';

/* ── Main Features Section ──────────────────────────────────── */
const Features = memo(() => {
  const [activeIndex, setActiveIndex] = useState(0);
  // Detect mobile vs desktop layout
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section 
      id="features" 
      aria-labelledby="features-heading"
      className="py-24 lg:py-32 relative"
    >
      <div className="section-container relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <span className="section-label mb-4 inline-flex">
            Platform Capabilities
          </span>
          <h2 
            id="features-heading"
            className="heading-section text-3xl sm:text-4xl lg:text-5xl text-light mt-4 mb-5 text-balance"
          >
            Everything you need to build <br/>
            <span className="text-gradient">Autonomous Systems</span>
          </h2>
          <p className="font-sans text-light/50 leading-relaxed">
            Stop stitching together fragmented tools. NextGen AI provides a complete, 
            enterprise-grade infrastructure layer for deploying production AI agents.
          </p>
        </motion.div>

        {/* Content Layout */}
        {isMobile ? (
          <div className="max-w-2xl mx-auto border-t border-light/10">
            {FEATURES.map((feature, idx) => (
              <AccordionItem 
                key={idx}
                feature={feature}
                index={idx}
                isActive={activeIndex === idx}
                onClick={() => setActiveIndex(activeIndex === idx ? -1 : idx)}
              />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-4 lg:gap-6" style={{ perspective: "1000px" }}>
            {FEATURES.map((feature, idx) => (
              <FeatureCardDesktop 
                key={idx}
                feature={feature}
                index={idx}
                isFeatured={idx === 0} // Make the first item larger
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
});

Features.displayName = 'Features';
export default Features;
