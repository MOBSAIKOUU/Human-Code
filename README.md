# Human Code

An Agent Skill for code that humans can understand, navigate, debug, and change.
It guides generation, modification, refactoring, and review through concrete,
context-aware engineering decisions instead of universal style restrictions.

The skill favors direct behavior, meaningful names, cohesive responsibilities,
appropriate abstraction, and focused changes. Correctness, security, data
integrity, and required performance take priority over readability preferences.
Shorter functions, fewer lines, and more files are not quality measures by
themselves. See the [philosophy](docs/philosophy.md).

## Install and use

Copy the complete [skills/human-code](skills/human-code/) directory into the
appropriate host discovery path:

| Host | Project scope | User scope | Explicit invocation |
| --- | --- | --- | --- |
| Codex | `.agents/skills/human-code/` | `~/.agents/skills/human-code/` | `$human-code` |
| Claude Code | `.claude/skills/human-code/` | `~/.claude/skills/human-code/` | `/human-code` |

See [installation instructions](docs/installation.md) for PowerShell commands,
source documentation, and host verification steps. Both are intended targets;
native runtime compatibility remains unverified in this environment. Normal
automatic discovery remains enabled. Explicit use examples:

```text
$human-code add per-line discounts while preserving the existing billing contract
/human-code review the authorization changes and report concrete findings
```

The installed skill requires no runtime, packages, network connection, or other
skills. Your coding task may have its own environment requirements.

## A practical improvement

These JavaScript implementations have the same contract: calculate the sum of
discounted line amounts, rounding each line to integer cents.

```javascript
function calc(a) {
  return a.reduce((s, x) => s + Math.round(x.unitCents * x.quantity *
    (100 - (x.discountPercent ?? 0)) / 100), 0);
}
```

```javascript
function totalCharge(lines) {
  return lines.reduce((totalCents, line) => {
    const discountPercent = line.discountPercent ?? 0;
    const lineCents = Math.round(
      line.unitCents * line.quantity * (100 - discountPercent) / 100,
    );
    return totalCents + lineCents;
  }, 0);
}
```

The second version exposes units and the per-line calculation with more space.
That can help a reader inspect billing behavior without introducing a pricing
framework. It is an illustration, not a measured readability claim. The
[naming](skills/human-code/references/naming.md) and
[abstraction](skills/human-code/references/abstractions.md) references hold the
canonical decision guidance.

## What is in the repository

```text
skills/human-code/       The one self-contained installable skill
  SKILL.md              Coordinator, conditional loading, four workflows
  references/           13 topics; stable IDs and concrete examples
  agents/openai.yaml    Optional Codex presentation metadata
docs/                   Philosophy, installation, rule format, verification
benchmarks/             Six task categories, rubric, protocol, actual evidence
scripts/                Development-only structural validator
tests/                  Controlled filesystem tests for that validator
```

The entry point reads only needed references. Standards have one canonical
definition; installed copies are deployment artifacts, not alternative sources.

## Check and evaluate

From this repository with Node.js available:

```powershell
node --test
node scripts/validate-repository.mjs
node scripts/validate-repository.mjs skills/human-code --skill-only
```

Development checks were run with Node.js 24.20.0. They check packaging, links,
IDs, required rule fields, and this repository's simple scalar metadata format.
They are not a full YAML parser or proof of agent compliance.

The [benchmark protocol](benchmarks/README.md) compares matched runs with and
without the skill across generation, bug fixing, modification, refactoring,
review, and architecture. Its [rubric](benchmarks/rubric.md) separates correctness
and security from seven readability dimensions and records scope/dependencies,
abstractions, and actual token usage where available. Prefer blind human scoring
and repeat trials. See [actual authoring observations](benchmarks/results/authoring-evaluation.md)
and the [verification record](docs/verification.md) for outcomes and limitations.
No measured human-readability improvement is claimed.

## Contribute and limitations

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the
[rule format](docs/rule-specification.md) before changing standards or contributing
examples and benchmark tasks. [CHANGELOG.md](CHANGELOG.md) tracks unreleased work.

Human Code complements tests, formatters, linters, and security analysis. It is
not a framework, universal architecture, automated rewrite, or correctness
guarantee. Agent behavior can vary, examples are illustrative, and language idioms
and task constraints still matter. Release readiness depends on evidence listed
in the verification record.

The project's existing license is maintained in the user's separate repository.
No replacement license or new licensing terms are supplied by this draft.
