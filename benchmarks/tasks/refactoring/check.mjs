import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const { shippingCharge } = await import(pathToFileURL(resolve(process.argv[2], 'task.mjs')));
for (const [order, expected] of [
  [{ cancelled: true, delivery: 'courier', destination: 'international', express: true, subtotalCents: 1 }, 0],
  [{ cancelled: false, delivery: 'collection', destination: 'international', express: true, subtotalCents: 1 }, 0],
  [{ delivery: 'courier', destination: 'domestic', subtotalCents: 4999 }, 500],
  [{ delivery: 'courier', destination: 'domestic', subtotalCents: 5000 }, 0],
  [{ delivery: 'courier', destination: 'domestic', subtotalCents: 5001 }, 0],
  [{ delivery: 'courier', destination: 'international', express: false }, 1500],
  [{ delivery: 'courier', destination: 'international', express: true }, 1700],
]) {
  const before = structuredClone(order);
  assert.equal(shippingCharge(order), expected);
  assert.deepEqual(order, before);
}
console.log('PASS refactoring');
