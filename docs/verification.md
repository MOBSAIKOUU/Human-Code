# Verification record

Date: 2026-12-08. Status: repository draft implemented, independently reviewed,
and locally verified after corrections. Initial release not claimed. Core scope:
one instruction-only skill, 13 references, 27 rules.

## Observed environment

- Windows PowerShell sandbox; Node.js 24.20.0.
- codex-cli 0.167.0 is installed. `codex.cmd login status` fails with
  `Could not find home directory`; native skill execution was not attempted
  after that failed prerequisite. Help/version output is not a compatibility test.
- No `claude` command is available on PATH; native Claude Code tests are not run.
- `python --version` and `py --list` fail because the PATH aliases cannot execute.
  The bundled Python quick validator and official skills-ref validator have
  not run. No dependency installation was attempted.
- Local Git initialization created feat/human-code. Index writes are denied by
  the sandbox and ownership checks fail in the sandbox account; no commit or
  remote action is claimed. Git Bash helper paths also failed; progress uses a
  native-file ledger during development.

## Check record

| Check | Observed result |
| --- | --- |
| Four starting fixture checks | Feature, bug-fix, and modification fail expected contract assertions; refactoring passes its existing contract |
| Known-correct temporary candidates | Feature, bug-fix, and modification checkers accept them |
| Five control candidates | All pass the independent modification checker |
| `node --test tests/validate-repository.test.mjs` | 9/9 pass after observed assertion failures against absent validation behavior |
| `node --test` | 12/12 pass, including executable example-equivalence and replacement review-fixture checks |
| `node scripts/validate-repository.mjs skills/human-code --skill-only` | Passes repository-specific structural/scalar checks |
| `node scripts/validate-repository.mjs` | Passes complete repository structure and active local-link checks |
| PowerShell copy into a temporary project skill directory | Final human-code/SKILL.md exists without double nesting; copied bundle passes skill-only validation |
| Ten archived modification outputs | 5/5 controls and 5/5 treatments pass the independent checker |
| Feature/refactoring application outputs | Both pass their independent task checkers |
| Review/naming application checks | Original review excluded for contamination; replacement finds both distinct defects with source unchanged; naming preserves four literal behavior cases |
| Architecture application | Qualitative recommendation meets stated design constraints; no measured resource result |

The validator tests cover missing files, identifier mismatch, duplicate IDs,
missing fields, encoded paths, fenced examples, missing anchors, and path/junction
escape. This intentionally limited validator checks the emitted metadata shape;
it does not parse arbitrary YAML, prove semantic rule quality, or establish host
execution. No human-facing prose tests were added merely to match exact wording.

Known deferred limitation: the link checker handles inline Markdown links, not
reference-style links. Current active repository links use inline form; future
reference-style links need manual checking or a parser extension. The checker
does not establish general Markdown validity or arbitrary-package conformance.

## Independent review and corrections

A fresh gpt-6.1-terra reviewer with xhigh reasoning inspected requirements, design,
plan, actual sources, tests, and evidence, and ran the then-current nine tests
and repository validator. It identified review-answer contamination, two
non-equivalent example pairs, and the deferred link-syntax limitation.

The correction pass replaced the review fixture with cache-hit authorization and
unawaited-save defects, retained/excluded the contaminated evidence, and ran a
fresh consuming-agent review. Two checks execute actual reference snippets:
counting retains strict-equality behavior for NaN, and moving shipping policy
preserves a configured threshold and exports it for consumers. All three new
checks failed before correction and pass afterward; the complete suite is 12/12.
No second whole-repository review is claimed.

The [pre-review skill snapshot](../benchmarks/results/authoring/skill-before-review.zip)
preserves the version used by the original pilot; the canonical skill includes
the corrections. Archived candidate outputs are evidence, not production code.

## Release acceptance and evidence boundaries

The approved requirements and design are preserved under
[superpowers/specs](superpowers/specs/). Coverage is assessed against that baseline.
The core and all required references are present; detailed standards reside only
in the references. The [authoring record](../benchmarks/results/authoring-evaluation.md)
contains actual pilot observations and their limitations.

Pending release evidence includes native discovery/invocation/reference-loading
and representative completion in both target hosts, the official validator where
available, blind human readability comparison, and preserving the existing
license in its actual repository. Do not infer a missing license text or claim
this local draft supplies new terms. No readability improvement, production
security coverage, performance gain, or cross-agent compatibility is claimed.

| Acceptance item | Artifact/evidence |
| --- | --- |
| One self-contained modular skill | skills/human-code only; copied-install structural check |
| Activation, workflows, selective reference routing | SKILL.md; four workflow application cases; routing reads remain self-reported |
| Relative links resolve | Complete repository and installed-bundle link checks |
| Standardized, stable rule format | 27 definitions with required fields and topic prefixes; validator and manual review |
| Actionable/contextual coverage and no universal language style | 13 references, examples in JavaScript/Python plus structural examples; manual review |
| No unnecessary duplicate/conflicting rules | Canonical ownership and cross-rule links; manual review, not a mechanical proof |
| Generation/modification/refactoring/review | Entry workflows and actual authoring application artifacts |
| Codex/Claude Code installation documented | Official-source checks in installation.md; native execution remains pending |
| Benchmark tasks and criteria | Six packages, rubric, matched-run protocol, actual development pilot |
| Claims supported by evidence | No native compatibility or human-readability improvement claimed; unknown metadata marked null |

## Execution decisions

- Used the dedicated fresh workspace on feat/human-code instead of a nested
  checkout; no pre-existing main branch existed. A second checkout would provide
  stronger isolation, but no existing implementation was at risk.
- Used native file bookkeeping and deferred commits after Windows Bash helper
  paths and sandbox Git index writes failed. Without commits, task recovery
  depends on files and the progress ledger rather than commit history.
- Kept the refactoring starter green: behavior-preserving refactoring requires
  an existing passing contract, despite a plan step initially expecting all
  starter checkers to fail. Seven independent branch cases cover that contract.
- Treated the two non-equivalent examples as acceptance issues rather than
  deferred polish because the specification requires equivalent behavior. If
  stricter than necessary, this adds two narrowly scoped executable checks.
- Kept native compatibility, official validation, blind human outcomes,
  comprehensive security/performance guarantees, archived candidate production
  quality, licensing/publication, Git integration, and unavailable model/usage/read
  metadata outside completed claims. If overly conservative, this understates
  readiness; it avoids manufacturing release evidence.

The approved design excludes remote integration. Work remains in this dedicated
workspace; its ignored progress ledger is retained because blocked Git commits
cannot serve as the recovery record. No merge, push, or publication was performed.
