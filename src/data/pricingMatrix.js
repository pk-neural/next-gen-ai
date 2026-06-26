/**
 * Pricing Matrix — single source of truth for all plan pricing.
 * Currency switching and billing cycle toggling read from this file only.
 * Annual discount is calculated programmatically (20% off).
 */

export const ANNUAL_DISCOUNT = 0.20; // 20% off annually

export const CURRENCIES = {
  USD: { symbol: '$', code: 'USD', label: 'USD' },
  EUR: { symbol: '€', code: 'EUR', label: 'EUR' },
  INR: { symbol: '₹', code: 'INR', label: 'INR' },
};

// Base monthly prices in USD
const BASE_PRICES_USD = {
  starter: 29,
  pro: 79,
  enterprise: 249,
};

// Conversion rates relative to USD
const CONVERSION_RATES = {
  USD: 1,
  EUR: 0.92,
  INR: 83.5,
};

/**
 * Calculate price given plan, currency and billing cycle.
 * @param {string} plan - 'starter' | 'pro' | 'enterprise'
 * @param {string} currency - 'USD' | 'EUR' | 'INR'
 * @param {'monthly'|'annual'} cycle
 * @returns {{ monthly: number, display: string, annual: number, savings: string }}
 */
export const calculatePrice = (plan, currency = 'USD', cycle = 'monthly') => {
  const baseUSD = BASE_PRICES_USD[plan];
  const rate = CONVERSION_RATES[currency] ?? 1;
  const sym = CURRENCIES[currency].symbol;

  const monthlyUSD = baseUSD;
  const annualUSD = baseUSD * (1 - ANNUAL_DISCOUNT);

  const monthly = Math.round(monthlyUSD * rate);
  const annual = Math.round(annualUSD * rate);
  const savings = Math.round(monthlyUSD * ANNUAL_DISCOUNT * 12 * rate);

  const price = cycle === 'annual' ? annual : monthly;
  const display = currency === 'INR'
    ? `${sym}${price.toLocaleString('en-IN')}`
    : `${sym}${price.toLocaleString('en-US')}`;

  const savingsDisplay = currency === 'INR'
    ? `${sym}${savings.toLocaleString('en-IN')}`
    : `${sym}${savings.toLocaleString('en-US')}`;

  return { price, display, monthly, annual, savingsDisplay };
};

// Static plan metadata (non-price data)
export const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Perfect for small teams getting started with AI automation.',
    badge: null,
    cta: 'Get Started',
    ctaVariant: 'outline',
    features: [
      '5 AI Agents',
      '10,000 API calls / month',
      'Basic Analytics Dashboard',
      'Email Support',
      '3 Workflow Automations',
      'Community Access',
    ],
    notIncluded: [
      'Custom Integrations',
      'SSO & Advanced Security',
      'Dedicated Account Manager',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For growing teams that need advanced AI and automation.',
    badge: 'Most Popular',
    cta: 'Start Free Trial',
    ctaVariant: 'primary',
    features: [
      '50 AI Agents',
      '500,000 API calls / month',
      'Advanced Analytics & Insights',
      'Priority Support',
      'Unlimited Workflow Automations',
      'Custom Integrations',
      'Team Collaboration',
      'API Access',
    ],
    notIncluded: [
      'SSO & Advanced Security',
      'Dedicated Account Manager',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Full-scale AI infrastructure for large organizations.',
    badge: null,
    cta: 'Contact Sales',
    ctaVariant: 'outline',
    features: [
      'Unlimited AI Agents',
      'Unlimited API calls',
      'Enterprise Analytics Suite',
      '24/7 Dedicated Support',
      'Unlimited Workflow Automations',
      'Custom Integrations',
      'SSO & Advanced Security',
      'Dedicated Account Manager',
      'SLA Guarantee',
      'On-premise Deployment',
    ],
    notIncluded: [],
  },
];
