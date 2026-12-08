# Evaluation protocol

These tasks compare the same agent with and without Human Code. They are not
evidence of an improvement until runs and evaluations are collected.

1. Freeze the model version, reasoning setting, prompt, fixture revision, tools,
   environment, and skill revision. Record exact observed metadata; if the host
   does not expose a version or usage value, record null and the limitation.
2. Create a fresh context and fixture copy per trial. Give the agent only the
   task's prompt and fixture. Keep check.mjs, evaluator.md, reference answers,
   prior runs, and the rubric out of the candidate's readable inputs. In the
   experimental condition, additionally install the canonical skill and invoke
   it using the host's supported syntax. The baseline must not load its rules.
3. Repeat each category in both conditions. Predeclare repetition count and
   criteria before running; randomize order where possible. Authoring pilots
   that run controls first must report ordering and tuning bias.
4. Run evaluator checks against the candidate directory, for example:
   `node benchmarks/tasks/modification/check.mjs C:/scratch/candidate`.
   Feature and bug-fix starters intentionally fail. Modification passes the old
   contract and fails new requirements. Refactoring starts correct: it must pass
   before and after. Review/architecture use evaluator-only criteria instead.
5. Hash the fixture and prompt, preserve actual outputs and failures, and record
   scope changes. Label candidate outputs anonymously for human readers, hiding
   condition labels and agent explanations until scoring is complete.
6. Apply the [rubric](rubric.md), report variation and missing data, and separate
   functional correctness from subjective readability. Automated counts support
   judgment; they cannot replace it. Publish neither a causal improvement claim
   nor cross-agent compatibility based on a development pilot alone.

The six [task packages](tasks/) cover feature generation, bug fixing,
modification, refactoring, review, and architecture. Only fixture contents and
prompt.md are candidate-facing. Keep their scope fixed in paired runs. The core
skill does not require Node; only these development fixtures/checkers do.

Use [run-template.json](results/run-template.json) for metadata and see
[authoring-evaluation.md](results/authoring-evaluation.md) for actual development
observations. Never substitute an estimate for missing token usage.
