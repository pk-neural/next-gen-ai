import React, { memo } from 'react';

const STEPS = [
  {
    num: '01',
    title: 'Ingest',
    description: 'Pull from any source — databases, streams, APIs — with zero-copy pipelines.',
    color: '#FFC801',
  },
  {
    num: '02',
    title: 'Process',
    description: 'AI transforms, enriches, and routes data in real time at any scale.',
    color: '#FF9932',
  },
  {
    num: '03',
    title: 'Automate',
    description: 'Trigger workflows, notify teams, and take action based on AI decisions.',
    color: '#FFC801',
  },
];

/* ── Flow arrow ─────────────────────────────────────────────── */
const FlowArrow = ({ color }) => (
  <div className="hidden md:flex items-center justify-center self-center" aria-hidden="true">
    <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
      <path d="M0 10 H32" stroke={`${color}50`} strokeWidth="1.5" />
      <path d="M28 4 L38 10 L28 16" stroke={`${color}50`} strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
      {/* Animated particle */}
      <circle r="2.5" fill={color} opacity="0.8">
        <animateMotion dur="1.5s" repeatCount="indefinite">
          <mpath href="#flow-path" />
        </animateMotion>
      </circle>
      <path id="flow-path" d="M0 10 L38 10" />
    </svg>
  </div>
);

/* ── Workflow section ────────────────────────────────────────── */
const Workflow = memo(() => (
  <section
    id="workflow-section"
    aria-labelledby="workflow-heading"
    className="py-24 lg:py-32"
    style={{ background: 'linear-gradient(to bottom, transparent, rgba(17,76,90,0.08), transparent)' }}
  >
    <div className="section-container">
      {/* Header */}
      <div className="reveal text-center mb-16">
        <span className="section-label mb-4 inline-flex">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846" />
          </svg>
          AI Pipeline
        </span>
        <h2
          id="workflow-heading"
          className="heading-section text-3xl sm:text-4xl lg:text-5xl text-light mt-4 mb-5"
        >
          Data Flows.
          <br />
          <span className="text-gradient">Intelligence Acts.</span>
        </h2>
        <p className="font-sans text-light/50 max-w-lg mx-auto">
          NextGen AI is the intelligent layer between your data and your business outcomes.
          Ingest, process, and automate — at any scale, in real time.
        </p>
      </div>

      {/* 3-step flow */}
      <div className="reveal grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-5 items-stretch mb-16">
        {STEPS.map((step, i) => (
          <React.Fragment key={step.num}>
            <div
              className="card border-gradient p-6 lg:p-8 flex flex-col gap-4 group
                         hover:-translate-y-1 transition-transform duration-300 cursor-default"
            >
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="font-mono font-bold text-3xl"
                  style={{ color: `${step.color}25` }}
                >
                  {step.num}
                </span>
                <div
                  className="h-px flex-1"
                  style={{ background: `linear-gradient(90deg, ${step.color}30, transparent)` }}
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-mono font-bold text-xl text-light">{step.title}</h3>
              <p className="font-sans text-sm text-light/50 leading-relaxed flex-1">
                {step.description}
              </p>
              <div
                className="mt-2 h-1 rounded-full w-0 group-hover:w-full transition-all duration-500"
                style={{ background: `linear-gradient(90deg, ${step.color}, transparent)` }}
                aria-hidden="true"
              />
            </div>
            {i < STEPS.length - 1 && <FlowArrow color={step.color} />}
          </React.Fragment>
        ))}
      </div>

      {/* Supporting metrics */}
      <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { val: '< 10ms', desc: 'End-to-end latency' },
          { val: '1M+',   desc: 'Events per second' },
          { val: '99.99%', desc: 'Pipeline uptime' },
          { val: '0',     desc: 'Data loss events' },
        ].map(({ val, desc }) => (
          <div key={desc} className="card border-gradient text-center py-5 px-4">
            <div className="font-mono font-bold text-xl lg:text-2xl text-accent mb-1">{val}</div>
            <div className="font-sans text-xs text-light/40">{desc}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
));

Workflow.displayName = 'Workflow';
export default Workflow;
