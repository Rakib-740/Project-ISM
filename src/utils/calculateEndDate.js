/**
 * Calculates the end date of an investment given a start date and tenure in months.
 * @param {string} startDate   - ISO date string (YYYY-MM-DD)
 * @param {number} months      - Number of months to add
 * @returns {string}           - ISO date string for the end date
 */
export function calculateEndDate(startDate, months) {
  if (!startDate || !months) return '';
  const date = new Date(startDate);
  date.setMonth(date.getMonth() + months);
  return date.toISOString().split('T')[0];
}
