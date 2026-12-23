/** 171000 -> ₹1,71,000 */
export const inr = (n) => {
  const s = String(Math.round(n));
  if (s.length <= 3) return '\u20b9' + s;
  let h = s.slice(0, -3),
    p = [];
  while (h.length > 2) {
    p.unshift(h.slice(-2));
    h = h.slice(0, -2);
  }
  if (h) p.unshift(h);
  return '\u20b9' + p.concat(s.slice(-3)).join(',');
};
export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** 2027-02-14 -> 14 Feb 2027 */
export const shortDate = (iso) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return d + ' ' + MONTHS[m - 1].slice(0, 3) + ' ' + y;
};
