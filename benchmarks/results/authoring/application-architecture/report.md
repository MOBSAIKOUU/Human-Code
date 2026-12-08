# Agent final response (verbatim)

Recommend one export function with a sequential cursor loop, plus two ordinary functions that incrementally write a CSV row or a JSON Lines row. Select the row writer once, before requesting the first row. Reject unsupported formats immediately.

This function parameter is a useful abstraction: format encoding varies, while cursor lifetime, cancellation, backpressure, and error handling stay together. Two static implementations need no class hierarchy, registry, plugin loader, or dependency. Keeping format handling inside the loop would also work, but selecting once makes the caller’s choice and shared lifecycle clearer.

The execution flow is:

1. Validate the format and establish cursor and sink ownership.
2. Select the CSV or JSON Lines writer.
3. Request one row.
4. Incrementally encode that row, awaiting every sink write before continuing.
5. Release references to that row before requesting the next.
6. On exhaustion, perform the agreed sink flush/finalization.
7. Release the owned cursor through structured cleanup on success, failure, or cancellation.

The memory requirement rules out assembling the entire export **and assembling an additional complete encoded row**. CSV quoting and JSON escaping can enlarge a row substantially. Writers should scan existing values and emit delimiters, escaping, and bounded fragments directly through the sink’s fixed buffer. Splitting a completed serialization afterward does not satisfy this requirement. Cursor prefetch, driver buffering, sink queues, and encoding conversions must also obey the budget; awaiting writes alone does not establish that they do.

Define the row contract explicitly. CSV needs stable column order, a specified null/type representation, delimiter and record-ending rules, and correct quoting of commas, quotes, and line breaks; embedded quotes are doubled. JSON Lines needs one valid JSON value followed by a newline, with string escapes preventing embedded physical line breaks. Specify supported values and handling of unsupported numeric or object values rather than relying on incidental serializer behavior.

For arbitrary nested JSON, incremental serialization may require traversal state proportional to nesting depth. A literal “one row plus sink buffer” limit must account for that state: use a bounded schema/depth with bounded serializer state, or establish a traversal approach that meets the strict budget. A general serializer cannot simply be assumed compliant.

Cancellation must reach pending cursor reads and sink writes; checks between iterations alone cannot interrupt blocked I/O. On cancellation, encoding failure, cursor failure, or sink failure, stop reading immediately and clean up the owned cursor. Preserve the primary failure if cleanup also fails. Make sink ownership explicit: a borrowed sink remains caller-owned; an exporter-owned sink is finalized on success and aborted on failure. Partial output is possible, so do not promise atomic completion or automatically retry writes that might already have taken effect.

Checks should include:

- **Format correctness:** independently specified expected output for empty input, multiple rows, empty/null values, Unicode, quotes, delimiters, CR/LF, escaped JSON characters, and supported nested values. Include values spanning buffer boundaries and very large individual fields.
- **Backpressure:** hold a sink write pending and verify that no further row is requested and no unbounded writes accumulate.
- **Resource bounds:** inspect serializer and driver allocations, then compare live-memory behavior for increasing row counts at fixed row size. Separately increase field size to expose whole-field or whole-row serialization copies.
- **Failure paths:** inject cursor, encoding, write, finalization, cancellation, and cleanup failures; verify prompt termination, resource release, and preservation of the primary error.

The trade-off is explicit: incremental encoding adds complexity because the stated memory contract requires it. Ordinary functions and one visible lifecycle loop keep that complexity local. Function or line counts would not establish quality.

This was a design assessment only. No implementation, tests, or memory measurements were available or run, and no files were changed.

Files actually read:

- `application-architecture/prompt.md`
- `application-architecture/context.md`
- `application-architecture/human-code/SKILL.md`
- Its references: `abstractions.md`, `functions.md`, `control-flow.md`, `error-handling.md`, `performance.md`, and `testing.md`
- The system `superpowers/using-superpowers/SKILL.md`, whose subagent instruction excludes its workflow here.

