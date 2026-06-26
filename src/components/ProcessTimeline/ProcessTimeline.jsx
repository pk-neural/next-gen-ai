import React, { memo } from 'react';

const STEPS = [
  {
    num: '01',
    title: 'Connect Your Data',
    description:
      'Connect databases, APIs, and third-party tools in minutes with our 200+ pre-built connectors. No data engineering required.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
      </svg>
    ),
    color: '#FFC801',
    detail: '200+ connectors',
  },
  {
    num: '02',
    title: 'Configure AI Agents',
    description:
      'Define agent behavior with natural language instructions. Set triggers, conditions, and output formats through our visual workflow builder.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 0 1 1.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.559.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.894.149c-.424.07-.764.383-.929.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 0 1-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.398.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094" />
      </svg>
    ),
    color: '#FF9932',
    detail: 'Visual no-code builder',
  },
  {
    num: '03',
    title: 'Deploy in Seconds',
    description:
      'Push to production with one click. Agents scale automatically with your load — from 1 to 1 million events per second.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84" />
      </svg>
    ),
    color: '#FFC801',
    detail: 'Auto-scaling infrastructure',
  },
  {
    num: '04',
    title: 'Monitor & Optimize',
    description:
      'Real-time observability across all agents. Trace every decision, catch errors instantly, and optimize performance with AI-powered suggestions.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
      </svg>
    ),
    color: '#FF9932',
    detail: 'Live observability',
  },
  {
    num: '05',
    title: 'Scale Globally',
    description:
      'Expand to 14 global regions with zero downtime. Multi-cloud support ensures your AI operations are always-on, everywhere.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918" />
      </svg>
    ),
    color: '#FFC801',
    detail: '14 regions, 99.99% SLA',
  },
];

/* ── Step card ──────────────────────────────────────────────── */
const StepCard = memo(({ step, index, isLast }) => {
  const { num, title, description, icon, color, detail } = step;

  return (
    <div className={`reveal reveal-delay-${Math.min(index + 1, 5)} relative flex flex-col`}>
      {/* Connector line */}
      {!isLast && (
        <div
          className="hidden lg:block absolute top-10 left-[calc(50%+2.5rem)] right-0 h-px z-0"
          style={{
            background: `linear-gradient(90deg, ${color}40, transparent)`,
          }}
          aria-hidden="true"
        >
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
            style={{ background: color, opacity: 0.4 }}
          />
        </div>
      )}

      {/* Card */}
      <div
        className="card border-gradient p-6 flex flex-col gap-4 relative z-10 group
                   hover:-translate-y-1 transition-transform duration-300"
        style={{ '--hover-color': color }}
      >
        {/* Number + icon */}
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0
                       transition-transform duration-300 group-hover:scale-110"
            style={{
              background: `${color}15`,
              border: `1px solid ${color}25`,
              color,
            }}
          >
            {icon}
          </div>
          <span
            className="font-mono font-bold text-4xl leading-none"
            style={{ color: `${color}20` }}
          >
            {num}
          </span>
        </div>

        <h3 className="font-mono font-semibold text-base text-light">{title}</h3>
        <p className="font-sans text-xs text-light/50 leading-relaxed flex-1">{description}</p>

        {/* Tag */}
        <div
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full self-start"
          style={{ background: `${color}12`, border: `1px solid ${color}20` }}
        >
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
          <span className="font-mono text-2xs" style={{ color }}>{detail}</span>
        </div>
      </div>
    </div>
  );
});
StepCard.displayName = 'StepCard';

/* ── ProcessTimeline section ────────────────────────────────── */
const ProcessTimeline = memo(() => (
  <section
    id="workflow"
    aria-labelledby="timeline-heading"
    className="py-24 lg:py-32"
  >
    <div className="section-container">
      {/* Header */}
      <div className="reveal text-center mb-16">
        <span className="section-label mb-4 inline-flex">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
          How It Works
        </span>
        <h2
          id="timeline-heading"
          className="heading-section text-3xl sm:text-4xl lg:text-5xl text-light mt-4 mb-5"
        >
          From Zero to AI-Powered
          <br />
          <span className="text-gradient">in 5 Simple Steps</span>
        </h2>
        <p className="font-sans text-light/50 max-w-lg mx-auto">
          Get your first AI agent running in under 30 minutes.
          No PhD required, no infrastructure to manage.
        </p>
      </div>

      {/* Steps grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 relative">
        {STEPS.map((step, i) => (
          <StepCard
            key={step.num}
            step={step}
            index={i}
            isLast={i === STEPS.length - 1}
          />
        ))}
      </div>

      {/* Bottom bar */}
      <div className="reveal mt-14 card border-gradient p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-mono font-semibold text-base text-light mb-1">
            Ready to get started?
          </p>
          <p className="font-sans text-sm text-light/45">
            Your first 14 days are completely free. No credit card required.
          </p>
        </div>
        <a href="#pricing" className="btn btn-primary px-7 py-3 text-sm shrink-0">
          Start Free Trial →
        </a>
      </div>
    </div>
  </section>
));

ProcessTimeline.displayName = 'ProcessTimeline';
export default ProcessTimeline;
