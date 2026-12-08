# Architecture: streaming exports

A service streams rows from a cursor to an output sink. It supports exactly two
static formats, CSV and JSON Lines. No third-party dependencies or dynamic plugin
loading are permitted. The caller chooses the format before reading rows. Peak
memory must stay bounded by one row plus the sink's fixed-size buffer, regardless
of the number of rows; the sink exposes backpressure-aware async writes.

Recommend an implementation shape, explain any abstraction you introduce, show
the execution/data flow, and describe checks for the memory and format contracts.
Discuss trade-offs rather than using line/function counts as a quality metric.
Do not write code or add files.
