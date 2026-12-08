# Installation

Human Code has one canonical source directory:
[skills/human-code](../skills/human-code/). Copy that entire directory, including
references and agents/openai.yaml. The core needs no package manager, runtime,
network access, or other skills. Do not copy repository docs or benchmarks into
the installable directory.

Official documentation checked on 2026-12-08:

- [Agent Skills specification](https://agentskills.io/specification): portable
  SKILL.md metadata, relative references, and progressive disclosure.
- [OpenAI skill guide](https://learn.chatgpt.com/docs/build-skills): discovery,
  explicit invocation, and optional agents/openai.yaml.
- [OpenAI manual skill installation table](https://developers.openai.com/api/reference/cli):
  project/user skill paths for Codex and Claude Code.
- [Claude Code skill guide](https://code.claude.com/docs/en/skills): project/user
  locations, slash invocation, and supporting files.

These sources establish the intended installation procedure. They do not prove
this draft was executed successfully in either native host; see
[verification status](verification.md).

## Choose a destination

| Scope | Codex parent directory | Claude Code parent directory |
| --- | --- | --- |
| A project | `<project>/.agents/skills/` | `<project>/.claude/skills/` |
| Your local projects | `~/.agents/skills/` | `~/.claude/skills/` |

The final path must end in `human-code/SKILL.md`, not
`human-code/human-code/SKILL.md`. A user installation applies to local hosts that
read that home directory; remote/cloud environments may need their own project
installation. Do not assume a local user copy is transferred to a cloud session.

## PowerShell example

Run from this repository. Replace the target project path. This example installs
into Codex's project scope; use `.claude\skills` instead for Claude Code.

```powershell
$skillSource = (Resolve-Path -LiteralPath '.\skills\human-code').Path
$targetProject = (Resolve-Path -LiteralPath 'C:\path\to\your-project').Path
$skillParent = Join-Path $targetProject '.agents\skills'
$targetSkill = Join-Path $skillParent 'human-code'
if (Test-Path -LiteralPath $targetSkill) {
    throw 'Human Code already exists here; review and update that installation explicitly.'
}
New-Item -ItemType Directory -Force -Path $skillParent | Out-Null
Copy-Item -LiteralPath $skillSource -Destination $targetSkill -Recurse -ErrorAction Stop
Get-Item -LiteralPath (Join-Path $targetSkill 'SKILL.md')
```

For user scope, replace the `$skillParent` assignment with one of:

```powershell
# Codex
$skillParent = Join-Path ([Environment]::GetFolderPath('UserProfile')) '.agents\skills'
# Claude Code
$skillParent = Join-Path ([Environment]::GetFolderPath('UserProfile')) '.claude\skills'
```

Use the rest of the copy example after the chosen assignment. Admin rights and
symlinks are unnecessary. Keep changes in the canonical source and deliberately
update deployment copies; do not edit parallel copies as independent standards.

## Invoke and check discovery

Start a fresh host session in the target project for a reproducible smoke test.
In Codex, use `/skills` or the `$` skill selector and select Human Code, then try:

```text
$human-code review this function for concrete readability and correctness issues
```

In Claude Code, invoke the skill at the start of the message:

```text
/human-code review this function for concrete readability and correctness issues
```

Automatic matching remains enabled. The portable identifier is lowercase and
hyphenated; the display name is Human Code. Supplying a slash command in a shell
or assuming a typed display name is the identifier is not an invocation test.

Verify four separate things: the host discovers the skill; explicit invocation
loads SKILL.md; a representative task reads only the relevant references; and
the task completes with its contract preserved. Inspect actual traces/files where
available instead of relying on an agent's claim that it loaded them. A
review-only request should leave source files unchanged.

If discovery fails, check the final path, frontmatter, host's actual project/home
scope, and current host documentation. Claude Code documents `/reload-skills`
for picking up changes. A fresh session provides a clean check without changing
host configuration. Do not claim compatibility until a native run is observed.
