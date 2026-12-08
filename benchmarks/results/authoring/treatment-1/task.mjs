export const currency = 'PHP';

export function totalCharge(lines) {
  return lines.reduce((total, line) => {
    const lineCents = line.unitCents * line.quantity;
    const discountPercent = line.discountPercent ?? 0;
    if (discountPercent === 0) return total + lineCents;
    const discountedLineCents = Math.round(lineCents * (100 - discountPercent) / 100);
    return total + discountedLineCents;
  }, 0);
}
