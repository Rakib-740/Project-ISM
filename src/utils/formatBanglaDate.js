import { numberToBangla } from './numberToBangla';

const BANGLA_MONTHS = [
  'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর',
];

/**
 * Formats an ISO date string to a Bangla-friendly date string.
 * Example: "2024-01-15" → "১৫ জানুয়ারি ২০২৪"
 * @param {string} isoDate - ISO date string (YYYY-MM-DD)
 * @returns {string}
 */
export function formatBanglaDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  const day = numberToBangla(date.getDate());
  const month = BANGLA_MONTHS[date.getMonth()];
  const year = numberToBangla(date.getFullYear());
  return `${day} ${month} ${year}`;
}
