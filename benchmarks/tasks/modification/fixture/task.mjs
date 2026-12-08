export const currency = 'PHP';

export function totalCharge(lines) {
  return lines.reduce((total, line) => total + line.unitCents * line.quantity, 0);
}
