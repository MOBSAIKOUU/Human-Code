export function shippingCharge(order) {
  if (order.cancelled) return 0;
  if (order.delivery === 'collection') return 0;

  if (order.destination === 'domestic') {
    return order.subtotalCents < 5000 ? 500 : 0;
  }

  return 1500 + (order.express ? 200 : 0);
}
