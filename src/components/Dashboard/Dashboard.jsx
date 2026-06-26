import React, { memo, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/* ── Animated bar chart (Continuous Loop) ───────────────────── */
const BarChart = memo(({ data, color, started }) => {
  const [currentData, setCurrentData] = useState(data);

  useEffect(() => {
    if (!started) return;
    
    // Continuously fluctuate bars slightly every 1.5 seconds
    const interval = setInterval(() => {
      setCurrentData(prev => 
        prev.map(val => {
          const change = (Math.random() - 0.5) * 15; // +/- 7.5%
          return Math.max(10, Math.min(100, val + change));
        })
      );
    }, 1500);

    return () => clearInterval(interval);
  }, [started]);

  return (
    <div className="flex items-end gap-1.5 h-16">
      {currentData.map((val, i) => (
        <motion.div
          key={i}
          className="flex-1 rounded-sm origin-bottom"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: started ? val / 100 : 0 }}
          transition={{
            scaleY: { type: "spring", stiffness: 50, damping: 15 },
          }}
          style={{
            background: `linear-gradient(to top, ${color}, ${color}60)`,
            boxShadow: started ? `0 0 8px ${color}30` : 'none',
          }}
        />
      ))}
    </div>
  );
});
BarChart.displayName = 'BarChart';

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

/* ── Metric card ─────────────────────────────────────────────── */
const MetricCard = memo(({ label, baseValue, isFloat, prefix = '', suffix = '', change, color, started, chartData }) => (
  <motion.div
    whileHover={{ y: -4, scale: 1.02 }}
    className="card border-gradient p-4 flex flex-col gap-3 cursor-pointer"
    role="article"
    aria-label={`${label}`}
  >
    <div className="flex items-center justify-between">
      <span className="font-sans text-2xs text-light/40 uppercase tracking-widest">{label}</span>
      <motion.span
        animate={{ opacity: [1, 0.7, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="font-mono text-2xs px-2 py-0.5 rounded-full"
        style={{
          background: `${color}15`,
          border: `1px solid ${color}20`,
          color,
        }}
      >
        {change}
      </motion.span>
    </div>
    <div className="font-mono font-bold text-2xl text-light" style={{ textShadow: `0 0 20px ${color}20` }}>
      {prefix}
      <LiveMetricValue baseValue={baseValue} isFloat={isFloat} />
      {suffix}
    </div>
    <BarChart data={chartData} color={color} started={started} />
  </motion.div>
));
MetricCard.displayName = 'MetricCard';

/* ── Agent activity row ─────────────────────────────────────── */
const AgentRow = memo(({ name, status, baseTasks, color, delay }) => {
  const [tasks, setTasks] = useState(baseTasks);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTasks(prev => Math.max(0, prev + Math.floor((Math.random() - 0.5) * 20)));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="flex items-center gap-3 py-2.5 border-b border-light/6 last:border-0"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 10 + Math.random() * 5, repeat: Infinity, ease: "linear" }}
        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: `${color}15`, border: `1px solid ${color}20` }}
        aria-hidden="true"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
        </svg>
      </motion.div>
      <div className="flex-1 min-w-0">
        <p className="font-mono text-xs font-medium text-light truncate">{name}</p>
        <p className="font-sans text-2xs text-light/35">{tasks} tasks/min</p>
      </div>
      <div
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
        style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)' }}
      >
        <div className="pulse-dot" style={{ background: '#22c55e', width: 6, height: 6 }} aria-hidden="true" />
        <span className="font-mono text-2xs text-green-400">{status}</span>
      </div>
    </motion.div>
  );
});
AgentRow.displayName = 'AgentRow';

const METRICS = [
  {
    label: 'API Calls Today',
    baseValue: 2.4,
    isFloat: true,
    suffix: 'M',
    change: '+12%',
    color: '#FFC801',
    chartData: [40, 55, 45, 70, 60, 85, 75, 90, 80, 95],
  },
  {
    label: 'Avg Response',
    baseValue: 124,
    isFloat: false,
    suffix: 'ms',
    change: '-8%',
    color: '#FF9932',
    chartData: [80, 70, 85, 65, 60, 55, 70, 58, 50, 45],
  },
  {
    label: 'Active Agents',
    baseValue: 12.4,
    isFloat: true,
    suffix: 'K',
    change: '+340',
    color: '#FFC801',
    chartData: [30, 45, 55, 70, 65, 80, 75, 88, 82, 95],
  },
];

const AGENTS = [
  { name: 'fraud-detector-v3', status: 'Running', baseTasks: 2140, color: '#FFC801', delay: 0.1 },
  { name: 'customer-support-ai', status: 'Running', baseTasks: 840, color: '#FF9932', delay: 0.2 },
  { name: 'invoice-processor', status: 'Running', baseTasks: 312, color: '#FFC801', delay: 0.3 },
  { name: 'market-analyzer', status: 'Running', baseTasks: 156, color: '#FF9932', delay: 0.4 },
];

/* ── Dashboard section ──────────────────────────────────────── */
const Dashboard = memo(() => {
  const [started, setStarted] = useState(false);

  return (
    <section
      id="dashboard"
      aria-labelledby="dashboard-heading"
      className="py-24 lg:py-32"
      style={{ background: 'linear-gradient(to bottom, rgba(17,76,90,0.08), transparent)' }}
    >
      <div className="section-container">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-12 items-center mb-16"
        >
          <div>
            <span className="section-label mb-4 inline-flex">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" />
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" />
              </svg>
              Live Dashboard
            </span>
            <h2
              id="dashboard-heading"
              className="heading-section text-3xl sm:text-4xl lg:text-5xl text-light mt-4 mb-5"
            >
              Real-Time Visibility
              <br />
              <span className="text-gradient">Into Every Agent</span>
            </h2>
            <p className="font-sans text-light/50 leading-relaxed mb-6">
              Monitor performance, track costs, debug failures, and optimize
              efficiency — all from one beautiful, real-time command center.
            </p>
            <div className="flex flex-col gap-3">
              {[
                'Real-time metrics with 1-second refresh',
                'Full execution trace for every AI decision',
                'Cost analytics and budget alerts',
                'Custom dashboards with drag-and-drop',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(255,200,1,0.15)', border: '1px solid rgba(255,200,1,0.25)' }}
                    aria-hidden="true"
                  >
                    <svg className="w-2.5 h-2.5 text-accent" fill="none" viewBox="0 0 24 24"
                      stroke="#FFC801" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                  </div>
                  <span className="font-sans text-sm text-light/60">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mock dashboard preview */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onViewportEnter={() => setStarted(true)}
          >
            <div
              className="rounded-2xl overflow-hidden border border-light/10 shadow-2xl shadow-black/40"
              role="img"
              aria-label="Dashboard preview showing real-time AI agent metrics"
            >
              {/* Window chrome */}
              <div className="bg-primary/80 backdrop-blur-sm border-b border-light/8 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  {['#ef4444', '#f59e0b', '#22c55e'].map((c) => (
                    <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} aria-hidden="true" />
                  ))}
                </div>
                <div className="flex-1 mx-4 flex items-center justify-center gap-2">
                  <div className="h-4 w-40 bg-light/5 rounded-full flex items-center px-2 gap-1.5">
                    <svg className="w-2.5 h-2.5 text-light/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749" />
                    </svg>
                    <span className="font-mono text-2xs text-light/20">app.nextgen-ai.io</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="pulse-dot" style={{ background: '#22c55e', width: 6, height: 6 }} />
                  <span className="font-mono text-2xs text-green-400">Live</span>
                </div>
              </div>

              {/* Dashboard body */}
              <div className="bg-primary/60 p-4 space-y-4">
                {/* Metrics row */}
                <div className="grid grid-cols-3 gap-3">
                  {METRICS.map((m) => (
                    <MetricCard key={m.label} {...m} started={started} />
                  ))}
                </div>

                {/* Agent list */}
                <div className="card border-gradient p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-semibold text-light">Active Agents</span>
                    <span className="badge badge-green text-2xs">All Healthy</span>
                  </div>
                  {AGENTS.map((a) => (
                    <AgentRow key={a.name} {...a} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
});

Dashboard.displayName = 'Dashboard';
export default Dashboard;
