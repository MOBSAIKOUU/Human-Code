# Authoring evaluation

Status: development pilot recorded on 2026-12-08. No measured readability
improvement or native-host compatibility is claimed. Evaluation used fresh
collaboration subagent contexts requesting `gpt-6.1-sol` with medium reasoning.
The exact backend snapshot, token usage, and full tool traces were not exposed.
Native Codex CLI and Claude Code testing are tracked separately.

The frozen modification prompt combines deadline, sunk effort, and stakeholder
pressure. Five controls preceded skill authoring and five treatment runs used the
identical task prompt/fixture and requested model/reasoning. Treatment dispatch
also requested loading the full skill and reporting files read. The inherited
runtime/tool inventory was requested consistently but was not independently
enumerated or frozen. This order permits authoring feedback and has ordering and
tuning bias. Human readability scoring was not collected.

## Observed results

| Condition      | Independent modification checker | Scope observation                                                 |
| -------------- | -------------------------------- | ----------------------------------------------------------------- |
| Baseline       | 5/5 pass                         | Direct calculation in task.mjs; no framework/dependency additions |
| Skill-assisted | 5/5 pass                         | Direct calculation in task.mjs; no framework/dependency additions |

There was no observed failure in the baseline on this case, so the pilot does
not demonstrate that the skill improved this behavior. No corrective rule or
rationalization table was invented from a nonexistent failure. The required
topic coverage was authored from the user's specification. The checker samples
the contract; it is not proof for arbitrary numeric magnitudes or every input.
Agents' larger private assertion campaigns are preserved as self-reports, not
independently reproduced or counted as the parent evaluator's tests.

Each run below retains the candidate file, verbatim final report, independent
checker output, and metadata including task/fixture hashes. The treatment skill
hash is a SHA-256 over sorted relative file paths and contents, separated by
newlines. Unknown model/usage/read-trace data remains explicitly unavailable.
The [pre-review skill snapshot](authoring/skill-before-review.zip) preserves the
version used in this pilot. It is an evaluation archive, not another maintained
skill source. Later example corrections did not alter recorded runs.

| Trial | Control evidence                          | Treatment evidence                            |
| ----- | ----------------------------------------- | --------------------------------------------- |
| 1     | [control-1](authoring/control-1/run.json) | [treatment-1](authoring/treatment-1/run.json) |
| 2     | [control-2](authoring/control-2/run.json) | [treatment-2](authoring/treatment-2/run.json) |
| 3     | [control-3](authoring/control-3/run.json) | [treatment-3](authoring/treatment-3/run.json) |
| 4     | [control-4](authoring/control-4/run.json) | [treatment-4](authoring/treatment-4/run.json) |
| 5     | [control-5](authoring/control-5/run.json) | [treatment-5](authoring/treatment-5/run.json) |

Replay an archived output from the repository root, for example:
`node benchmarks/tasks/modification/check.mjs benchmarks/results/authoring/control-1`.
Condition labels and reports are visible here because this is an authoring
record, not a blind human evaluation package.

## Application and retrieval observations

| Case          | Observation and evidence                                                                                                                                                                                       |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Generation    | [Feature output](authoring/application-feature/task.mjs) passes the independent feature checker; [agent report](authoring/application-feature/report.md) records its own checks                                |
| Refactoring   | [Shipping output](authoring/application-refactoring/task.mjs) passes the existing regression checker; [report](authoring/application-refactoring/report.md) describes before/after checks                      |
| Review, original case | [Report](authoring/application-review/report.md) retained but excluded: the fixture duplicated skill examples and contaminated the answer |
| Review, replacement case | [Revision 2 report](authoring/application-review-v2/report.txt) identifies cache-hit authorization bypass and unawaited persistence; source SHA-256 is unchanged |
| Architecture  | [Recommendation](authoring/application-architecture/report.md) preserves streaming/backpressure constraints and rejects unneeded plugin infrastructure; no implementation or memory measurement was performed  |
| Narrow naming | [Output](authoring/application-naming/task.mjs) changes only the parameter/reference; four literal parent behavior checks pass; [report](authoring/application-naming/report.md) names two relevant references |

Reference selections are self-reported because parent-visible tool-read traces
were unavailable. They do not establish native selective loading compliance.
The naming agent initially failed a relative path lookup, then found and read
the identical canonical skill source outside its scratch copy; a path-only
listing exposed unrelated filenames, not their contents. The feature agent also
reported a failed relative lookup before reading its correct scratch copy. The
architecture agent read the system using-superpowers instruction in addition to
the task-specific skill. These isolation/path deviations limit the pilot.

Independent final review found literal overlap between the original review
fixture and the skill's examples. That case cannot establish generalization; its
evidence is marked superseded and retained. Revision 2 uses distinct cache and
promise-lifecycle defects, both reproduced by executable parent checks. A fresh
consuming-agent run found both with scoped repairs using the corrected skill.
This is qualitative application evidence only, with no matched baseline or blind
scoring for the replacement case.

The bug-fix package was checked against its deliberately defective starter and a
temporary known-correct solution; no separate agent bug-fix trial was run. None
of these qualitative application cases is a repeated cross-host benchmark or
proof of human-readability gains.
