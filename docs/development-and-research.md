# Development and research

## Development model

Keep repository hosting, workspace location, environment reproducibility, and
execution isolation as separate decisions.

| Concern | Proposed default | Revisit when |
| --- | --- | --- |
| Primary Git remote | Keep the existing remote | Privacy, offline hosting, or governance creates a concrete need |
| Workspace | Server clone for projects benefiting from remote compute | Local latency, portability, or offline work is more important |
| Environment | Project-owned Nix/devenv environment | Project compatibility requires another supported workflow |
| Interactive session | SSH and compatible remote-editor workflow | Actual clients need another transport |
| Parallel edits | Separate worktrees | Branch/task lifecycle needs additional tooling |
| CI | Keep the existing CI initially | Private resources or builds justify another runner |
| Code backup | Include unpushed work and unique artifacts | A verified alternative protects the same state |

Do not assume every repository currently uses GitHub. If GitHub is used, keeping
it does not require using Copilot, cloud agents, or any hosted AI.

Forgejo is a candidate for a specific self-hosting need, not an initial
requirement. A local repository mirror is not a backup of uncommitted work,
and a mirror on the same disk does not protect against disk loss.

## Trusted remote development

Start with one trusted person's workspace:

- Project-local reproducible tools; no global ad hoc tool installation.
- Credentials scoped to the project and kept outside repository contents.
- Limits on builds, test databases, and background processes.
- Explicit treatment of unsaved editor buffers, uncommitted files, and unpushed commits.
- A reconnectable terminal workflow where useful; Zellij or a similar tool
  solves session continuity, not backup or isolation.

Mosh is optional. Its network requirements and client support should be reviewed
separately; SSH over WireGuard may already be sufficient.

Do not promise that every editor can use the same remote setup. Validate the
actual editor and client OS, including port forwarding and reconnect behavior.

## Agent execution

Treat code and dependency installation as potentially hostile even when the
agent is trying to help.

Recommended progression:

1. Human-run development environment for trusted work.
2. Supervised disposable task with minimal permissions.
3. Separate-kernel sandbox for autonomous or higher-risk execution.
4. Only after isolation tests, narrowly scoped integration with approved tools.

Nix shells, containers, and VMs are not a simple automatic escalation ladder.
Choose according to the task's data and threat model.

### Task contract

Before starting an agent task, define:

- Repository, revision, disposable workspace, and permitted output destination.
- CPU, RAM, disk, process count, elapsed-time limit, and cleanup ownership.
- Network destinations, including whether package downloads are allowed.
- Credentials, preferably none; otherwise short-lived, task-specific tokens.
- Allowed tools and any actions requiring approval.
- How a human reviews changes before they enter a trusted workspace.
- How logs are redacted and how long workspace artifacts remain.

Never grant access to host SSH keys, the deployment repository's decrypted
secrets, family datasets, backup repositories, or container-control sockets
merely to make an agent task convenient.

### Isolation acceptance

Test that a disposable workload cannot:

- Read a host-only marker outside its approved mounts.
- Reach family, database, or administrative services.
- Exhaust resources reserved for household workloads.
- Persist a service or process after the task is destroyed.
- Push code or call external paid services without an explicit capability.

These are future implementation tests, not claims about an existing sandbox.

## CI and self-hosted runners

A CI runner on the family host can execute repository-controlled code with its
available permissions. Do not accept public fork jobs or untrusted pull requests
on a privileged persistent runner.

If local CI becomes necessary, use disposable isolated runners, restricted
credentials/network access, and the same task boundaries as agents.

## Research data lifecycle

Use a clear flow:

1. **Acquire:** preserve source, retrieval time, license, and access restrictions.
2. **Store:** identify the authoritative original and its owner.
3. **Annotate:** keep human notes separate from disposable extraction output.
4. **Process:** record code/environment revisions and input identifiers.
5. **Index:** include only authorized content and preserve source references.
6. **Review:** distinguish source statements, machine extraction, and interpretation.
7. **Archive or delete:** apply retention, access changes, and index cleanup.

Avoid a universal shared “research database” until the actual data shapes and
workflows are understood. A directory of sources plus a reproducible analysis
may be a better first slice.

## Compute policy

The home host should carry only the workloads its measured capacity can support.
Reserve resources for essential apps, storage, and backups before admitting
builds, OCR, indexing, transcoding, or models.

The MacBook M4 and RTX 5060 laptop mentioned in the proposal are unconfirmed
resource assumptions. If available, treat them as optional workers:

- The core system remains usable when they are asleep or away.
- Their owners explicitly opt into sharing compute and data.
- Remote model execution transfers data; it is not “local to the server.”
- No shared distributed-compute platform is required for an initial experiment.

Measure one real workload before deciding whether CPU inference is acceptable,
whether GPU acceleration is needed, or whether a dedicated GPU is worth buying.
