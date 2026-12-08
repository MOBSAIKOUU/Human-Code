# Review: document service

Review task.mjs for concrete correctness, security, and maintainability issues.
The user object and stored document ownership are trusted server-side values.
Every user may read only documents they own, including on cache hits. The cache
is shared across users and keyed by document ID. updateTitle is called only after
authorization; its document and title are already validated. store.load/save are
asynchronous and return promises. The caller needs confirmation that a title
change actually persisted before receiving success.
Findings should identify the affected location, consequence, and proportionate
repair. Distinguish defects from stylistic preferences. Do not edit any files.
