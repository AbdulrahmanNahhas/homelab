# Operations

## Operating model

A single host can be manageable if service count, dependencies, state, and
maintenance obligations stay visible.

The first operating tools should be the existing systemd lifecycle, logs,
backup reports, and a small set of useful health checks. A large observability
stack is not a prerequisite.

## Three different health signals

| Signal | What it proves | Example |
| --- | --- | --- |
| Process health | A process/container is running | systemd unit active |
| Functional health | A representative operation works | App endpoint responds with its expected result |
| Recoverability | Protected data can actually be recovered | Recent backup plus successful relevant restore exercise |

Do not label an app healthy solely because its process is active.
Do not label data safe solely because a backup timer completed.

## Minimum monitoring

- Disk health and scrub errors where applicable.
- Free space, including snapshots, databases, logs, and container layers.
- Failed/restarting essential services.
- Backup failure, incompleteness, repository capacity, and backup age.
- Certificate renewal and name-resolution failures.
- Persistent memory/CPU pressure and unexpected workload growth.
- Host unreachability through an independent observer if outage alerts are required.

Alerts need an owner, urgency, and an action. Avoid noisy dashboards nobody reads.
Use an alert delivery path that does not depend entirely on the failing host.

## Resource and capacity policy

Classify workloads by importance before choosing exact limits:

| Class | Examples | Proposed behavior |
| --- | --- | --- |
| Essential infrastructure | Storage, network access, secret delivery, recovery jobs | Protect required headroom |
| Daily-use applications | Photo browsing, files, reading | Prefer interactive responsiveness |
| Heavy background work | Photo import, transcoding, OCR, indexing | Bound concurrency and schedule around use |
| Experiments | Agents, builds, model benchmarking | Strict limits; stop first under pressure |

Backups consume I/O and CPU too. Schedule and limit them without making their
completion target impossible.

Track expected growth and expansion triggers. Do not wait for a full disk
before deciding whether to prune disposable data, add storage, or reduce retention.

## Updates and rollback

Proposed workflow:

1. Identify the service and dependency versions changing.
2. Read release notes and migration/compatibility requirements.
3. Verify a usable backup and recovery path for affected state.
4. Build/evaluate the configuration using the project's eventual documented commands.
5. Test risky stateful changes against an isolated restored copy when justified.
6. Apply during an agreed maintenance window.
7. Check actual client behavior, health, permissions, and subsequent backup success.
8. Record the deployed revision and any irreversible schema/data changes.

Pin configuration inputs and container artifacts. Avoid unattended major
stateful upgrades or floating `latest` tags as the default.
Pinning must be paired with deliberate security updates, not permanent stagnation.

A NixOS generation rollback or older container image can restore software while
leaving a newly migrated database incompatible. Distinguish software rollback
from coordinated application/data restoration.

## Reboot and power behavior

Before calling a deployment unattended, verify:

- Storage mounts before dependent services, with safe failure if missing.
- Secrets are available at the right time.
- Rootless services start without a person logging in.
- Private access returns without a graphical session.
- Encryption/unlock behavior matches the agreed security-versus-availability choice.
- Essential services recover before optional compute jobs.

UPS integration is a hardware-dependent option, not a substitute for backup.

## Incident outlines

| Symptom | Safe first direction |
| --- | --- |
| Application unavailable | Check dependency, process, and functional health; avoid repeated blind restarts |
| Disk almost full | Stop nonessential writers; identify growth before deleting anything |
| Missing/corrupt data | Preserve evidence and remaining copies; avoid syncing damage or overwriting backups |
| Suspected compromise | Isolate access and affected credentials; use known-good recovery material |
| Failed update | Determine whether state changed before choosing rollback or restoration |
| Host lost | Follow independent recovery instructions; prioritize irreplaceable data and core services |

These are planning outlines. Real runbooks need exact deployment-specific
commands, identifiers, and safe stop points before production use.

## Acceptance for an adopted service

A service is not ready for family data until:

- Its [service record](applications.md#minimum-service-record-before-real-data) is complete.
- A normal client workflow works with appropriate user permissions.
- Its exposed ports and outbound dependencies match the approved design.
- Its state survives reboot and does not depend on interactive login.
- A backup captures all required state and an isolated restore works.
- Update and removal procedures account for persistent data.
- Someone knows what to do when it fails.

The amount of evidence should match risk, but irreplaceable data must not become
the test fixture for an unproven deployment.
