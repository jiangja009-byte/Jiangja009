# Shared AI development handoff

Status: coordination protocol only; automatic quota-based switching is not enabled.

Before work: inspect current branch, latest commits, open pull requests and existing handoff notes. Do not overwrite another worker's changes. Use separate branches for concurrent work.

After each work session: commit actual changes and record branch, commit SHA, completed tasks, tests actually run, failures, blockers, and next actionable task. Never claim unrun tests passed.

Handoff: when the current worker cannot continue, save work and mark it ready for the next worker. Only claim ownership when no other worker is editing the same module. Quota-based switching requires a verified quota signal and supported task launcher; do not assume either exists.

Keep credentials, personal information and secrets out of repository files. Preserve existing acceptance criteria.

## Session history

Read [HANDOFF.md](HANDOFF.md) and compare the latest GitHub heads, including unmerged branches and PRs, before editing. Verify any newer ChatGPT work against the actual files. Append new evidence after each session. If an official remaining quota signal reaches 1%, save and hand off before starting new work. No signal or automatic switch is configured.
