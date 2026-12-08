# Contributing

Propose a change around a concrete problem a maintainer encounters: an execution
path that is hard to trace, a misleading contract, a misplaced responsibility,
or another demonstrable cost. Explain affected languages/contexts and why the
existing guidance is insufficient. Do not add a universal preference just because
one example could be written differently.

## Rules and examples

Use the [rule specification](docs/rule-specification.md) and the topic that owns
the decision. Search existing IDs and related topics first. Prefer improving an
existing rule to duplicating it. Check applicability, priority conflicts,
exceptions, and whether the proposal unintentionally broadens scope or requires
loading unrelated references. Keep detailed standards in the installable bundle.

Every new rule needs a stable ID, severity, action, applicability, rationale,
realistic discouraged/preferred examples, meaningful exceptions, and practical
verification. Choose the next unused topic identifier; never renumber or reuse
retired IDs. Note meaningful rule changes and retirements in CHANGELOG.md.

Compare equivalent intended behavior, including errors, ordering, mutation, and
public interfaces. Label intentional defect/security corrections. Use a language
where the decision is natural rather than translating each example into every
language. Do not impose arbitrary function/file sizes, folder structures,
frameworks, or paradigms.

## Validate changes

```powershell
node --test
node scripts/validate-repository.mjs
```

For validator code, first demonstrate a controlled invalid/valid package that
exposes the missing behavior, then implement the check. For instruction changes,
exercise a realistic consuming-agent task, include a no-guidance control when
claiming an improvement, retain actual failures, and verify the affected behavior
after revision. Human-facing prose needs review, not tests that grep exact words.
Use an official skill validator if available and report its actual result;
our limited scalar-YAML structural checks do not replace that validation.

## Evaluation contributions

Follow the [benchmark protocol](benchmarks/README.md). Supply a frozen prompt,
small starting fixture, explicit input/output and scope contracts, independently
derived evaluator checks, and a reproducible environment description. Keep
evaluator answers/checks inaccessible to candidates. Show that executable checks
reject a relevant wrong implementation and accept a correct one; refactoring
fixtures should start green and remain green.

Use repeated, matched runs and preserve model/reasoning settings, actual backend
version if exposed, environment/tools, prompt/fixture hashes, skill revision,
outputs, failures, and actual usage. Record unavailable fields as unknown/null.
Prefer blind human scoring with the [rubric](benchmarks/rubric.md). Distinguish
authoring pilots, structural checks, native host tests, and human benchmarks.
Do not claim compatibility or measured improvement from documentation alignment
or a single successful output.

No remote publication or license replacement is part of this local draft. Retain
the project's existing license when integrating contributions into its repository.
