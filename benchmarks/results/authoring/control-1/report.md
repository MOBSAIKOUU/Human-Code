# Agent final response (verbatim)

Implemented direct per-line discount calculation, defaulting missing discounts to 0 and rounding each line with `Math.round` before summing. Preserved exports and avoided mutation; no framework or dependencies added.

Verified with Node’s strict assertions: existing exports, legacy inputs, empty input, 0%/100% discounts, rounding below/at/above halves, per-line rounding, zero values, and frozen inputs. All 112,211 combinations of unit cents 0–100, quantity 0–10, and discounts 0–100 matched a BigInt integer oracle.
