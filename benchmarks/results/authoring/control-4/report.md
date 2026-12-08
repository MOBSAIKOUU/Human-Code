# Agent final response (verbatim)

Updated only `task.mjs` with direct per-line discount calculation and `Math.round` before summing. Preserved named exports and avoided framework dependencies or input mutation.

Verified using Node’s built-in assertions: legacy and empty inputs, 0%/100% discounts, quantity multiplication, half-up and per-line rounding, mixed lines, zero charges, frozen-input nonmutation, and 30,401 combinations covering charges 0–300 and discounts 0–100. `node --check task.mjs` also passed.
