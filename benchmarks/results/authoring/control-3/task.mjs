export const currency = 'PHP';

export function totalCharge(lines) {
  return lines.reduce((total, line) => {
    const discountPercent = line.discountPercent ?? 0;
    const lineCharge = Math.round(
      (line.unitCents * line.quantity * (100 - discountPercent)) / 100,
    );
    return total + lineCharge;
  }, 0);
}
