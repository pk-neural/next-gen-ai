import React, { memo, useEffect, useRef, useState } from 'react';

const TerminalLine = ({ text, delay, color = 'text-light/70', prompt = false }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  if (!visible) return null;

  return (
    <div className={`font-mono text-xs sm:text-sm ${color} flex gap-2`}>
      {prompt && <span className="text-accent">{'>'}</span>}
      <span className={prompt ? 'text-light' : ''}>{text}</span>
    </div>
  );
};

const ProgressLine = ({ delay }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
      let p = 0;
      const interval = setInterval(() => {
        p += 5;
        if (p <= 100) setProgress(p);
        else clearInterval(interval);
      }, 50);
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  if (!visible) return null;

  const blocks = Math.floor(progress / 5);
  const bar = '█'.repeat(blocks) + '░'.repeat(20 - blocks);

  return (
    <div className="font-mono text-xs sm:text-sm text-saffron flex gap-3">
      <span>[{bar}]</span>
      <span>{progress}%</span>
    </div>
  );
};

const CommandCenter = memo(() => {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [started]);

  return (
    <section
      id="command-center"
      ref={sectionRef}
      aria-label="AI Command Center"
      className="py-24 lg:py-32 relative overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(17,76,90,0.15) 0%, transparent 60%)',
          filter: 'blur(40px)',
        }}
        aria-hidden="true"
      />

      <div className="section-container relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto reveal">
          <span className="section-label mb-4 inline-flex">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m6.75 7.5 3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0 0 21 18V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v12a2.25 2.25 0 0 0 2.25 2.25Z" />
            </svg>
            Command Center
          </span>
          <h2 className="heading-section text-3xl sm:text-4xl lg:text-5xl text-light mt-4 mb-5">
            Orchestrate AI from the <span className="text-gradient">Command Line</span>
          </h2>
          <p className="font-sans text-light/50 leading-relaxed max-w-xl mx-auto text-balance">
            Deploy agents, trigger workflows, and analyze real-time data using our powerful terminal-based orchestration engine.
          </p>
        </div>

        {/* Terminal Window */}
        <div className="max-w-4xl mx-auto reveal reveal-delay-2">
          <div className="rounded-xl overflow-hidden border border-light/10 shadow-2xl shadow-black/50 bg-[#0A141A]">
            
            {/* Terminal Chrome */}
            <div className="bg-[#0f1f2a] border-b border-light/5 px-4 py-3 flex items-center justify-between">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-accent/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="font-mono text-2xs text-light/30">nextgen-ai ~ root</div>
              <div className="w-10" /> {/* Spacer */}
            </div>

            {/* Terminal Content */}
            <div className="p-6 sm:p-8 min-h-[360px] flex flex-col gap-2">
              {started && (
                <>
                  <TerminalLine text="NextGen AI Engine v3.4.1 initialized." delay={100} color="text-green-400" />
                  <TerminalLine text="Connecting to cluster [us-east-1]..." delay={400} />
                  <TerminalLine text="Connection established. 4 active nodes found." delay={900} color="text-green-400" />
                  <div className="h-4" />
                  
                  <TerminalLine text="agent run --model fraud-detector-v3 --target tx-stream" delay={1500} prompt />
                  <TerminalLine text="Starting fraud detection agent..." delay={1800} />
                  <TerminalLine text="Allocating compute resources..." delay={2200} />
                  
                  <ProgressLine delay={2500} />
                  
                  <TerminalLine text="Analysis complete. 1.2M transactions processed." delay={3800} />
                  <TerminalLine text="SUCCESS: 98.7% confidence. 4 anomalies quarantined." delay={4200} color="text-green-400" />
                  <div className="h-4" />

                  <TerminalLine text="workflow trigger sync-database --verbose" delay={5000} prompt />
                  <TerminalLine text="Syncing database shards..." delay={5300} />
                  <ProgressLine delay={5500} />

                  <div className="mt-2 flex gap-2 font-mono text-xs sm:text-sm">
                    <span className="text-accent">{'>'}</span>
                    <span className="w-2 h-4 bg-light/80 animate-pulse" />
                  </div>
                </>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
});

CommandCenter.displayName = 'CommandCenter';
export default CommandCenter;
