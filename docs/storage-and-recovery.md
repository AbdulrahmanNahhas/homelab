# Storage and recovery

## Start with data and hardware, not a filesystem

The storage recommendation is blocked on disk inventory, capacity, budget,
existing data, and recovery needs. Do not commit to “Btrfs SSD + ZFS HDD mirror”
just because the combination is technically possible.

Before installation, record privately:

- CPU, RAM, virtualization support, network interface, and available disk bays.
- Disk models, health, sizes, interfaces, and which contain existing data.
- Expected photo/video growth, library size, database size, and working space.
- Independent backup capacity, physical location, and offsite options.
- Encryption requirements, including unattended reboot versus manual unlock.
- Power reliability, restart behavior, and whether a UPS is justified.

Disk selection and partitioning are destructive operations that require a
separately reviewed plan and explicit authorization.

## Data classes

| Class | Examples | Proposed handling |
| --- | --- | --- |
| Irreplaceable originals | Family photos, personal documents, original research | Highest backup and restore priority |
| Irreplaceable metadata | Annotations, albums, reading progress, app databases, unpushed work | Back up alongside the associated content |
| Reproducible configuration | Git-tracked Nix code and deployment manifests | Multiple recoverable Git copies plus required secrets |
| Replaceable library content | Media or datasets that can legally be downloaded again | Backup scope depends on reacquisition cost |
| Derived data | Thumbnails, embeddings, transcodes, build output | Rebuild if affordable; keep if regeneration is expensive |
| Credentials and recovery material | age keys, repository passwords, administrator recovery codes | Independently recoverable, encrypted, tightly restricted |

Classification depends on the actual item. A unique media file is not
replaceable merely because it is in a media library. “Cache” is not permission
to discard human annotations stored in the same application.

## Filesystem choices

| Option | Why consider it | Decision conditions |
| --- | --- | --- |
| ext4 | Simple baseline for a small single-disk system | No need for filesystem-native snapshots; backup still required |
| Btrfs | Linux-native checksums, subvolumes, snapshots | Choose and verify the actual device/RAID profile; recovery familiarity matters |
| ZFS | Checksums, snapshots, replication, well-defined pool management | Disk topology, memory budget, kernel compatibility, replacement and expansion workflow |
| bcachefs | Potential future evaluation | Do not base irreplaceable storage on unverified maintenance/support claims |

There is no filesystem recommendation yet. A single filesystem may be easier
to operate than two; a mixed design must earn its additional complexity.
Redundancy and self-healing depend on the actual topology, not the filesystem name.

For any selected design, define free-space headroom, scrub/health monitoring,
mount-failure behavior, snapshot retention, and the replacement procedure.

Services must fail safely when their data disk is missing. They must not silently
start an empty library or write to the underlying system disk at an unmounted path.

## What each recovery layer does

| Mechanism | Helps with | Does not replace |
| --- | --- | --- |
| NixOS generations | Reverting system configuration/packages | Restoring user data or reversing database migrations |
| Btrfs/ZFS snapshots | Fast local recovery to earlier filesystem state | An independent backup after disk loss, theft, or host compromise |
| Mirrored disks | Some disk failures and availability | Recovery from deletion, ransomware, or fire |
| Encrypted versioned backup | Historical recovery to independent storage | Application consistency and restore testing |
| Offsite copy | Loss of the home or main hardware | Accessible keys, sufficient bandwidth, and a workable restore plan |
| Disko | Reproducing an approved disk layout | Saving existing contents or safely identifying disks |

Restic is a proposed backup tool, not yet deployed. Its snapshots are backup
records; they should not be confused with local filesystem snapshots.

## Proposed backup design

Aim for a 3-2-1-style strategy for irreplaceable data: the working copy, an
independent local copy, and an offsite copy, with independent failure exposure.
Actual media and destinations remain open. A second folder on the same disk is
not an independent copy.

At least one recovery copy should resist deletion by a compromised server.
Options include a rotated disconnected disk or a destination with appropriately
enforced append-only/immutable controls. Encryption alone does not stop deletion.

Backup design must specify:

1. Data sources and exclusions, including externally mounted libraries.
2. Application-consistent capture method and acceptable pause.
3. Schedule, retention, repository capacity, and overdue-backup threshold.
4. Credentials available to the backup writer versus the pruning operator.
5. Independent key custody and how to recover without the original host.
6. Integrity checks, sample restores, and full application restore exercises.
7. Failure alerts that reach a person outside the failed host.

Do not choose numerical retention or recovery targets until data volume,
budget, and acceptable loss have been discussed.

## Database and file consistency

A backup tool copying a running database directory does not automatically
produce a recoverable database. Use a supported logical dump or a correctly
coordinated physical backup.

For applications coupling databases and files:

- Prefer quiescing writes or stopping the relevant writers for a consistent capture.
- If continuous operation is required, follow the app's documented consistency method.
- Capture the app version, database version/extensions, configuration, and mount mapping.
- Treat a failed or incomplete database export as a failed backup.
- Restore to an isolated destination before considering a live restore.

Immich specifically needs **both asset files and the database**. Its documented
backup ordering and restore behavior must be matched to the installed release.
Its built-in database backups are not a complete photo backup.
See [the reviewed source](reference/sources.md#reviewed-primary-sources).

File synchronization is also not backup. Deletion, corruption, and ransomware
can propagate between synchronized devices.

## Recovery targets

For each accepted data class, record:

| Field | Meaning |
| --- | --- |
| RPO | Maximum acceptable amount of recent data loss, expressed as time |
| RTO | Maximum acceptable time to restore useful service |
| Restore scope | Individual file, application, disk, or entire host |
| Recovery owner | Who can act, including if the administrator is unavailable |
| Required material | Keys, credentials, software versions, independent instructions |
| Evidence | Date and outcome of the last relevant restore exercise |

These are currently unset. Backup frequency alone does not establish RPO if
jobs fail; advertised download speed alone does not establish RTO.

## Whole-host loss: intended sequence

This is a design outline, not an executable runbook:

1. Obtain recovery instructions and keys without relying on the failed server.
2. Prepare replacement hardware and confirm the approved disk plan.
3. Recover the configuration revision and compatible deployment artifacts.
4. Establish restricted local administration and storage.
5. Recover only the secrets needed for the next restoration step.
6. Restore a priority application's database and files as a matched recovery set.
7. Verify content, permissions, and ordinary client behavior.
8. Re-enable access, resume backups, and verify the next successful backup.
9. Restore lower-priority services and rebuild disposable data later.

Avoid circular recovery: backup credentials must not exist only in a password
manager whose only copy is inside that backup.

## Persistence and reinstallability

Disko and ephemeral-root patterns are optional later improvements. First make
all state explicit and prove recovery with a conventional install.

If ephemeral storage is adopted later, include service state, SSH host keys,
machine identity where required, secret material, database state, and Caddy
state in a reviewed persistence inventory. Rebuilding a system is not the same
as restoring it.
