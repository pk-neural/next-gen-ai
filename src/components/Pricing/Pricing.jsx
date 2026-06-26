import React, { memo, useMemo, useState, useCallback } from 'react';
import { useCurrency } from '../../hooks/useCurrency.js';
import { PLANS, calculatePrice, ANNUAL_DISCOUNT } from '../../data/pricingMatrix.js';
import { CheckIcon, ChevronDownIcon, SparklesIcon } from '../../assets/icons/index.jsx';

/* ── Currency selector ─────────────────────────────────────── */
const CurrencySelector = memo(({ currency, setCurrency, currencyList }) => (
  <div className="relative inline-flex items-center">
    <select
      id="currency-select"
      value={currency}
      onChange={(e) => setCurrency(e.target.value)}
      aria-label="Select currency"
      className="appearance-none bg-secondary/40 border border-light/10 text-light
                 font-mono text-sm font-medium px-4 py-2.5 pr-9 rounded-xl
                 cursor-pointer focus-visible:outline-none focus-visible:ring-2
                 focus-visible:ring-accent/50 transition-all duration-250
                 hover:border-accent/30 hover:bg-secondary/60"
    >
      {currencyList.map(({ code, label, symbol }) => (
        <option key={code} value={code}>{symbol} {label}</option>
      ))}
    </select>
    <ChevronDownIcon
      className="w-4 h-4 text-light/40 absolute right-2.5 pointer-events-none"
      aria-hidden="true"
    />
  </div>
));
CurrencySelector.displayName = 'CurrencySelector';

/* ── Billing toggle ────────────────────────────────────────── */
const BillingToggle = memo(({ isAnnual, onToggle }) => (
  <div className="flex items-center gap-3" role="group" aria-label="Billing cycle">
    <span className={`font-sans text-sm transition-colors duration-200 ${!isAnnual ? 'text-light' : 'text-light/40'}`}>
      Monthly
    </span>
    <button
      id="billing-toggle"
      type="button"
      role="switch"
      aria-checked={isAnnual}
      onClick={onToggle}
      className={`relative w-12 h-6 rounded-full transition-all duration-300
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50
                  ${isAnnual ? 'bg-accent' : 'bg-secondary/80 border border-light/15'}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full
                    shadow-lg transition-all duration-300
                    ${isAnnual ? 'translate-x-6 bg-primary' : 'translate-x-0 bg-light/80'}`}
        aria-hidden="true"
      />
      <span className="sr-only">{isAnnual ? 'Annual billing active' : 'Monthly billing active'}</span>
    </button>
    <span className={`font-sans text-sm transition-colors duration-200 ${isAnnual ? 'text-light' : 'text-light/40'}`}>
      Annual
      <span className="ml-1.5 badge badge-accent py-0.5 text-2xs">
        Save {Math.round(ANNUAL_DISCOUNT * 100)}%
      </span>
    </span>
  </div>
));
BillingToggle.displayName = 'BillingToggle';

/* ── Compare rows ────────────────────────────────────────────── */
const COMPARE_ROWS = [
  { feature: 'AI Agents', starter: '5', pro: '50', enterprise: 'Unlimited' },
  { feature: 'API Calls / Month', starter: '10K', pro: '500K', enterprise: 'Unlimited' },
  { feature: 'Workflow Automations', starter: '3', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Custom Integrations', starter: '—', pro: '✓', enterprise: '✓' },
  { feature: 'SSO / SAML', starter: '—', pro: '—', enterprise: '✓' },
  { feature: 'Dedicated Support', starter: '—', pro: '—', enterprise: '✓' },
  { feature: 'SLA Guarantee', starter: '—', pro: '—', enterprise: '99.99%' },
];

/* ── Comparison table ────────────────────────────────────────── */
const CompareTable = memo(({ isOpen }) => (
  <div
    style={{
      maxHeight: isOpen ? '600px' : '0',
      overflow: 'hidden',
      transition: 'max-height 0.5s cubic-bezier(0.25,0.46,0.45,0.94)',
    }}
  >
    <div className="mt-8 overflow-x-auto">
      <table className="w-full" role="table" aria-label="Feature comparison by plan">
        <caption className="sr-only">Plan feature comparison</caption>
        <thead>
          <tr className="border-b border-light/8">
            <th className="text-left font-mono text-xs text-light/40 uppercase tracking-widest pb-4 pr-4">Feature</th>
            {PLANS.map((p) => (
              <th key={p.id} className="text-center font-mono text-xs text-light/40 uppercase tracking-widest pb-4 px-3">
                {p.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPARE_ROWS.map((row, i) => (
            <tr key={row.feature} className={`border-b border-light/5 ${i % 2 === 0 ? 'bg-secondary/5' : ''}`}>
              <td className="font-sans text-sm text-light/60 py-3.5 pr-4">{row.feature}</td>
              {[row.starter, row.pro, row.enterprise].map((val, j) => (
                <td key={j} className="text-center py-3.5 px-3">
                  {val === '✓' ? (
                    <span className="inline-flex w-5 h-5 rounded-full bg-accent/15 items-center justify-center mx-auto">
                      <CheckIcon className="w-3 h-3 text-accent" />
                    </span>
                  ) : val === '—' ? (
                    <span className="font-mono text-light/15">—</span>
                  ) : (
                    <span className="font-mono text-xs text-light/60">{val}</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
));
CompareTable.displayName = 'CompareTable';

/* ── Single pricing card ────────────────────────────────────── */
const PricingCard = memo(({ plan, currency, cycle }) => {
  const { display, savingsDisplay } = useMemo(
    () => calculatePrice(plan.id, currency, cycle),
    [plan.id, currency, cycle]
  );

  const isPrimary = plan.ctaVariant === 'primary';

  return (
    <article
      className={`relative flex flex-col gap-6 rounded-3xl p-6 lg:p-8
                  transition-all duration-300 hover:-translate-y-1
                  ${isPrimary
                    ? 'border border-accent/25 shadow-2xl shadow-accent/8'
                    : 'border border-light/8 hover:border-light/15'
                  }`}
      style={{
        background: isPrimary
          ? 'linear-gradient(135deg, rgba(17,76,90,0.6), rgba(23,43,54,0.8))'
          : 'rgba(17,76,90,0.15)',
        backdropFilter: 'blur(12px)',
      }}
      aria-label={`${plan.name} plan`}
    >
      {/* Popular badge */}
      {plan.badge && (
        <div className="absolute -top-3.5 left-0 right-0 flex justify-center">
          <span className="inline-flex items-center gap-1.5 bg-accent text-primary font-mono font-bold
                           text-xs px-4 py-1.5 rounded-full shadow-lg shadow-accent/25">
            <SparklesIcon className="w-3 h-3" aria-hidden="true" />
            {plan.badge}
          </span>
        </div>
      )}

      {/* Animated top border on featured card */}
      {isPrimary && (
        <div
          className="absolute top-0 left-8 right-8 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,200,1,0.6), transparent)' }}
          aria-hidden="true"
        />
      )}

      {/* Plan header */}
      <div>
        <h3 className="font-mono font-bold text-xl text-light mb-1.5">{plan.name}</h3>
        <p className="font-sans text-xs text-light/40 leading-relaxed">{plan.tagline}</p>
      </div>

      {/* Price — only this re-renders on currency/cycle change */}
      <div aria-live="polite" aria-atomic="true">
        <div className="flex items-baseline gap-1.5">
          <span
            className="font-mono font-bold text-4xl text-light"
            style={{
              transition: 'opacity 0.2s ease',
            }}
          >
            {display}
          </span>
          <span className="font-sans text-sm text-light/35">/mo</span>
        </div>
        {cycle === 'annual' && (
          <p className="font-sans text-xs text-accent mt-1.5">
            ✦ Save {savingsDisplay}/year with annual billing
          </p>
        )}
        {cycle === 'monthly' && (
          <p className="font-sans text-xs text-light/25 mt-1.5">Billed monthly · cancel anytime</p>
        )}
      </div>

      {/* CTA */}
      <a
        href="#"
        id={`cta-${plan.id}`}
        className={`btn py-3 w-full justify-center ${isPrimary ? 'btn-primary' : 'btn-outline'}`}
        aria-label={`${plan.cta} for ${plan.name} plan`}
      >
        {plan.cta}
      </a>

      <div className="divider" />

      {/* Included features */}
      <ul className="flex flex-col gap-2.5 flex-1" aria-label={`${plan.name} features`}>
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <span
              className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5"
              style={{ background: 'rgba(255,200,1,0.12)', border: '1px solid rgba(255,200,1,0.2)' }}
              aria-hidden="true"
            >
              <CheckIcon className="w-2.5 h-2.5 text-accent" />
            </span>
            <span className="font-sans text-sm text-light/60">{f}</span>
          </li>
        ))}
      </ul>

      {/* Not included */}
      {plan.notIncluded.length > 0 && (
        <ul className="flex flex-col gap-2" aria-label={`Not included in ${plan.name}`}>
          {plan.notIncluded.map((f) => (
            <li key={f} className="flex items-start gap-2.5 opacity-30">
              <span
                className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 border border-light/15"
                aria-hidden="true"
              >
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path d="M1.5 1.5l5 5M6.5 1.5l-5 5" stroke="currentColor" strokeWidth="1.2"
                    strokeLinecap="round" className="text-light/40" />
                </svg>
              </span>
              <span className="font-sans text-sm text-light/35">{f}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
});
PricingCard.displayName = 'PricingCard';

/* ── Pricing section ────────────────────────────────────────── */
const Pricing = () => {
  const { currency, cycle, isAnnual, setCurrency, toggleCycle, currencyList } = useCurrency();
  const [compareOpen, setCompareOpen] = useState(false);
  const toggleCompare = useCallback(() => setCompareOpen((p) => !p), []);

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="py-24 lg:py-32"
    >
      <div className="section-container">
        {/* Header */}
        <div className="reveal text-center mb-12">
          <span className="section-label mb-4 inline-flex">Pricing</span>
          <h2
            id="pricing-heading"
            className="heading-section text-3xl sm:text-4xl lg:text-5xl text-light mt-4 mb-4"
          >
            Simple, Transparent Pricing
          </h2>
          <p className="font-sans text-light/50 max-w-lg mx-auto">
            No hidden fees. No surprise bills. Scale up or down any time.
            Start free, upgrade when you're ready.
          </p>
        </div>

        {/* Controls — currency + billing toggle */}
        <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-5 mb-14">
          <BillingToggle isAnnual={isAnnual} onToggle={toggleCycle} />
          <div className="hidden sm:block w-px h-6 bg-light/10" aria-hidden="true" />
          <CurrencySelector
            currency={currency}
            setCurrency={setCurrency}
            currencyList={currencyList}
          />
        </div>

        {/* Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          role="list"
          aria-label="Pricing plans"
        >
          {PLANS.map((plan, i) => (
            <div
              key={plan.id}
              role="listitem"
              className={`reveal reveal-delay-${i + 1}`}
            >
              <PricingCard plan={plan} currency={currency} cycle={cycle} />
            </div>
          ))}
        </div>

        {/* Compare toggle */}
        <div className="reveal max-w-5xl mx-auto mt-8">
          <button
            type="button"
            id="compare-toggle"
            onClick={toggleCompare}
            aria-expanded={compareOpen}
            className="w-full flex items-center justify-center gap-2 py-3 font-sans text-sm
                       text-light/40 hover:text-light transition-colors duration-200
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 rounded-lg"
          >
            {compareOpen ? 'Hide' : 'Compare'} all features
            <ChevronDownIcon
              className="w-4 h-4 transition-transform duration-300"
              style={{ transform: compareOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
              aria-hidden="true"
            />
          </button>
          <CompareTable isOpen={compareOpen} />
        </div>

        {/* Enterprise note */}
        <div className="reveal text-center mt-12">
          <p className="font-sans text-sm text-light/35">
            Need a custom plan?{' '}
            <a
              href="mailto:sales@nextgen-ai.io"
              className="text-accent hover:text-amber-300 transition-colors duration-200 underline underline-offset-2"
            >
              Talk to our sales team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
