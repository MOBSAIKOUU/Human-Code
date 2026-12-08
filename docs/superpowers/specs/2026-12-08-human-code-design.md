# Human Code design

Date: 2026-12-08
Status: Approved by the user on 2026-12-08

## Intent

Build one open-source Agent Skill that helps coding agents generate, modify,
refactor, and review code that humans can understand and maintain. Reduce the
effort required to locate code, understand behavior, trace data, debug failures,
and make safe changes. Correctness, security, and required functionality remain
constraints on every readability improvement.

The [saved user specification](2026-12-08-human-code-requirements.md) is the
authoritative requirements baseline, with the approved naming and license
decisions recorded in its preface. This document resolves its implementation
shape; it does not replace its detailed coverage requirements.

## Confirmed decisions

- The project and display name are **Human Code**.
- The canonical skill identifier and directory name are `human-code`.
- Explicit invocation is `$human-code` in Codex and `/human-code` in Claude Code.
- Keep one installable skill, with detailed standards in its reference files.
- Support all languages through context-aware engineering guidance, while
  respecting language idioms and project conventions.
- Support generation, modification, refactoring, and review.
- Keep the universal core free of external dependencies.
- The user has already supplied a license in another repository. Do not select,
  replace, or infer license terms in this workspace.

## Current workspace

The local Human Code directory was empty and was not a Git repository at
inspection. No existing source, license, or project-specific AGENTS.md was found
in the workspace or its ancestor directories. The user's existing remote
repository has not been located or connected.

Prepare the project in this workspace. Do not create a remote repository,
publish, push, install the skill into user-level directories, or alter the
existing remote license as part of this design. A local Git repository may be
initialized after design approval. Keep this design uncommitted until then.

## Goals and constraints

- Preserve one canonical source for each engineering standard.
- Make reference selection explicit so agents read only relevant material.
- Supply concrete, actionable rules with stable identifiers and practical checks.
- Apply the seven readability dimensions from the specification:
  discoverability, comprehensibility, traceability, predictability, modifiability,
  locality, and consistency.
- Prefer focused changes and direct implementations over unsolicited
  restructuring, premature generalization, and unnecessary tooling.
- Document installation using current official sources.
- Distinguish structural validation, actual host compatibility tests, and measured
  readability outcomes in every claim.

The skill is not a linter, formatter, framework, universal folder convention,
automatic rewriting system, substitute for testing or security analysis, or
guarantee of correctness. Failure includes a rule catalog that consumes excessive
context, makes changes outside the task, imposes one language's idioms on others,
or claims improvements without evidence.

## Approaches

The supplied specification already selects the appropriate approach: one
instruction-only coordinator plus selectively loaded reference files. It gives
both agents the same engineering guidance without a runtime or a generated copy
of the rules.

A monolithic SKILL.md would simplify file navigation but load unrelated guidance
on every activation and conflict with progressive disclosure. Separate skills
for each topic would make activation more fragmented and conflict with the
one-skill requirement. Neither is proposed.

Repository-only validation tools may be used when they check a real invariant.
They must not become dependencies of the installed skill. Avoid a custom runtime,
installer, rule engine, or benchmark service for this version.

## Repository layout

Use the existing workspace as the project root, without another nested project
directory:

```text
README.md
LICENSE                          existing license, when available locally
CONTRIBUTING.md
CHANGELOG.md
skills/human-code/
  SKILL.md
  references/
    naming.md
    control-flow.md
    functions.md
    abstractions.md
    organization.md
    documentation.md
    dependencies.md
    error-handling.md
    testing.md
    security.md
    performance.md
    refactoring.md
    code-review.md
  agents/openai.yaml
benchmarks/
  tasks/
  rubric.md
  results/
docs/
  philosophy.md
  installation.md
  rule-specification.md
  superpowers/specs/2026-12-08-human-code-design.md
  superpowers/specs/2026-12-08-human-code-requirements.md
```

The installable directory must function without reaching outside itself.
Repository documentation explains purpose, contribution, installation, and
evaluation; it links to canonical standards rather than maintaining copies.
Omit license metadata and release claims until the user's existing license can
be preserved accurately. Do not create a placeholder that pretends to grant a
license.

## Skill coordinator

SKILL.md contains valid Agent Skills frontmatter with `name: human-code` and an
activation description covering the four supported operations. Use portable
frontmatter; keep host-specific presentation metadata in `agents/openai.yaml`.
The display metadata uses Human Code and a default prompt mentioning
`$human-code`. No tool dependencies or permission grants are needed.

The coordinator holds core principles, instruction priority, reference selection,
operation workflows, conflict resolution, and final verification. Detailed
engineering rules live only in reference files.

Apply the specified engineering decision order: correctness/security/data
integrity; user requirements and project constraints; established conventions;
readability; maintainability/simplicity; and optimization beyond requirements.
Required performance belongs with project requirements. This order governs
engineering trade-offs and does not override the host's instruction hierarchy.
Unsafe conventions never justify preserving an incorrect or insecure practice.

Each reference has a relative Markdown link and a concrete loading condition
based on affected responsibilities. Examples: load naming for identifier changes,
abstractions before adding indirection, error handling for failure paths, security
for trust boundaries or sensitive data, and performance for resource constraints
or a proposed optimization. Refactoring and review load their operation reference
plus the topic references relevant to the affected code. Do not load all topics
for every task.

Generation and modification inspect constraints and conventions, select relevant
references, make the simplest sufficient focused change, and verify behavior.
Refactoring first identifies a concrete problem and establishes observable
behavior, then changes incrementally and verifies preserved contracts. Review
reports actionable findings ordered by impact and does not modify code without
authorization. Significant exceptions need a brief reason; routine style choices
do not need a narrative.

## Reference and rule design

Implement all responsibilities listed for the 13 references in the supplied
specification. Start with a compact set of rules that covers those responsibilities;
do not target a rule count. Group related decisions when one rule can express
them clearly, and split them when applicability or verification differs.

Use topic prefixes NAM, CTL, FUN, ABS, ORG, DOC, DEP, ERR, TST, SEC, PER, REF,
and REV, followed by three-digit numbers. Identifiers remain stable; retired IDs
are not reassigned. Adding a rule does not renumber existing ones.

Each rule contains exactly the required semantic fields: severity, Rule,
Applicability, Rationale, Discouraged Example, Preferred Example, Exceptions, and
Verification. Document the format and identifier lifecycle in
docs/rule-specification.md. Use SHOULD for ordinary readability preferences;
reserve MUST and MUST NOT for applicable correctness or security obligations.
Exceptions must not waive higher-priority constraints.

Examples use multiple languages where useful and compare equivalent intended
behavior. For a defect or unsafe implementation, explicitly identify the failure
being corrected instead of claiming behavioral equivalence. Avoid caricatures,
arbitrary length thresholds, mandatory paradigms, and universal folder layouts.
Each rationale identifies the relevant readability dimensions in ordinary prose.

Own each decision in one reference. For example, security owns trust-boundary
validation; error handling owns failure reporting and cleanup. Related rules
refer to their canonical IDs rather than repeating normative text. Audit
duplication and conflict manually as well as checking structure.

## Documentation and installation

README.md covers the problem, philosophy, supported targets, installation and
usage, layout, practical examples, evaluation method, evidence status,
contribution, and limits. CONTRIBUTING.md explains rule proposals, changes,
conflict checks, examples, benchmarks, and the verification required for claims.
CHANGELOG.md starts with unreleased work rather than an invented release history.

Keep detailed installation instructions in docs/installation.md, including
Codex and Claude Code destinations and the approved explicit invocations. Link
to the official sources and record the verification date. Preserve one canonical
source directory; installed copies are deployment artifacts, not independently
maintained standards. Do not require symlinks or elevated Windows permissions.

## Evaluation

Provide executable or directly actionable tasks for the six required categories:
feature generation, bug fixing, modification, refactoring, review, and
architectural decisions. Fixtures should be small, self-contained, and checkable;
use standard-library facilities where practical. Include task prompts, starting
state, expected behavior or review findings, verification instructions, and
permitted change scope. Do not expose reference answers to the measured agent.

The rubric separates correctness and security gates from readability judgments.
It scores all seven dimensions, unnecessary abstractions and dependencies, scope,
and token usage. Automated checks support blind human evaluation. For review and
architecture tasks, assess findings or decisions against task-specific criteria
rather than requiring executable output.

For each comparison, record exact model version, reasoning configuration, prompt,
fixture revision, tools, environment, skill version, condition, run identity,
outputs, verification results, and available token data. Use fresh comparable
contexts, keep variables matched, and repeat each task in both conditions.
Baseline contexts must not receive the skill or its rules. Preserve failures and
missing measurements; do not substitute estimates for unavailable usage data.

Provide a results template and protocol before collecting results. Actual Codex
and Claude Code smoke tests must establish discovery, explicit invocation,
reference loading, and completion of a representative task. A matched pilot can
check the evaluation process; it does not establish broad improvement.

Run host tests and comparisons only when the required host, authentication, and
model access are available. Otherwise document them as not run, with the specific
missing prerequisite. Structural conformance is not proof of runtime
compatibility, and a finished repository draft is not a verified release.

## Verification and completion

Before delivering the repository draft, verify frontmatter naming and metadata,
relative-link resolution, installable-directory self-containment, unique IDs,
required rule fields, reference-selection coverage, all four workflows, and
benchmark fixture checks. Review rules for coverage, contextual exceptions,
language neutrality, overlap, and proportionate scope.

Use the standard Agent Skills validator if available; otherwise report the exact
structural checks performed and do not imply the official validator ran. Record
actual commands and outcomes. Do not add tooling solely to inflate test coverage.

The initial release remains pending until the specification's acceptance criteria
are met, compatibility claims have actual host evidence, the existing license is
preserved, and any claimed benchmark improvement is measured. Report any pending
items explicitly rather than manufacturing evidence or claiming completion.

## Decisions left to implementation

The builder chooses rule granularity, example languages, benchmark fixture
languages, concise wording, and the smallest useful validation mechanism. These
choices must satisfy the coverage and evidence requirements above. They may not
introduce a second skill, runtime dependencies for the core, new product scope,
remote publication, or a replacement license.

## Official sources reviewed

Reviewed on 2026-12-08:

- [Agent Skills specification](https://agentskills.io/specification)
- [OpenAI skill documentation](https://learn.chatgpt.com/docs/build-skills)
- [Claude Code skill documentation](https://code.claude.com/docs/en/skills)

Recheck relevant installation details during implementation before documenting
them as current. Documentation alignment and actual host execution are separate
verification results.
