import { numberToBangla } from './numberToBangla';

/**
 * Generates a unique deed serial number.
 * Format: ISM-YYYY-XXX (e.g. ISM-2024-001)
 * @param {number} [serial=1] - The sequential serial number
 * @param {number} [year]     - The year (defaults to current year)
 * @returns {string}
 */
export function generateDeedNumber(serial = 1, year = new Date().getFullYear()) {
  const paddedSerial = String(serial).padStart(3, '0');
  return `ISM-${year}-${paddedSerial}`;
}

/**
 * Generates a deed number with Bangla digits.
 * @param {number} [serial=1]
 * @param {number} [year]
 * @returns {string}
 */
export function generateDeedNumberBn(serial = 1, year = new Date().getFullYear()) {
  const paddedSerial = String(serial).padStart(3, '0');
  return `ISM-${numberToBangla(year)}-${numberToBangla(paddedSerial)}`;
}
