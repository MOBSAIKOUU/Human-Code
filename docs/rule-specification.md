# Rule specification

Engineering standards are defined only in the installable skill's
[reference files](../skills/human-code/references/). This document specifies their
format and maintenance contract, not a second set of engineering rules.

Use stable identifiers with a topic prefix and a three-digit sequence: NAM
(naming), CTL (control flow), FUN (functions), ABS (abstractions), ORG
(organization), DOC (documentation), DEP (dependencies), ERR (error handling),
TST (testing), SEC (security), PER (performance), REF (refactoring), REV (review).
Do not renumber existing rules or reuse retired identifiers. Record retirements
in the changelog with the replacement or reason; preserve useful migration links.

Each rule uses this structure:

```markdown
<a id="abs-001"></a>
## ABS-001 — A concrete decision

Severity: SHOULD

### Rule
Actionable behavior, with language idioms respected.
### Applicability
The responsibilities and observable conditions that trigger it.
### Rationale
Engineering benefit and relevant readability dimensions.
### Discouraged Example
A realistic implementation illustrating the problem.
### Preferred Example
A proportionate alternative with equivalent intended behavior.
### Exceptions
Observable circumstances justifying a different choice.
### Verification
A practical way to check behavior and the engineering decision.
```

Use SHOULD for a preference unless a justified exception exists; MUST for a
requirement in its applicable scope; MUST NOT for a prohibited action in scope;
MAY for a context-dependent option. Strict requirements need a concrete reason.
Exceptions cannot waive correctness, security, data integrity, or required
performance. The coordinator's priority order resolves competing preferences.

Keep applicability and verification specific enough to use during real work.
Do not impose numerical function/file limits, universal layouts, paradigms, or
style choices. Examples should preserve observable behavior; label any intended
bug/security correction explicitly. Concision does not excuse an example that
silently changes error, ordering, mutation, or public-interface semantics.

Cross-topic mentions link to the canonical rule ID instead of redefining it.
Document ownership boundaries and check for overlap before adding a rule. Stable
explicit anchors allow title changes without breaking rule links.

Run `node scripts/validate-repository.mjs` for repository-specific structure and
link checks. Its scalar-YAML checks cover this repository's emitted format;
they are not full YAML or official Agent Skills validation. Structural checks
cannot establish semantic rule quality, discoverability, or runtime compliance.
