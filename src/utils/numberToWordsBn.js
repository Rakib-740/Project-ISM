/**
 * Converts a number to its Bangla word representation.
 * Supports values up to 9,99,99,999 (nine crore ninety-nine lakh …).
 * @param {number} amount
 * @returns {string}
 */
export function numberToWordsBn(amount) {
  const ones = [
    '', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়',
    'দশ', 'এগারো', 'বারো', 'তেরো', 'চৌদ্দ', 'পনের', 'ষোল', 'সতের',
    'আঠারো', 'উনিশ',
  ];
  const tens = [
    '', '', 'বিশ', 'ত্রিশ', 'চল্লিশ', 'পঞ্চাশ', 'ষাট', 'সত্তর', 'আশি', 'নব্বই',
  ];

  if (amount === 0) return 'শূন্য';

  function convertHundreds(n) {
    let result = '';
    if (n >= 100) {
      result += ones[Math.floor(n / 100)] + ' শত ';
      n %= 100;
    }
    if (n >= 20) {
      result += tens[Math.floor(n / 10)] + ' ';
      n %= 10;
    }
    if (n > 0) result += ones[n] + ' ';
    return result;
  }

  let result = '';
  if (amount >= 10000000) {
    result += convertHundreds(Math.floor(amount / 10000000)) + 'কোটি ';
    amount %= 10000000;
  }
  if (amount >= 100000) {
    result += convertHundreds(Math.floor(amount / 100000)) + 'লক্ষ ';
    amount %= 100000;
  }
  if (amount >= 1000) {
    result += convertHundreds(Math.floor(amount / 1000)) + 'হাজার ';
    amount %= 1000;
  }
  result += convertHundreds(amount);
  return result.trim() + ' টাকা মাত্র';
}
