export const currency = 'PHP';

export function totalCharge(lines) {
  return lines.reduce((total, line) => {
    const lineCents = line.unitCents * line.quantity;
    const discountPercent = line.discountPercent ?? 0;
    const discountedCents = Math.round(lineCents * (100 - discountPercent) / 100);
    return total + discountedCents;
  }, 0);
}
