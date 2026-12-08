# Human Code requirements baseline

Saved from the user-supplied project specification on 2026-12-08.
The original specification below is preserved as supplied. The user subsequently
approved **Human Code** as the project name, `human-code` as the skill identifier,
`$human-code` for Codex invocation, and `/human-code` for Claude Code invocation.
Those decisions supersede the working name and example paths below. The user
already supplied a license in another repository; leave it unchanged and defer
licensing work in this workspace.

See [the proposed design](2026-12-08-human-code-design.md) for implementation
choices. The specification defines required coverage; installed reference files
will be the canonical source of implemented engineering standards.

---
# Readable Code — Project Specification

## 1. Project Overview

Build an open-source Agent Skill that guides AI coding agents to generate, modify, refactor, and review code with a strong emphasis on human readability, maintainability, simplicity, and sound software engineering practices.

The primary objective is to minimize the cognitive effort required for human developers to understand, navigate, debug, and modify AI-generated code without compromising correctness, security, or functionality.

## 2. Project Requirements

- Support all programming languages through language-agnostic engineering principles.
- Use one modular skill rather than multiple independent skills.
- Apply flexible, context-aware standards instead of rigid coding preferences.
- Support code generation, modification, refactoring, and review.
- Target Codex and Claude Code.
- Follow the Agent Skills open specification: https://agentskills.io/specification
- Use progressive disclosure to minimize unnecessary context consumption.
- Require no external dependencies for the core skill.
- Maintain a single source of truth for all engineering standards.

## 3. Repository Structure

```text
readable-code/
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── CHANGELOG.md
├── skills/
│   └── readable-code/
│       ├── SKILL.md
│       ├── references/
│       │   ├── naming.md
│       │   ├── control-flow.md
│       │   ├── functions.md
│       │   ├── abstractions.md
│       │   ├── organization.md
│       │   ├── documentation.md
│       │   ├── dependencies.md
│       │   ├── error-handling.md
│       │   ├── testing.md
│       │   ├── security.md
│       │   ├── performance.md
│       │   ├── refactoring.md
│       │   └── code-review.md
│       └── agents/
│           └── openai.yaml
├── benchmarks/
│   ├── tasks/
│   ├── rubric.md
│   └── results/
└── docs/
    ├── philosophy.md
    ├── installation.md
    └── rule-specification.md
```

Keep the installable skill self-contained. Repository documentation, development resources, and benchmarks must remain outside the installable skill directory.

## 4. Core Philosophy

The skill must promote the following principles:

- Readability over cleverness.
- Simplicity over unnecessary complexity.
- Explicit behavior over implicit magic.
- Meaningful naming over excessive comments.
- Cohesion over arbitrary decomposition.
- Understandability before speculative reusability.
- Evidence-based optimization over premature optimization.
- Appropriate abstraction over unnecessary indirection.
- Focused modifications over unsolicited restructuring.
- Established language idioms over universal stylistic preferences.

Readability must not be confused with fewer lines of code, shorter functions, fewer files, or strict adherence to traditional clean-code principles.

Evaluate engineering decisions according to their actual effect on human understanding and maintainability.

## 5. Instruction Priority

When engineering principles conflict, apply the following priority:

1. Correctness, security, and data integrity.
2. Explicit user requirements and project constraints.
3. Existing architectural and coding conventions.
4. Human readability.
5. Maintainability and simplicity.
6. Optimization beyond established performance requirements.

Required performance constraints belong under project requirements and must not be ignored in favor of readability.

Do not introduce changes outside the requested scope solely to satisfy a lower-priority principle.

Do not preserve unsafe or incorrect practices merely because they are established project conventions.

## 6. Readability Dimensions

Evaluate readability through seven dimensions.

| Dimension | Definition |
|---|---|
| Discoverability | How easily developers can locate relevant code. |
| Comprehensibility | How easily developers can understand code behavior and intent. |
| Traceability | How easily developers can follow execution and data flow. |
| Predictability | How consistently code behaves according to its visible structure and naming. |
| Modifiability | How easily developers can implement changes without unintended consequences. |
| Locality | How much unrelated code developers must inspect to understand an operation. |
| Consistency | How consistently similar responsibilities follow similar conventions. |

Use these dimensions when defining, evaluating, and refining individual engineering rules.

## 7. SKILL.md Responsibilities

Treat `SKILL.md` as the primary entry point and coordinator of the skill.

It must contain:

- YAML frontmatter with a descriptive skill name and activation description.
- Core engineering principles.
- Instruction priority.
- Reference-loading conditions.
- Operation-specific workflows.
- Conflict-resolution guidance.
- Final verification requirements.

Keep `SKILL.md` concise. Do not duplicate detailed rules already defined in reference files.

Use relative Markdown links to connect references.

Example:

```markdown
Before introducing an abstraction, read
[abstractions.md](references/abstractions.md)
and apply the relevant rules.
```

Do not assume reference files are automatically loaded. Explicitly instruct the agent when to read each file.

## 8. Progressive Disclosure

Organize skill information into three loading stages:

### Discovery

The skill name and description communicate its purpose and activation conditions.

### Activation

The agent reads `SKILL.md` to understand the core principles, workflow, and reference-selection requirements.

### Execution

The agent reads only the reference files relevant to the current task.

Do not require the agent to load every reference file for every operation.

Reference-loading conditions must be explicit and based on the responsibilities affected by the task.

## 9. Reference File Responsibilities

### naming.md

Define standards for:

- Variable, function, class, and module names.
- Boolean identifiers.
- Domain terminology.
- Abbreviations.
- Naming consistency.
- Units and data semantics.
- Avoiding misleading or redundant names.

### control-flow.md

Define standards for:

- Conditional expressions.
- Nested conditions.
- Early returns and guard clauses.
- Loops and iteration.
- Execution order.
- Complex boolean expressions.
- Explicit and predictable control flow.

### functions.md

Define standards for:

- Function responsibilities.
- Parameter design.
- Return values.
- Side effects.
- Function decomposition.
- Appropriate function length.
- Pure functions where beneficial.

Do not enforce arbitrary maximum function lengths.

### abstractions.md

Define standards for:

- Abstraction justification.
- DRY, KISS, and YAGNI.
- Premature abstraction.
- Unnecessary wrappers and interfaces.
- Composition and inheritance.
- Design patterns.
- Reusability and indirection.

Require abstractions to solve identifiable problems.

### organization.md

Define standards for:

- File and directory organization.
- Module boundaries.
- Cohesion and coupling.
- Separation of concerns.
- Dependency direction.
- Public and private interfaces.
- Feature discoverability.

Do not mandate a universal folder structure.

### documentation.md

Define standards for:

- Code comments.
- Public API documentation.
- Architectural decisions.
- Non-obvious constraints.
- Documentation accuracy.
- Avoiding redundant comments.

Comments should explain intent, reasoning, and constraints rather than restating visible syntax.

### dependencies.md

Define standards for:

- External library selection.
- Dependency justification.
- Native language capabilities.
- Dependency maintenance.
- Unnecessary wrappers.
- Dependency-related complexity.

### error-handling.md

Define standards for:

- Input validation.
- Error propagation.
- Error recovery.
- Meaningful error messages.
- Explicit failure states.
- Resource cleanup.
- Avoiding silently ignored failures.

### testing.md

Define standards for:

- Behavioral verification.
- Test readability.
- Meaningful assertions.
- Regression testing.
- Edge cases.
- Test isolation.
- Avoiding unnecessary mocking.
- Appropriate test coverage.

### security.md

Define standards for:

- Input validation.
- Secret management.
- Authentication and authorization boundaries.
- Safe defaults.
- Sensitive data handling.
- Dependency security.
- Avoiding insecure shortcuts.

Security guidance must remain proportionate to the task and must not be presented as a substitute for comprehensive security analysis.

### performance.md

Define standards for:

- Algorithmic complexity.
- Resource consumption.
- Unnecessary computation.
- Evidence-based optimization.
- Performance and readability trade-offs.
- Documenting non-obvious optimizations.

### refactoring.md

Define standards for:

- Behavior preservation.
- Incremental improvements.
- Scope control.
- Removing unnecessary complexity.
- Regression verification.
- Preserving public interfaces.
- Avoiding unrelated changes.

### code-review.md

Define standards for:

- Identifying concrete engineering problems.
- Evaluating readability dimensions.
- Prioritizing findings.
- Explaining consequences.
- Providing actionable recommendations.
- Distinguishing defects from stylistic preferences.

## 10. Rule Specification

Every rule must have a stable identifier and follow a consistent structure.

### Required Rule Format

```markdown
## ABS-001 — Avoid premature abstraction

Severity: SHOULD

### Rule

Prefer direct implementations until an abstraction
provides a concrete benefit.

### Applicability

Apply when introducing helper functions, interfaces,
factories, wrappers, or reusable modules.

### Rationale

Unnecessary abstractions increase indirection and
make execution harder to trace.

### Discouraged Example

Provide a realistic example of the problematic
implementation.

### Preferred Example

Provide a proportionate, more readable alternative.

### Exceptions

Describe circumstances where the discouraged
approach is justified.

### Verification

Describe how the agent or developer can determine
whether the rule has been satisfied.
```

Use examples that preserve equivalent behavior when comparing implementations.

Avoid examples that exaggerate problems merely to make the preferred solution appear better.

### Rule Severity

| Severity | Meaning |
|---|---|
| MUST | Required within the applicable scope. |
| SHOULD | Preferred unless a justified exception exists. |
| MAY | Optional and context-dependent. |
| MUST NOT | Prohibited within the applicable scope. |

Use strict requirements sparingly.

Most readability and architectural preferences should use SHOULD rather than MUST.

### Rule Quality Requirements

Every rule must:

- Describe actionable behavior.
- Have clearly defined applicability.
- Explain its engineering benefit.
- Include meaningful exceptions where appropriate.
- Provide a practical verification method.
- Avoid unnecessary overlap with other rules.
- Respect language-specific idioms.
- Avoid arbitrary numerical thresholds.
- Remain concise and relevant.

Do not create vague rules such as:

- Write clean code.
- Follow best practices.
- Keep functions short.
- Avoid complexity.
- Use good architecture.

Replace vague statements with concrete decision-making guidance.

## 11. Operation-Specific Workflows

### Code Generation

1. Understand the requested functionality and constraints.
2. Inspect existing project conventions when available.
3. Identify and load relevant reference files.
4. Select the simplest sufficient implementation.
5. Implement the requested functionality.
6. Review the implementation against applicable rules.
7. Run relevant verification and tests.

### Code Modification

1. Understand the requested change.
2. Inspect affected code and dependencies.
3. Identify existing conventions and constraints.
4. Load relevant reference files.
5. Make focused changes.
6. Preserve unrelated functionality.
7. Verify the affected behavior.

Do not perform unsolicited refactoring or architectural changes.

### Refactoring

1. Identify the specific readability or maintainability problem.
2. Understand existing observable behavior.
3. Load relevant refactoring and engineering standards.
4. Determine a proportionate improvement.
5. Refactor incrementally.
6. Preserve observable behavior and public contracts unless changes are explicitly authorized.
7. Run regression tests or equivalent verification.

### Code Review

1. Understand the review scope.
2. Inspect the relevant implementation.
3. Load applicable reference files.
4. Identify concrete defects and readability problems.
5. Explain the consequences of each finding.
6. Prioritize findings according to impact.
7. Recommend proportionate improvements.

Do not modify code during a review unless explicitly requested.

Distinguish correctness issues, security risks, maintainability problems, and subjective stylistic preferences.

## 12. Language-Agnostic Design

The universal core must remain independent of specific programming languages, frameworks, and paradigms.

Do not assume:

- Object-oriented programming is always preferable.
- Functional programming is always preferable.
- Explicit loops are always clearer than collection operations.
- More files necessarily improve organization.
- Shorter functions necessarily improve readability.
- Fewer lines necessarily indicate better code.
- Reusable abstractions are always beneficial.

Respect established idioms and conventions of the language being used.

Use examples from multiple languages where they meaningfully demonstrate universal principles.

Language-specific reference files may be introduced in future versions when universal guidance is insufficient.

## 13. Conflict Resolution

When two rules conflict:

1. Identify the applicable requirements and constraints.
2. Apply the instruction priority hierarchy.
3. Evaluate the practical consequences of each approach.
4. Prefer the solution that satisfies the task with the lowest reasonable cognitive and maintenance cost.
5. Preserve existing conventions unless a justified reason exists to change them.

Explain significant deviations when they affect architecture, correctness, security, or maintainability.

Do not produce unnecessary explanations for every minor stylistic decision.

## 14. Benchmarking

Create a reproducible benchmarking framework that compares coding agents with and without the skill.

### Experimental Conditions

- Baseline: agent without the skill.
- Experimental: same agent with the skill enabled.

Control the following variables:

- Model version.
- Reasoning configuration.
- Task prompt.
- Initial codebase.
- Available tools.
- Execution environment.

Repeat tasks multiple times to account for nondeterministic outputs.

### Benchmark Categories

- New feature implementation.
- Bug fixing.
- Existing code modification.
- Refactoring.
- Code review.
- Architectural decisions.

### Evaluation Criteria

- Functional correctness.
- Security.
- Discoverability.
- Comprehensibility.
- Traceability.
- Predictability.
- Modifiability.
- Locality.
- Consistency.
- Unnecessary abstractions.
- Unnecessary dependencies.
- Scope of modifications.
- Token consumption.

Use automated metrics as supporting evidence rather than substitutes for human judgment.

Prefer blind human evaluation when comparing readability.

Do not fabricate benchmark results or claim improvements that have not been measured.

## 15. Cross-Agent Compatibility

Maintain compatibility with Codex and Claude Code using the Agent Skills open specification.

Maintain one canonical skill directory.

Document agent-specific installation and invocation procedures in `docs/installation.md`.

Verify installation instructions against current official documentation before publishing them.

Avoid agent-specific instructions in the universal core unless necessary for compatibility.

## 16. Non-Goals

The project is not:

- A linter or formatter.
- A programming framework.
- A universal architectural template.
- A replacement for testing.
- A replacement for security analysis.
- An automated codebase rewriting tool.
- A collection of arbitrary coding restrictions.
- A guarantee of correct AI-generated code.

The project should complement existing engineering tools rather than replace them.

## 17. Documentation Requirements

### README.md

Explain:

- The problem the project addresses.
- The project's philosophy.
- Supported coding agents.
- Installation and usage.
- Repository structure.
- Practical before-and-after examples.
- Benchmark methodology and available results.
- Contribution instructions.
- Limitations.

### CONTRIBUTING.md

Explain:

- How to propose new rules.
- How to modify existing rules.
- Rule formatting requirements.
- How to identify conflicting or redundant rules.
- How to contribute examples and benchmarks.

### docs/philosophy.md

Explain the reasoning behind readability-first software engineering and its relationship with traditional engineering principles.

### docs/rule-specification.md

Document rule identifiers, severity levels, applicability, exceptions, formatting, and verification requirements.

## 18. Implementation Phases

### Phase 1 — Foundation

- Initialize the repository.
- Establish the project philosophy.
- Implement `SKILL.md`.
- Define instruction priorities.
- Define reference-loading conditions.
- Establish the rule specification.

### Phase 2 — Readability Standards

Implement:

- Naming.
- Control flow.
- Functions.
- Abstractions.
- Organization.
- Documentation.

### Phase 3 — Engineering Standards

Implement:

- Dependencies.
- Error handling.
- Testing.
- Security.
- Performance.

### Phase 4 — Operation Standards

Implement:

- Refactoring.
- Code review.
- Operation-specific verification.

### Phase 5 — Documentation and Compatibility

- Complete repository documentation.
- Verify Agent Skills specification compliance.
- Verify Codex compatibility.
- Verify Claude Code compatibility.
- Document installation and usage.

### Phase 6 — Evaluation

- Establish benchmark tasks.
- Create the evaluation rubric.
- Compare baseline and skill-assisted outputs.
- Identify ineffective, conflicting, or overly restrictive rules.
- Refine the skill based on evidence.

## 19. Acceptance Criteria

The initial release is complete when:

- The repository contains one self-contained modular skill.
- `SKILL.md` clearly defines activation, workflows, and reference selection.
- All reference links resolve correctly.
- Every rule follows the standardized rule format.
- Rules are actionable and context-aware.
- Rules do not unnecessarily duplicate or contradict one another.
- Universal standards do not impose language-specific preferences.
- Generation, modification, refactoring, and review are supported.
- Installation procedures are documented for Codex and Claude Code.
- Benchmark tasks and evaluation criteria are defined.
- Compatibility claims and benchmark results are supported by actual verification.

## 20. Instructions to the Implementing Agent

Use this specification as the foundation for developing the repository.

Before implementation:

1. Inspect the existing repository, if any.
2. Review the current Agent Skills specification and official Codex and Claude Code skill documentation.
3. Identify ambiguities, contradictions, and implementation risks in this specification.
4. Present a concise implementation plan.
5. Request clarification for consequential unresolved decisions.

During implementation:

- Follow the same readability principles that this project promotes.
- Keep the skill concise and context-efficient.
- Avoid unnecessary files, scripts, dependencies, and tooling.
- Prefer concrete engineering guidance over generic advice.
- Do not duplicate rules across reference files.
- Do not introduce unsupported compatibility claims.
- Do not fabricate test or benchmark results.
- Preserve the agreed project scope.

Treat the proposed repository name as a working name. Do not finalize the project name or select a software license without explicit approval.

The goal is not to produce the largest collection of engineering rules. The goal is to produce a coherent, practical, reliable standard that measurably improves the human readability and maintainability of AI-generated code.