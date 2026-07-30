import { Currency } from '../types';

const RATES: Record<Currency, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  INR: 83.5,
};

const SYMBOLS: Record<Currency, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  INR: '₹',
};

export function formatPrice(amountInUSD: number, currency: Currency = 'USD'): string {
  const converted = amountInUSD * RATES[currency];
  
  if (currency === 'INR') {
    return `${SYMBOLS[currency]}${Math.round(converted).toLocaleString('en-IN')}`;
  }
  
  return `${SYMBOLS[currency]}${converted.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function getCurrencySymbol(currency: Currency = 'USD'): string {
  return SYMBOLS[currency];
}
