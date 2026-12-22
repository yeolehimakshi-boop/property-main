/**
 * Formats currency amounts neatly in INR (Cr / Lakh) or standard Intl currency notation.
 */
export function formatCurrency(amount, currency = 'INR', unit = 'total') {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) return 'Price on request';

  let formatted = '';
  if (currency === 'INR') {
    if (unit === 'total' && num >= 10000000) {
      const cr = num / 10000000;
      formatted = `₹${trimDecimals(cr)} Cr`;
    } else if (unit === 'total' && num >= 100000) {
      const lakh = num / 100000;
      formatted = `₹${trimDecimals(lakh)} L`;
    } else {
      formatted = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(num);
    }
  } else {
    formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(num);
  }

  if (unit === 'per_month') return `${formatted} / mo`;
  if (unit === 'per_sqft') return `${formatted} / sq.ft`;
  return formatted;
}

export function formatExactCurrency(amount, currency = 'INR') {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) return '—';
  return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(num);
}

function trimDecimals(value) {
  return value % 1 === 0 ? value.toFixed(0) : value.toFixed(2).replace(/\.?0+$/, '');
}
