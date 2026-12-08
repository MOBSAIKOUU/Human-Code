# Philosophy

Readable code reduces the work a person must do to understand an operation and
change it safely. That work includes finding the responsible code, inferring
intent, following effects, checking assumptions, and anticipating consequences.
An implementation can be concise yet require extensive mental reconstruction;
it can also be longer because it exposes the right facts near their use.

Human Code uses seven dimensions:

| Dimension | Meaning |
| --- | --- |
| Discoverability | How readily the responsible code can be located |
| Comprehensibility | How readily behavior and intent can be understood |
| Traceability | How readily execution and data flow can be followed |
| Predictability | Whether visible names/structure match actual behavior |
| Modifiability | Whether changes can be made without unintended consequences |
| Locality | How little unrelated context a reader needs |
| Consistency | Whether similar responsibilities follow coherent conventions |

These dimensions can trade off. A helper can name a useful concept while adding
a jump; a shared module can remove duplicated knowledge while moving facts away
from a caller. Judge the concrete result in its language, domain, architecture,
and expected maintenance tasks. Existing conventions help readers predict where
things live, but cannot justify an unsafe or incorrect practice.

Traditional principles are useful questions, not automatic answers. DRY asks
whether knowledge must evolve together; similar syntax can represent distinct
policies. KISS asks whether complexity serves a real requirement. YAGNI questions
speculative reuse, without erasing known future requirements already in scope.
Separation of concerns helps when responsibilities change independently; arbitrary
decomposition can scatter a single coherent operation. Design patterns and
inheritance are tools for actual contracts, not milestones for mature code.

Correctness, security, data integrity, user constraints, and required performance
bound the choices. An unbounded buffer cannot become acceptable because it looks
clearer when the task requires bounded memory. A structural refactor cannot
quietly alter ordering or failure behavior. Focused edits should not become an
excuse to redesign unrelated modules.

The [coordinator](../skills/human-code/SKILL.md) supplies priorities and workflow;
its references define concrete decisions with contexts and exceptions. A small
set of relevant instructions should inform the current task instead of consuming
context with an entire engineering manual. Documentation and benchmarks remain
outside the installed bundle.

Readability is ultimately evaluated by people doing real work. Automated checks
can expose a broken link, failed contract, or scope violation, but cannot prove
that code is easier to understand. The [evaluation protocol](../benchmarks/README.md)
therefore separates behavioral evidence, resource claims, and human judgments.
