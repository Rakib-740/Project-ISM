/**
 * Converts English digits to Bangla digits.
 * @param {string|number} value
 * @returns {string}
 */
export function numberToBangla(value) {
  const englishToBangla = {
    '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
    '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯',
  };
  return String(value).replace(/[0-9]/g, (d) => englishToBangla[d]);
}
