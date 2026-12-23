export function formatINR(value: number): string {
  if (isNaN(value)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatLakhsCrores(value: number): string {
  if (isNaN(value) || value === 0) return '₹0';
  const absVal = Math.abs(value);
  
  if (absVal >= 10000000) {
    // 1 Crore = 1,00,00,000 (10 Million)
    const cr = (value / 10000000).toFixed(2).replace(/\.00$/, '');
    return `₹${cr} Cr`;
  } else if (absVal >= 100000) {
    // 1 Lakh = 1,00,000 (100 Thousand)
    const lakh = (value / 100000).toFixed(2).replace(/\.00$/, '');
    return `₹${lakh} Lakhs`;
  } else if (absVal >= 1000) {
    const k = (value / 1000).toFixed(1).replace(/\.0$/, '');
    return `₹${k}K`;
  }
  
  return formatINR(value);
}

export function formatIndianFullWithCompact(value: number): string {
  const full = formatINR(value);
  if (Math.abs(value) >= 100000) {
    const compact = formatLakhsCrores(value);
    return `${full} (${compact})`;
  }
  return full;
}
