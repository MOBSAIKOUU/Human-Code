export function reserve(stock, requests) {
  for (const { sku, quantity } of requests) {
    if (quantity > stock.get(sku)) throw new Error('Insufficient stock');
    stock.set(sku, stock.get(sku) - quantity);
  }
  return stock;
}
