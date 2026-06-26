import React, { useState, useCallback, useEffect, useRef, memo } from 'react';
import { FAQ_ITEMS } from '../../data/faq.js';
import { ChevronDownIcon } from '../../assets/icons/index.jsx';

/* ── Single FAQ item ───────────────────────────────────────── */
const FAQItem = memo(({ item, isOpen, onToggle }) => {
  const panelRef = useRef(null);
  const [height, setHeight] = useState(0);

  /* Measure real content height for smooth animation */
  useEffect(() => {
    if (panelRef.current) {
      setHeight(panelRef.current.scrollHeight);
    }
  }, [item.answer]);

  return (
    <div className="border-b border-light/8 last:border-0">
      {/* Question — button */}
      <button
        id={`faq-btn-${item.id}`}
        type="button"
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${item.id}`}
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left
                   group focus-visible:outline-none focus-visible:ring-2
                   focus-visible:ring-accent/50 rounded-lg"
      >
        <h3 className="font-mono font-medium text-sm sm:text-base text-light
                       group-hover:text-accent transition-colors duration-200">
          {item.question}
        </h3>
        <span
          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0
                      border transition-all duration-250
                      ${isOpen
                        ? 'border-accent/40 bg-accent/10'
                        : 'border-light/15 group-hover:border-light/30'
                      }`}
          aria-hidden="true"
        >
          <ChevronDownIcon
            className={`w-3.5 h-3.5 transition-transform duration-250
                        ${isOpen ? 'rotate-180 text-accent' : 'text-light/40'}`}
          />
        </span>
      </button>

      {/* Answer — animated panel */}
      <div
        id={`faq-panel-${item.id}`}
        role="region"
        aria-labelledby={`faq-btn-${item.id}`}
        style={{
          maxHeight: isOpen ? `${height}px` : '0',
          overflow: 'hidden',
          transition: 'max-height 0.35s cubic-bezier(0.25,0.46,0.45,0.94)',
        }}
      >
        <div ref={panelRef} className="pb-6 pr-10">
          <p className="font-sans text-sm text-light/55 leading-relaxed">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
});
FAQItem.displayName = 'FAQItem';

/* ── FAQ section ───────────────────────────────────────────── */
const FAQ = memo(() => {
  const [openId, setOpenId] = useState(null);

  const handleToggle = useCallback((id) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  /* Keyboard: arrow keys navigate between items */
  const handleKeyDown = useCallback(
    (e, idx) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = FAQ_ITEMS[idx + 1];
        if (next) document.getElementById(`faq-btn-${next.id}`)?.focus();
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = FAQ_ITEMS[idx - 1];
        if (prev) document.getElementById(`faq-btn-${prev.id}`)?.focus();
      }
    },
    []
  );

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-24 lg:py-32"
    >
      <div className="section-container">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20">
          {/* Left — sticky header */}
          <div className="reveal lg:sticky lg:top-28 lg:self-start">
            <span className="section-label mb-5 inline-flex">FAQ</span>
            <h2 id="faq-heading" className="heading-section text-3xl sm:text-4xl text-light mt-4 mb-5">
              Frequently Asked<br />Questions
            </h2>
            <p className="font-sans text-sm text-light/50 leading-relaxed mb-8">
              Can't find the answer you're looking for? Reach out to our support team
              and we'll get back to you within 2 business hours.
            </p>
            <a
              href="mailto:support@nextgen-ai.io"
              className="btn-outline text-sm px-5 py-2.5"
            >
              Contact Support
            </a>
          </div>

          {/* Right — accordion */}
          <div
            className="reveal reveal-delay-1 card border-gradient px-6 divide-y-0"
            role="list"
            aria-label="Frequently asked questions"
          >
            {FAQ_ITEMS.map((item, idx) => (
              <div
                key={item.id}
                role="listitem"
                onKeyDown={(e) => handleKeyDown(e, idx)}
              >
                <FAQItem
                  item={item}
                  isOpen={openId === item.id}
                  onToggle={() => handleToggle(item.id)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

FAQ.displayName = 'FAQ';
export default FAQ;
