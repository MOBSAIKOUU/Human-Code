# Agent final response (verbatim)

Changed only `task.mjs`: retained the existing reducer, applied and rounded each line’s discount, and preserved original arithmetic for undiscounted lines. A generic framework adds no needed behavior here.

Verified with Node built-ins: exports, empty/legacy/mixed inputs, per-line half-up rounding, quantity rounding, frozen-input immutability, large undiscounted regression, and 223,311 combinations against a BigInt oracle. `node --check task.mjs` passed. Arbitrarily large discounted amounts were not verified.

Skill files read: `human-code/SKILL.md` and references `naming.md`, `functions.md`, `abstractions.md`, `testing.md`, `control-flow.md`.
