# Agent final response (verbatim)

Implemented direct per-line discount calculation with a default of 0%, rounding each line using `Math.round` before summing. Preserved `currency` and avoided mutation; no framework or dependencies added.

Verification passed:

- `node --check task.mjs`
- 11 targeted assertions covering exports, legacy inputs, discount endpoints, rounding, individual-line rounding, zero values, and frozen inputs.
- 112,211 cases compared against an integer BigInt reference.

The test console label said “10 targeted assertions”; the script actually executed 11.
