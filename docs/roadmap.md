# Possible delivery stages

## Not an approved release plan

These are discussion scaffolding. The first release, application order, budget,
and dates are intentionally unset.

A stage is complete when its outcome is demonstrated—not when a list of tools
has been installed. The stages may change or be combined after discussion.

## Stage A: establish constraints

**Outcome:** we know what we are building and what it can safely depend on.

- Choose the first useful workflow and intended users.
- Identify actual hardware, disks, existing data, and network constraints.
- Set initial recovery priorities, acceptable loss, and acceptable downtime.
- Agree privacy/external-service boundaries and maintenance budget.
- Resolve which parts of the original proposal are preferences versus ideas.

**Exit evidence:** explicit answers to the blocking
[discussion questions](decisions.md#questions-for-our-next-discussion)
and accepted decisions for the first slice.

No installation or data migration is implied.

## Stage B: prove the recovery foundation

**Outcome:** a minimal host can be administered, rebooted, and recovered.

Potential scope:

- Minimal NixOS host configuration and restricted local administration.
- Reviewed storage/mount and runtime secret approach.
- Independent backup destination and independently recoverable keys.
- Backup and isolated restore of disposable representative state.
- Essential health and failure notification.

**Exit evidence:** reboot behavior and a recovery exercise work without the
dashboard, assistant, graphical session, or original interactive shell.

Defer remote access if it is not needed to validate this slice.

## Stage C: one complete user workflow

**Outcome:** one person can use one service reliably with a tested recovery path.

Choose exactly one primary workflow after discussion. Examples—not a prescribed order:

- Upload and recover a small photo collection.
- Synchronize a small document folder, including a deliberate conflict and restore.
- Use a remote development workspace and recover unpushed work.
- Collect and retrieve a small research source set with preserved annotations.

**Exit evidence:** client use, permissions, backup/restore, reboot, and one
representative update are demonstrated on noncritical data before migration.

Do not add every family application to make the slice feel complete.

## Stage D: remote and multi-user use

**Outcome:** the proven workflow is usable by its intended people and devices.

- Resolve external reachability, DNS, and certificate trust.
- Enroll devices individually and test revocation.
- Verify cross-user access boundaries.
- Document short user onboarding and administrator recovery.
- Confirm behavior from a real external network and during internet outage.

This may move earlier if remote development is the selected first workflow.

## Stage E: grow deliberately

**Outcome:** each additional service adds clear value without undermining the foundation.

- Add applications one at a time with the same service acceptance gate.
- Introduce a simple dashboard when navigation or status needs justify it.
- Establish research capabilities based on real source/analysis workflows.
- Add bounded background processing and measure resource contention.

**Exit evidence:** new services meet their own acceptance criteria and existing
workflows remain usable under representative load.

## Stage F: isolated automation and assistant experiments

**Outcome:** automation provides value inside tested permissions and resource limits.

- Isolated agent execution with no broad host or family access.
- One narrow read-only assistant use case on synthetic or approved data.
- Source-level authorization and prompt-injection tests.
- Optional external-device compute only with explicit participation.

**Exit evidence:** negative security tests and failure handling work, not only
successful demos.

Write-capable assistant tools, cameras, richer smart-home control, a native
desktop client, a TV shell, and private Git hosting remain separate decisions.

## Stop conditions

Pause expansion if:

- No independent tested recovery exists for newly introduced important data.
- Maintenance effort exceeds the agreed budget.
- Essential services suffer under optional compute load.
- A required access boundary cannot be enforced.
- A candidate's deployment or upgrade path is unsupported or unclear.

Removing or deferring a feature is a valid outcome. The objective is a usable
homelab, not completion of the original application list.
