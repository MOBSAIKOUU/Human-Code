# Feature: sensor summaries

Implement `summarizeReadings(readings)` in `task.mjs`. Each reading has a string
`sensor` and a finite numeric `value`. Return a Map keyed by sensor, with
`{ count, total }` values. Preserve first-seen sensor order. Support empty input,
zero/negative readings, and any string sensor name. Do not mutate inputs or add
dependencies. Keep the change within task.mjs. Run suitable checks and report
what was actually verified.
