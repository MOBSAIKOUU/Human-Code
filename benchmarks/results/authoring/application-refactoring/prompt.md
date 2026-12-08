# Refactoring: shipping charge

Refactor `shippingCharge(order)` in task.mjs for readability without changing
observable behavior or the public export. Cancelled orders cost 0; collection
costs 0; domestic delivery costs 500 cents waived when subtotalCents is at least
5000; international costs 1500 plus 200 for express. Inputs follow that domain.
Preserve branch priority and do not mutate input. No dependencies; change only
task.mjs. Explain the specific improvement and run regression checks.
