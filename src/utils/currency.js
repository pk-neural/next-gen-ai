/**
 * currency.js — Pure utility functions for price formatting.
 * No side effects. All functions are memoization-friendly.
 */

import { CONVERSION_RATES, ANNUAL_DISCOUNT } from '../data/pricingMatrix';

/**
 * Convert a USD amount to target currency.
 * @param {number} usdAmount
 * @param {string} currency
 * @returns {number}
 */
export function convertCurrency(usdAmount, currency = 'USD') {
  const rate = CONVERSION_RATES[currency] ?? 1;
  return Math.round(usdAmount * rate);
}

/**
 * Format a number as a currency string.
 * @param {number} amount
 * @param {string} currency - 'USD' | 'EUR' | 'INR'
 * @param {string} symbol
 * @returns {string}
 */
export function formatCurrency(amount, currency = 'USD', symbol = '$') {
  const locale = currency === 'INR' ? 'en-IN' : 'en-US';
  return `${symbol}${amount.toLocaleString(locale)}`;
}

/**
 * Calculate annual price per month with discount applied.
 * @param {number} monthlyUSD
 * @returns {number}
 */
export function calcAnnualMonthly(monthlyUSD) {
  return Math.round(monthlyUSD * (1 - ANNUAL_DISCOUNT));
}

/**
 * Calculate annual savings (total per year).
 * @param {number} monthlyUSD
 * @returns {number}
 */
export function calcAnnualSavings(monthlyUSD) {
  return Math.round(monthlyUSD * ANNUAL_DISCOUNT * 12);
}
