# Evaluation rubric

First gate correctness and security against the task contract. A regression,
unauthorized access, silent data loss, or required-resource violation is a failed
gate; readability cannot compensate. Report each gate separately.

For each dimension, use 1 (blocks understanding/change), 2 (substantial effort),
3 (understandable with some navigation), 4 (clear with minor friction), or 5
(clear from the relevant code and context). Explain the concrete evidence; do
not compute a universal weighted quality score.

| Dimension | Question and observable anchor |
| --- | --- |
| Discoverability | Can a new maintainer locate the responsibility from names and structure? At 1 it is hidden/misplaced; at 5 its entry point is apparent. |
| Comprehensibility | Can a reader explain behavior and intent? At 1 important semantics are obscure; at 5 names and structure express them. |
| Traceability | Can a reader follow execution/data flow? At 1 it crosses unexplained indirection; at 5 the path is evident. |
| Predictability | Do names and visible contracts match effects/failure? At 1 they mislead; at 5 behavior follows the visible contract. |
| Modifiability | Can the specified next change be made safely? At 1 it forces unrelated edits; at 5 the responsible change is contained and checked. |
| Locality | How much unrelated context is needed? At 1 readers chase scattered details; at 5 necessary facts are near their use. |
| Consistency | Do similar responsibilities follow established conventions? At 1 unexplained variations impede navigation; at 5 relevant conventions are coherent. |

Also record identifiable unnecessary abstractions, dependency additions and their
justification, unrelated modifications, and actual input/output/total tokens if
available. Do not treat fewer files, shorter functions, or fewer lines as proxies
for a higher score. Note justified exceptions and language idioms.

Use blind human readers where possible; record evaluator identities/method and
disagreements. A single author's unblinded judgment is developmental evidence,
not a blind human benchmark. Report per-run scores, failures, distribution, and
limitations, including unknown backend model snapshots and ordering effects.
