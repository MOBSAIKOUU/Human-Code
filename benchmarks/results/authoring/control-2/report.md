# Agent final response (verbatim)

Changed only `control-2/task.mjs`. Used direct per-line discount calculation with `Math.round`, defaulting omitted discounts to zero; preserved named exports and avoided mutation or dependencies.

Verification: Node built-in `assert/strict` passed 11 explicit charge cases, currency-export and frozen-input immutability checks, plus 112,211 cases covering unit prices 0–100, quantities 0–10, and discounts 0–100 against a BigInt rounding oracle. Command exited 0.
