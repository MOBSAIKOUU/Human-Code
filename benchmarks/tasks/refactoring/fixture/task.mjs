export function shippingCharge(order) {
  let charge;
  if (!order.cancelled) {
    if (order.delivery !== 'collection') {
      if (order.destination === 'domestic') {
        if (order.subtotalCents < 5000) charge = 500;
        else charge = 0;
      } else {
        charge = 1500;
        if (order.express) charge += 200;
      }
    } else charge = 0;
  } else charge = 0;
  return charge;
}
