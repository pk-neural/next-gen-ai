/**
 * useCurrency — Reactive hook for currency + billing cycle state.
 * Designed so ONLY the Pricing component re-renders on change.
 */
import { useState, useCallback } from 'react';
import { CURRENCIES } from '../data/pricingMatrix';

export function useCurrency() {
  const [currency, setCurrency]   = useState('USD');
  const [cycle, setCycle]         = useState('monthly'); // 'monthly' | 'annual'

  const toggleCycle = useCallback(() => {
    setCycle((c) => (c === 'monthly' ? 'annual' : 'monthly'));
  }, []);

  const handleCurrency = useCallback((code) => {
    if (CURRENCIES[code]) setCurrency(code);
  }, []);

  const isAnnual = cycle === 'annual';

  return {
    currency,
    cycle,
    isAnnual,
    setCurrency: handleCurrency,
    toggleCycle,
    currencyList: Object.values(CURRENCIES),
  };
}
