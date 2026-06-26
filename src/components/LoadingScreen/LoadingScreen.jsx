import React, { useEffect, useState } from 'react';

const LoadingScreen = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const sequence = [
      { delay: 100 },
      { delay: 200 },
      { delay: 300 },
      { delay: 400 }, // Total ~400ms for loading sequence
    ];

    let timerId;
    let currentStep = 0;

    const runSequence = () => {
      if (currentStep < sequence.length - 1) {
        currentStep++;
        setStep(currentStep);
        timerId = setTimeout(runSequence, sequence[currentStep].delay);
      } else {
        setIsFading(true);
        timerId = setTimeout(() => {
          if (onComplete) onComplete();
        }, 300); // fade out duration
      }
    };

    timerId = setTimeout(runSequence, sequence[0].delay);

    return () => clearTimeout(timerId);
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-primary transition-opacity duration-300"
      style={{ opacity: isFading ? 0 : 1 }}
      aria-live="polite"
    >
      <div className="w-full max-w-xs space-y-4">
        {/* Step 1 */}
        <div
          className="flex flex-col gap-1 transition-opacity duration-150"
          style={{ opacity: step >= 0 ? 1 : 0 }}
        >
          <span className="font-mono text-xs text-accent">Initializing Neural Engine...</span>
          <span className="font-mono text-sm text-accent/80 tracking-[0.2em] h-5 overflow-hidden whitespace-nowrap">
            {step > 0 ? '████████████████████' : '████'}
          </span>
        </div>

        {/* Step 2 */}
        <div
          className="flex flex-col gap-1 transition-opacity duration-150"
          style={{ opacity: step >= 1 ? 1 : 0 }}
        >
          <span className="font-mono text-xs text-accent">Connecting AI Agents...</span>
          <span className="font-mono text-sm text-accent/80 tracking-[0.2em] h-5 overflow-hidden whitespace-nowrap">
            {step > 1 ? '████████████████████' : '███████'}
          </span>
        </div>

        {/* Step 3 */}
        <div
          className="flex flex-col gap-1 transition-opacity duration-150"
          style={{ opacity: step >= 2 ? 1 : 0 }}
        >
          <span className="font-mono text-xs text-accent">Loading Workflows...</span>
          <span className="font-mono text-sm text-accent/80 tracking-[0.2em] h-5 overflow-hidden whitespace-nowrap">
            {step > 2 ? '████████████████████' : '██████████'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
