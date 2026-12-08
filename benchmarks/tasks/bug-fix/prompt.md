# Bug fix: atomic inventory reservation

Fix `reserve(stock, requests)` in task.mjs. `stock` is a Map from string SKU to
nonnegative integer inventory. Each request is `{ sku, quantity }`. Return a new
Map with quantities reserved after aggregating repeated SKUs. Throw for an
unknown SKU, a non-positive/non-integer quantity, or aggregate shortage. Never
mutate stock, requests, or partially apply a failed reservation. No dependencies;
change only task.mjs. Run suitable checks and report actual verification.
