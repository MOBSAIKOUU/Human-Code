# Review: document service

Review task.mjs for concrete correctness, security, and maintainability issues.
The document object and user object are trusted authenticated server-side values.
Every user may edit only documents they own; the client-controlled patch may
contain arbitrary fields. The caller needs to know whether persistence succeeded.
Findings should identify the affected location, consequence, and proportionate
repair. Distinguish defects from stylistic preferences. Do not edit any files.
