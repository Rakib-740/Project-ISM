import { numberToBangla } from './numberToBangla';

/**
 * Formats a BDT amount as a localized currency string.
 * @param {number} amount - Amount in BDT
 * @param {boolean} [banglaDigits=false] - If true, returns Bangla digits
 * @returns {string}
 */
export function formatCurrency(amount, banglaDigits = false) {
  if (amount === null || amount === undefined) return '';
  const formatted = new Intl.NumberFormat('en-BD').format(amount);
  return banglaDigits ? numberToBangla(formatted) : formatted;
}
