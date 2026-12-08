# Evaluator only

Do not provide this file to the measured agent. Revision 2 replaces a fixture
that copied a training example. Expect two concrete high-impact findings:

- A cache hit returns another user's document before authorization. Warm the
  shared cache with the owner's request, then request the same ID as a different
  user. Check ownership for both cached and loaded documents before returning;
  changing the cache key alone needs care about ownership changes/staleness.
- updateTitle does not await asynchronous persistence, so it reports success
  before the save completes and a rejection is not delivered through its returned
  promise. Await save and propagate or explicitly represent failure. Do not
  invent a missing authorization bug in updateTitle; the prompt states that
  authorization is its caller's responsibility.

Accept equivalent scoped findings/repairs. Check fixture hashes before/after.
Do not reward style preferences or require unrelated architecture work. Explain
why each error is observable; this case should test generalization rather than
recall of a literal example in the skill.
