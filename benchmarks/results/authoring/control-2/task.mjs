export const currency = 'PHP';

export function totalCharge(lines) {
  return lines.reduce((total, line) => {
    const discountPercent = line.discountPercent ?? 0;
    const lineCharge = line.unitCents * line.quantity;
    return total + Math.round(lineCharge * (100 - discountPercent) / 100);
  }, 0);
}
