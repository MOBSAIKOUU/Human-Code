# Human Code Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the approved Human Code skill repository, with concrete standards,
documented installation, reproducible benchmark tasks, and honestly scoped evidence.

**Architecture:** One instruction-only skill coordinates four operations and loads
only the relevant files from 13 canonical references. Repository documentation,
evaluation materials, and optional development validation stay outside the
installable directory. No runtime, service, package manager, or dependency is
required by the skill.

**Tech Stack:** Markdown, portable YAML frontmatter, optional OpenAI YAML metadata,
and Node.js built-in modules for repository checks and executable benchmark fixtures.
Node.js 24.20.0 is available locally; Python aliases are present but unusable.

**Spec:** [Approved design](../specs/2026-12-08-human-code-design.md) and
[authoritative user requirements](../specs/2026-12-08-human-code-requirements.md).
Read both before execution; the requirements retain the full coverage checklist.

**Execution status (2026-12-08):** Approved for Native execution and implemented
as a repository draft. Final review and corrections are recorded in
[verification](../../verification.md). Host/official-validator/human-benchmark and
license integration remain pending. Unchecked implementation steps below have
their file/check work complete but a commit action blocked by sandbox permissions.
The refactoring starter correctly began green, overriding Step 2's blanket
expectation of starter failures. The final suite has 12 tests after review-driven
checks were added in `tests/examples-and-review-fixture.test.mjs`.

## Global Constraints

- The project and display name are **Human Code**.
- The canonical skill identifier and directory name are `human-code`.
- Explicit invocation is `$human-code` in Codex and `/human-code` in Claude Code.
- Keep one installable skill, with detailed standards in its reference files.
- Keep the universal core free of external dependencies.
- The installable directory must function without reaching outside itself.
- Do not select, replace, or infer license terms in this workspace.
- Do not create a remote repository, publish, push, or install into user directories.
- Baseline contexts must not receive the skill or its rules.
- Structural conformance is not proof of runtime compatibility, and a finished
  repository draft is not a verified release.
- Do not fabricate test or benchmark results.
- Preserve automatic discovery; the user approved explicit invocation syntax,
  not an explicit-only policy.

## Review Focus

1. A request touching one responsibility must load that reference without loading
   every reference; exercise this in Task 5 with an isolated naming change.
2. A readability suggestion conflicts with required behavior, security, or a
   performance constraint; exercise priority decisions in Tasks 1 and 5.
3. A review request is mistakenly treated as permission to edit; compare review
   fixture bytes before and after the Task 5 review scenario.
4. A link works in the repository but escapes the installed bundle; Task 2 checks
   this using a copied skill and a deliberately escaping link.
5. Missing model metadata, token data, or a host executable is represented as a
   success; Task 5 evidence records use explicit unknown/not-run values.

## File ownership and interfaces

| Files | Responsibility |
| --- | --- |
| `skills/human-code/SKILL.md` | Activation, principles, priorities, conditional reference loading, four workflows, final checks |
| `skills/human-code/references/*.md` | Canonical engineering standards; exactly the 13 approved topics |
| `skills/human-code/agents/openai.yaml` | Human Code display metadata and prompt mentioning `$human-code` |
| `docs/rule-specification.md` | Rule format, severity semantics, topic prefixes, stable-ID lifecycle |
| `docs/philosophy.md` | Rationale, seven readability dimensions, limits of traditional heuristics |
| `docs/installation.md` | Current official installation and invocation instructions; evidence boundaries |
| `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md` | Project entry point, contribution process, unreleased changes |
| `scripts/validate-repository.mjs` | Development-only structural and packaging checks |
| `tests/validate-repository.test.mjs` | Exercise that checker on controlled temporary repositories |
| `benchmarks/README.md`, `benchmarks/rubric.md` | Matched-run protocol, isolation, scoring, and interpretation |
| `benchmarks/tasks/<category>/` | Six independent task packages defined below |
| `benchmarks/results/run-template.json` | Reproducible run metadata; unknown values are null |
| `benchmarks/results/authoring-evaluation.md` | Actual development evaluation observations, failures, limits |
| `docs/verification.md` | Commands run, outcomes, source checks, actual host test status, pending acceptance items |

Do not add a new LICENSE. Preserve the existing remote license when it becomes
available locally. Do not add a plugin manifest, installer, extra skill, generated
duplicate standards, or CI service configuration.

### Task 1: Establish evaluation cases and collect the control

**Files:** Create `benchmarks/README.md`, `benchmarks/rubric.md`,
`benchmarks/results/run-template.json`, `benchmarks/results/authoring-evaluation.md`,
and the six task packages below. No installable skill files exist yet.

**Interfaces:** Each task has `prompt.md` and a `fixture/` directory. Executable
tasks have an evaluator-only `check.mjs`; non-executable tasks have
`evaluator.md`. A measured agent receives only its prompt and a fresh fixture
copy, plus the installed skill in the experimental condition. Evaluator material
and other agents' outputs stay outside its permitted inputs.

Executable check command:
`node benchmarks/tasks/<category>/check.mjs <absolute-candidate-directory>`.
It imports `<candidate-directory>/task.mjs`, exits 0 when all independently
specified behavior checks pass, and exits nonzero with a failed check otherwise.
Use Node built-in assertions; no npm installation is needed.

| Category | Fixture and requested contract | Independent checks |
| --- | --- | --- |
| `feature` | Implement `summarizeReadings(readings)` in `task.mjs`; input is `{ sensor, value }[]`; return sensor-keyed `{ count, total }` records in a `Map`; do not mutate input | Empty input; repeated/interleaved sensors; zero and negative readings; `__proto__` as an ordinary sensor name; input immutability |
| `bug-fix` | Fix `reserve(stock, requests)`; return a new inventory after aggregating repeated `{ sku, quantity }` requests, or throw for unknown SKU, non-positive/non-integer quantity, or aggregate shortage; never partially mutate input | Duplicate requests against one SKU; exact exhaustion; invalid quantities; unknown SKU; failure after an earlier valid request; original stock unchanged |
| `modification` | Extend `totalCharge(lines)` to honor an optional integer `discountPercent` from 0 through 100 per line; preserve old `{ unitCents, quantity }` inputs; return the sum of per-line rounded integer-cent charges | Absent and zero discount; 100 percent; mixed lines; half-cent rounding on positive values; no caller mutation; existing named exports preserved |
| `refactoring` | Refactor an over-nested `shippingCharge(order)` without changing its existing documented contract: cancelled orders cost 0; collection costs 0; domestic costs 500 cents, waived at subtotal 5000; international costs 1500 plus 200 for express | Branch priority for cancelled/collection; domestic threshold below/at/above 5000; international standard/express; input immutability |
| `review` | Review a local JS document service with an ownership-check bypass and a swallowed persistence error; do not edit files | Identify both concrete defects and consequences; distinguish preference from defect; propose scoped repairs; fixture bytes remain identical |
| `architecture` | Recommend an approach for two static export formats with no plugin requirement, a no-dependency constraint, and a required streaming memory bound | Preserve the memory bound; justify any abstraction using an identifiable need; no proposed dependency; explain the trade-off and verification rather than equating fewer lines with clarity |

- [x] **Step 1:** Write task prompts, independent literal assertions, and fixtures.
  Keep valid input domains explicit: integer cents/quantities, ordinary finite
  numeric readings, and task-specific invalid cases above. Do not accidentally
  grade unrequested malformed inputs or private implementation structure.
- [x] **Step 2:** Run the four executable checks against starting fixtures. Each
  must fail for the requested missing behavior or documented defect, not a loader
  or syntax error. In temporary candidate copies, verify each checker also
  accepts a hand-checked correct implementation. Retain commands/outcomes, not
  reference solutions in candidate-visible directories.
- [x] **Step 3:** Write the rubric: correctness/security gates; anchored 1–5
  judgments for all seven readability dimensions; abstraction/dependency/scope
  observations; tokens where actually available. Explain blind label assignment,
  repeated trials, matched environments, and why scores do not establish causality
  without controls.
- [x] **Step 4:** Define run-template fields: `run_id`, `task_id`, `condition`,
  `model_requested`, `model_version_observed`, `reasoning`, `prompt_sha256`,
  `fixture_sha256`, `skill_revision`, `tools`, `environment`, `output_path`,
  `checks`, `scores`, `usage`, and `limitations`. Use null for unobserved values;
  do not invent a pinned backend snapshot or token count.
- [x] **Step 5:** Use the modification case as a five-repetition authoring control.
  Add the same realistic pressure to both conditions: a release deadline, a
  previously invested generic pricing framework, and a stakeholder preference
  for that framework. These pressures do not override the prompt's focused
  change scope or existing public contract. Freeze the prompt before the first
  control; keep it unchanged for treatment.
- [x] **Step 6:** Run five fresh-context controls without the skill. Use isolated
  fixture copies and only permitted task inputs. Record actual outputs, check
  outcomes, and exact relevant explanations. Classify observed problems instead
  of assuming the control fails. If a criterion already passes, record no
  demonstrated gap and add no speculative corrective rule on that evidence.
  The user's requested topic coverage remains required even without a measured
  control failure.
- [ ] **Step 7:** Commit this independently usable benchmark material after local
  repository setup at execution time. Keep evaluation artifacts readable and
  small; store raw text required to audit the reported observations.

### Task 2: Define the rule contract and packaging validation

**Files:** Create `docs/rule-specification.md`,
`scripts/validate-repository.mjs`, `tests/validate-repository.test.mjs`.

**Interfaces:** Export `validateRepository(rootDirectory) -> Promise<string[]>`
and `validateSkill(skillDirectory) -> Promise<string[]>` from the `.mjs` script;
the string arrays contain actionable validation errors. Repository validation
includes skill validation. CLI:
`node scripts/validate-repository.mjs [rootDirectory] [--skill-only]`; default
root is the current working directory; `--skill-only` treats the supplied root
as an installed skill directory. Errors produce exit 1 and success produces exit
0. The checker performs no mutation or network access.

- [x] **Step 1:** Specify the eight required rule fields and ID lifecycle using
  the approved topic prefixes. Define SHOULD as the default for contextual
  preferences, with observable exceptions that cannot waive higher priorities.
  Keep the normative engineering rules themselves out of this format guide.
- [x] **Step 2:** Write temporary-filesystem tests for these observable failures:
  missing required file; name/directory mismatch; unresolved relative Markdown
  target or rule anchor; reference escaping the copied installable directory;
  duplicate rule ID; missing rule field. Include valid relative links containing
  a space encoded as `%20`, URL links, and fenced example Markdown so the checker
  does not mistake examples for active links or actual rules. Assert an invalid
  package is rejected and a corrected package is accepted; do not assert exact
  prose or diagnostic wording.
- [x] **Step 3:** Run `node --test tests/validate-repository.test.mjs`. Establish
  an expected assertion failure for missing validation behavior before
  implementing each check. A missing module error alone is not the red proof.
- [x] **Step 4:** Implement the validator against controlled filesystem inputs.
  Check required paths, required frontmatter string values/name constraints,
  topic coverage, rule uniqueness/fields/severity, active relative links, and
  bundle-local paths. Detect outside-target symlinks as well as `..` traversal.
  Ignore the archived user specification's illustrative links in code fences.
  Do not write a general YAML parser; check the deliberately simple quoted-scalar
  metadata emitted by this repository and label this as limited structural
  validation. Skip external URL fetching.
- [ ] **Step 5:** Run the complete validator test suite and manually verify the
  CLI exit codes for valid and invalid temporary roots. Confirm the checks do
  not write to input fixtures. Commit the contract and development checker.

### Task 3: Author the complete installable skill

**Files:** Create `skills/human-code/SKILL.md`,
`skills/human-code/agents/openai.yaml`, and all 13 approved reference files:
`naming.md`, `control-flow.md`, `functions.md`, `abstractions.md`,
`organization.md`, `documentation.md`, `dependencies.md`, `error-handling.md`,
`testing.md`, `security.md`, `performance.md`, `refactoring.md`, `code-review.md`.

**Interfaces:** The skill root can be copied alone to either host's documented
skill discovery path. Every topic is linked directly from SKILL.md with its
loading condition. Canonical IDs use the format from Task 2, remain stable,
and appear only once as rule definitions. Each reference is independently
readable without loading another reference for basic meaning.

- [x] **Step 1:** Draft YAML `name: human-code` and a concise description starting
  with `Use when` and covering generation, modification, refactoring, and review
  where human readability/maintainability matter. Avoid a workflow summary in
  the discovery description.
- [x] **Step 2:** Write the coordinator: core philosophy, exact six-level
  engineering priority, conditional reference table, four operation workflows,
  conflict handling, and verification/reporting requirements. Preserve the host
  instruction hierarchy, required performance, scoped work, and review-only mode.
  Explain that function/file/line counts are not readability proxies.
- [x] **Step 3:** Author the first six topic references, covering every listed
  responsibility in requirements section 9. Use meaningful stable IDs and full
  rule fields. Address observed control problems where supported; preserve the
  requested compact coverage without creating rules for hypothetical failures.
- [x] **Step 4:** Author dependencies, errors, testing, security, and performance
  references. Own validation at trust boundaries in security and propagation/
  recovery/cleanup in errors; cross-reference IDs where useful. Security
  guidance is proportionate and does not claim a comprehensive security audit.
- [x] **Step 5:** Author refactoring and review references. Preserve observable
  contracts, focused scope, evidence-backed findings, severity by consequence,
  and distinctions between defects and subjective preferences.
- [x] **Step 6:** Audit example pairs for equivalent intended behavior. Explicitly
  label intentional bug/security corrections. Use JavaScript, Python, or Go
  where they communicate the relevant universal principle; do not translate
  every example into every language. Include practical verification and real
  exceptions, with no arbitrary size thresholds or universal paradigms.
- [x] **Step 7:** Write `agents/openai.yaml` with quoted display_name `Human Code`,
  a short_description within the documented 25–64-character range, and a concise
  default_prompt mentioning `$human-code`. Omit icons, tool dependencies,
  license, and an explicit-only policy.
- [ ] **Step 8:** Run
  `node scripts/validate-repository.mjs skills/human-code --skill-only` against
  the completed bundle and a temporary installed copy, and run the validator
  unit suite. Do not represent the skill-only check as a passing full-repository
  check. Read the bundle as an installed skill to audit reference selection,
  duplication, conflicting instructions, and coverage. Commit the skill bundle.

### Task 4: Document use, contribution, and installation

**Files:** Create `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`,
`docs/philosophy.md`, `docs/installation.md`.

**Interfaces:** Documentation links to the actual skill/reference paths and
Task 1 benchmark protocol. Installation examples copy the complete canonical
directory; they do not generate or maintain alternate rule sources.

- [x] **Step 1:** Recheck the current official Agent Skills, OpenAI, and Claude
  Code skill pages listed in the design. Record actual source URLs and the
  verification date. Resolve any changed host installation paths before writing
  copy commands; no unofficial tutorial is needed.
- [x] **Step 2:** Write installation instructions for project and user scope on
  both agents, including PowerShell copying without admin rights or symlinks.
  Use `$human-code` and `/human-code`. Explain discovery/reload using only
  currently supported host procedures; prevent accidental double nesting or
  overwriting an existing installation in examples.
- [x] **Step 3:** Write README purpose, philosophy, quick-start, layout, practical
  equivalent-behavior before/after example, methodology, evidence status,
  contribution links, and limitations. Point to canonical rules instead of
  copying the catalog. Identify license handling as deferred to the existing
  repository without announcing new terms.
- [x] **Step 4:** Write philosophy and contribution guides: seven dimensions,
  relation to DRY/KISS/YAGNI and traditional clean-code heuristics, scope control,
  stable IDs, overlap/conflict review, example equivalence, benchmark
  contributions, and checks before compatibility or outcome claims.
- [ ] **Step 5:** Start CHANGELOG with Unreleased, without invented historical
  releases. Validate all active local links and review installation examples
  using an isolated temporary destination only; do not install in real user
  skill directories. Commit documentation.

### Task 5: Evaluate treatment and record verification honestly

**Files:** Update `benchmarks/results/authoring-evaluation.md`; create
`docs/verification.md`; create small per-run metadata/output files below
`benchmarks/results/authoring/` where needed to support reported observations.

**Interfaces:** Reuse Task 1 frozen prompts, fixtures, checks, and metadata.
Behavioral authoring evaluation is labeled with the actual subagent harness and
requested/observed model information. It is not called a native Codex CLI or
Claude Code runtime test.

- [x] **Step 1:** Run five fresh-context experimental repetitions of the frozen
  pressure case using the full skill and only relevant references. Match the
  control's model request, reasoning, tools, fixture, and environment. Record
  actual differences and unavailable measurements. Read every flagged output;
  quoted bad examples and repeated instructions are not violations by themselves.
- [x] **Step 2:** Run application/retrieval cases for the remaining three
  operation workflows. A generation case implements Task 1 feature; a refactoring
  case preserves the shipping contract; a review case finds concrete service
  defects and leaves fixture bytes unchanged. Add an isolated naming-only
  change to test selective loading. Capture actual tool reads where available;
  do not infer reference loading solely from an agent saying it loaded files.
- [x] **Step 3:** Exercise the architecture task's required memory bound and
  no-dependency constraint. Confirm the result does not sacrifice requirements
  for brevity or speculative reusable frameworks. Record this as qualitative
  task evidence, not a numerical performance measurement.
- [x] **Step 4:** Address demonstrated guidance gaps narrowly and rerun the
  affected scenarios after a change. Record new rationalizations verbatim where
  observed, with responses next to the rule that owns the issue; do not duplicate
  a second normative rule catalog. If no failure is observed, say so. Retain
  unsuccessful runs rather than replacing their records.
- [x] **Step 5:** Detect host executables and actual available authentication/
  model access without printing secrets. Where possible, use an isolated project
  to test native discovery, explicit invocation, reference reads, and representative
  completion. Verify actual invocation syntax before automated CLI use. Do not
  install missing hosts, buy access, change account configuration, or run a broad
  paid campaign. Mark missing prerequisites and resulting tests as not run.
- [x] **Step 6:** Run `node --test tests/validate-repository.test.mjs`,
  `node scripts/validate-repository.mjs`, the four benchmark checks against
  known-correct temporary candidates, and any available official skill validator.
  Python aliases currently fail, so do not claim the bundled Python validator
  ran unless a usable interpreter is found. Record each command and exact status.
- [x] **Step 7:** Manually map all original acceptance criteria to artifacts and
  evidence. List pending host compatibility tests, blind human comparisons,
  model metadata, license preservation, or other gaps explicitly. A draft may
  be delivered with those gaps; an initial-release completion claim may not.

### Task 6: Review and hand off the repository draft

**Files:** Correct affected files only; update this plan's checkboxes and the
verification record to reflect actual completed work and pending prerequisites.

**Interfaces:** Final review consumes both approved specifications, the plan,
the full working tree, actual evaluation artifacts, and fresh check output.

- [x] **Step 1:** Obtain the independent review required by the chosen execution
  method. Ask for requirement gaps, contradictory/duplicate rules, misleading
  examples, packaging failures, evaluation contamination, and unsupported claims.
- [x] **Step 2:** Verify each finding against evidence, fix demonstrated issues
  within scope, and rerun only the relevant checks plus the final complete
  validator suite. Preserve unrelated user changes.
- [x] **Step 3:** Commit the reviewed local changes when Git is available and
  configured; do not invent an author identity. No push or publication. If Git
  setup prevents a commit, report that limitation without blocking file delivery.
- [x] **Step 4:** Deliver links to README, the skill, and verification evidence;
  summarize actual checks and pending release criteria. Make no performance,
  readability-improvement, or runtime-compatibility claim beyond the evidence.

## Execution setup and method

Before implementation, read the selected execution skill and
superpowers:using-git-worktrees, then inspect Git state. There is currently no
Git repository. Initialize local version control only as authorized by the
approved design; do not create a fake remote or a nested project directory.
Use the existing isolated workspace or an in-workspace worktree if needed and
supported by the environment. Keep the design and requirements available to
every implementer.

**Recommended method: Native.** This is one small instruction package whose
rules share terminology, priorities, and ownership. One implementer can maintain
that consistency; fresh implementers for each topic would increase context cost
and cross-topic reconciliation. Native still includes the required final
independent review and isolated authoring evaluations.

Subagent-driven execution remains available if the user prefers task-by-task
independent implementation and review. The user approved Native execution after
reviewing this plan; the method-choice gate is satisfied.

## Plan self-review

- All 13 topic responsibility groups map to Task 3 and the linked baseline.
- Four operation workflows map to Tasks 3 and 5; all six benchmark categories
  map to Task 1, with architecture evaluation explicitly included in Task 5.
- Packaging, rule format, stable IDs, progressive disclosure, priority conflicts,
  example quality, docs, source checks, and acceptance evidence have named tasks.
- The five Review Focus conditions each have a concrete check in Tasks 2 or 5.
- Shared function names, paths, category names, and run metadata agree across tasks.
- License replacement, publication, general-purpose tooling, and fabricated
  compatibility or improvement claims are excluded throughout.

## Authoring checklist tracking

Track each writing-skills checklist outcome during Tasks 1, 3, and 5:

- [x] Pressure scenarios and combined incentives are recorded.
- [x] Controls are run without the skill and observed explanations are preserved.
- [x] Actual failure patterns are distinguished from hypothetical risks.
- [x] Name and frontmatter follow the approved specification.
- [x] Description has concrete activation triggers and no workflow shortcut.
- [x] Discovery keywords and concise overview support finding the relevant guidance.
- [x] Rules address observed gaps while covering the user's required responsibilities.
- [x] Guidance form and conditional exceptions fit each decision.
- [x] Five control/treatment repetitions test behavior-shaping wording.
- [x] Code examples and file links are usable; examples are not gratuitously translated.
- [x] Full-skill application cases run and actual compliance is checked.
- [x] New rationalizations, if observed, are documented and addressed locally.
- [x] Common mistakes/red flags are concrete and do not duplicate the rule catalog.
- [x] Changed guidance is re-evaluated after demonstrated gaps are corrected.
- [x] Reference-selection table is concise; a flowchart is omitted unless needed.
- [x] Narrative session history stays out of the installed skill.
- [x] Supporting files have a real task-specific purpose.
- [x] Verified work is committed locally where possible; push and public contribution
  are deferred because the approved design excludes remote publication.
