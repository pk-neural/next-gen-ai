import React, { useState, useEffect, memo } from 'react';
import { motion } from 'framer-motion';
import { PlayIcon } from '../../assets/icons/index.jsx';

/* ── Animated dashboard chart bars (Continuous) ────────────────── */
const MiniBarChart = ({ data, color }) => {
  const [currentData, setCurrentData] = useState(data);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentData(prev => 
        prev.map(val => {
          const change = (Math.random() - 0.5) * 15;
          return Math.max(10, Math.min(100, val + change));
        })
      );
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-end gap-0.5 h-6">
      {currentData.map((h, i) => (
        <motion.div
          key={i}
          className="flex-1 rounded-sm origin-bottom"
          animate={{ scaleY: h / 100 }}
          transition={{ type: "spring", stiffness: 50, damping: 15 }}
          style={{ background: `${color}60` }}
        />
      ))}
    </div>
  );
};

/* ── Live Metric Counter ─────────────────────────────────────── */
const LiveMetricValue = ({ baseValue, isFloat = false }) => {
  const [val, setVal] = useState(baseValue);

  useEffect(() => {
    const interval = setInterval(() => {
      setVal(prev => {
        const change = isFloat ? (Math.random() - 0.5) * 0.2 : Math.floor((Math.random() - 0.5) * 5);
        const next = prev + change;
        return isFloat ? parseFloat(next.toFixed(1)) : next;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [baseValue, isFloat]);

  return <span>{val}</span>;
};

/* ── Fake UI mockup inside video frame ───────────────────────── */
const DashboardMockup = memo(() => {
  // Active workflow node animation state
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode(prev => (prev + 1) % 5);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col" aria-hidden="true">
      {/* Top bar */}
      <div className="h-9 bg-primary/80 backdrop-blur-sm border-b border-light/8 flex items-center px-4 gap-2 shrink-0">
        <div className="flex gap-1.5">
          {['#ef4444','#f59e0b','#22c55e'].map(c => (
            <div key={c} className="w-2.5 h-2.5 rounded-full" style={{background: c}} />
          ))}
        </div>
        <div className="flex-1 mx-4 h-4 bg-light/5 rounded-full flex items-center px-3">
          <span className="font-mono text-2xs text-light/20">app.nextgen-ai.io/dashboard</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="pulse-dot" style={{width: 6, height: 6}} />
          <span className="font-mono text-2xs text-green-400">Live</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 bg-primary/40 grid grid-cols-3 gap-3 overflow-hidden">
        {/* Metric cards */}
        {[
          { label: 'Active Agents', val: 12.4, isFloat: true, suffix: 'K', data: [40,60,55,80,70,90,75,95], color: '#FFC801' },
          { label: 'API Calls/s',   val: 28.4, isFloat: true, suffix: 'K', data: [50,40,70,60,85,75,90,80], color: '#FF9932' },
          { label: 'Accuracy',      val: 98.7, isFloat: true, suffix: '%', data: [70,75,68,80,72,85,78,88], color: '#FFC801' },
        ].map((m) => (
          <div key={m.label} className="bg-secondary/30 rounded-xl p-3 border border-light/6 relative overflow-hidden">
            <div className="font-sans text-2xs text-light/35 mb-1">{m.label}</div>
            <div className="font-mono font-bold text-base" style={{color: m.color}}>
              <LiveMetricValue baseValue={m.val} isFloat={m.isFloat} />{m.suffix}
            </div>
            <div className="mt-2">
              <MiniBarChart data={m.data} color={m.color} />
            </div>
          </div>
        ))}

        {/* Workflow node graph */}
        <div className="col-span-3 bg-secondary/20 rounded-xl p-3 border border-light/6 relative overflow-hidden">
          {/* Animated background packet flow */}
          <motion.div
            className="absolute left-0 top-1/2 w-4 h-4 bg-accent/20 blur-md rounded-full pointer-events-none"
            animate={{ x: ['0%', '100%'] }}
            transition={{ duration: 2, ease: "linear", repeat: Infinity }}
          />
          
          <div className="font-sans text-2xs text-light/35 mb-2 flex items-center justify-between">
            <span>Active Workflow — fraud-detector-v3</span>
            <span className="font-mono text-accent text-xs">Processing...</span>
          </div>
          
          <div className="flex items-center gap-2 overflow-hidden relative">
            {['Trigger', 'Filter', 'LLM Agent', 'Enrich', 'Action'].map((node, i) => {
              const isActive = activeNode === i;
              return (
                <React.Fragment key={node}>
                  <motion.div
                    animate={{
                      borderColor: isActive ? 'rgba(255,200,1,0.6)' : 'rgba(241,246,244,0.06)',
                      boxShadow: isActive ? '0 0 16px rgba(255,200,1,0.2)' : 'none',
                    }}
                    transition={{ duration: 0.3 }}
                    className="flex-1 h-8 rounded-lg border flex items-center px-2 gap-1.5 min-w-0 bg-primary/40"
                  >
                    <motion.div
                      animate={{ scale: isActive ? [1, 1.5, 1] : 1 }}
                      transition={{ duration: 1, repeat: isActive ? Infinity : 0 }}
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: isActive ? '#FFC801' : '#22c55e' }}
                    />
                    <span className="font-mono text-2xs text-light/50 truncate">{node}</span>
                  </motion.div>
                  {i < 4 && (
                    <div className="shrink-0 relative overflow-hidden w-3 h-3">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="absolute inset-0">
                        <path d="M2 6h8M7 2l4 4-4 4" stroke="rgba(241,246,244,0.15)" strokeWidth="1.2"
                          strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
});
DashboardMockup.displayName = 'DashboardMockup';

const VideoSection = memo(() => {
  const [playing, setPlaying] = useState(false);

  return (
    <section
      id="demo-video"
      aria-labelledby="video-heading"
      className="py-24 lg:py-32"
      style={{ background: 'linear-gradient(to bottom, transparent, rgba(17,76,90,0.12), transparent)' }}
    >
      <div className="section-container">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="section-label mb-4 inline-flex">
            <PlayIcon className="w-3 h-3" aria-hidden="true" />
            Product Demo
          </span>
          <h2
            id="video-heading"
            className="heading-section text-3xl sm:text-4xl lg:text-5xl text-light mt-4 mb-4"
          >
            See NextGen AI in Action
          </h2>
          <p className="font-sans text-light/50 max-w-lg mx-auto">
            Watch how teams deploy AI agents, automate workflows, and gain
            real-time intelligence in under 5 minutes.
          </p>
        </motion.div>

        {/* Video container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <motion.div
            whileHover={{ y: -5, scale: 1.01 }}
            className="relative rounded-3xl overflow-hidden group cursor-pointer"
            style={{
              border: '1px solid rgba(241,246,244,0.1)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,200,1,0.04)',
            }}
            role="button"
            tabIndex={0}
            aria-label="Play product demo video"
            onClick={() => setPlaying(true)}
            onKeyDown={(e) => e.key === 'Enter' && setPlaying(true)}
          >
            {/* Fake video thumbnail */}
            <div
              className="relative w-full aspect-video bg-secondary flex items-center justify-center overflow-hidden"
              aria-hidden={playing}
            >
              {/* Grid overlay */}
              <div className="absolute inset-0 bg-grid opacity-40" />

              {/* Dashboard mockup */}
              <DashboardMockup />

              {/* Play button overlay */}
              {!playing && (
                <div className="absolute inset-0 flex items-center justify-center z-10
                                bg-primary/40 group-hover:bg-primary/20 transition-colors duration-300">
                  <div
                    className="w-18 h-18 rounded-full flex items-center justify-center
                                transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: '#FFC801',
                      boxShadow: '0 0 0 0 rgba(255,200,1,0.4)',
                      animation: 'glow-pulse 2.5s ease-in-out infinite',
                      width: 72,
                      height: 72,
                    }}
                  >
                    <PlayIcon className="w-7 h-7 text-primary ml-1" aria-hidden="true" />
                  </div>
                </div>
              )}
            </div>

            {/* Gradient border on hover */}
            <div
              className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(135deg, rgba(255,200,1,0.06), transparent, rgba(255,153,50,0.04))',
                mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
                padding: '1px',
              }}
            />
          </motion.div>

          {/* Caption row */}
          <div className="flex items-center justify-center gap-6 mt-5">
            <p className="font-sans text-xs text-light/30 uppercase tracking-widest">
              Platform walkthrough · 4 min 32 sec
            </p>
            <div className="flex items-center gap-2">
              {[
                { icon: '✓', text: 'No sign-up needed' },
                { icon: '✓', text: 'Captions available' },
              ].map(({ icon, text }) => (
                <span key={text} className="flex items-center gap-1 font-sans text-2xs text-light/25">
                  <span className="text-accent text-xs">{icon}</span>
                  {text}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
});

VideoSection.displayName = 'VideoSection';
export default VideoSection;
