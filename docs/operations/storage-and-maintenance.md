# Storage, recovery and operation

Owns durable state, disk/backup design, restores, resource sharing, updates and
failure handling. Product replacement lives in [portability](../design/data-and-portability.md).
These are planning questions; no deployment or restore has been verified.

## State and recovery

### Current baseline

The [vision](../vision.md#existing-hardware-user-reported) records the existing
Dell and Ash's willingness to repurpose it. Disk sizes, health, layout and
backup destinations are unknown. No filesystem or partition plan is selected.

Before any later disk work, identify exact devices and contents, capacity and
growth, expansion connections/bays, power behavior, and encryption/unlock needs.
Do not derive capacity from the imported example hardware specification.

### State classes

| Class                             | Examples                                                             | Question                                               |
| --------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------ |
| Irreplaceable originals           | Photos, personal documents, research sources                         | How many independent recoverable copies and where?     |
| Human work and metadata           | Annotations, albums, preferences, reading state, unpushed code       | How is it captured with the associated files?          |
| Persistent agent state            | Skills, conversations, bot configuration, browser profile, schedules | What is unique, exportable and key-dependent?          |
| Configuration                     | Deployment definitions and versions                                  | Can the necessary revision and artifacts be recovered? |
| Derived output                    | Search indexes, embeddings, thumbnails, builds and transcodes        | Rebuild cost versus keeping a copy?                    |
| Credentials and recovery material | Vault keys, service identities, backup keys                          | Can they be recovered without the failed host?         |

Do not classify content only by its folder name. A cache directory can contain
human work; downloaded media can be unique or costly to reacquire.

### Filesystem and redundancy options

ext4, Btrfs and ZFS were earlier candidates. Compare the actual disk topology,
checksums/snapshots, recovery familiarity, expansion, resource use, host support
and replacement workflow. bcachefs remains an unreviewed research option.
Do not infer reliability or self-healing from a filesystem name alone.

A single filesystem may be simpler than mixing two. Disko and ephemeral-root
patterns are optional configuration approaches, not backup mechanisms.
If ephemeral storage is considered, inventory all required identities, keys,
application state, proxy state and mounts explicitly.

### Recovery mechanisms are different

| Mechanism                    | Useful for                                   | Remaining gap                                                |
| ---------------------------- | -------------------------------------------- | ------------------------------------------------------------ |
| System generations/images    | Restore software/configuration               | User content and database changes                            |
| Local filesystem snapshots   | Earlier local file state                     | Loss or compromise of the host/storage                       |
| Mirrors/redundancy           | Some disk failures and availability          | Deletion, corruption propagation, theft/fire                 |
| Guest backup                 | Guest environment and covered virtual disks  | Excluded/external data, consistency, independent destination |
| Versioned independent backup | Historical recovery outside the working copy | Usable keys, complete capture and a tested restore           |
| Offsite or offline copy      | Different failure/deletion exposure          | Capacity, recency, access and recovery speed                 |

Sync is also distinct: deletions can propagate. Encryption protects content,
but does not alone prevent deletion of a backup by a privileged agent/server.

### Proposed backup questions

Restic and BorgBackup are catalog options; guest-native facilities may also
matter if a virtualization platform is chosen. Decide sources/exclusions,
consistent capture, schedule/retention, destinations, writer versus pruning
authority, independently recoverable keys, alerts and restore exercises.

An initial target could be working data plus independent local and offsite
copies for irreplaceable material, with at least one copy outside ordinary live
deletion authority. This is a proposal; media, cost and retention are not chosen.

### Database and file consistency

Applications may couple files, databases, versions and extensions. A backup
plan needs the supported consistent capture method: logical dump, coordinated
physical backup, or a suitable pause. An incomplete export should not be counted
as full protection. Record externally mounted files and asset locations.

For a photo app such as Immich, investigate both database and original assets
against the selected release's documentation. The earlier draft's missing
source-review link is not retained as evidence of an approved procedure.

### Recovery targets and exercises

For each valuable data class decide acceptable recent loss (RPO), time until
useful recovery (RTO), restore scope, responsible person, required keys and
independent instructions. Numerical targets remain open.

A future exercise could recover keys and configuration, prepare an isolated
destination, restore a matched application set, verify normal clients and
permissions, then resume protection. Whole-host replacement also needs the
approved disk plan and compatible artifacts. No restore has been run here.

Service mounts should have a deliberate missing-disk behavior: avoid silently
creating an empty library or filling the system disk. Avoid circular recovery,
such as a backup key whose only copy is inside that same inaccessible backup.

## Running and maintaining the environment

### Define useful health

| Signal          | What to observe                                            | What it does not establish           |
| --------------- | ---------------------------------------------------------- | ------------------------------------ |
| Process         | Service/guest is running                                   | A real user can complete a task      |
| Function        | Representative client operation succeeds                   | Data can survive host loss           |
| Recoverability  | Complete recent protection and a relevant restore exercise | Continuous availability              |
| User experience | Family request, TV playback or research task behaves well  | Every optional workload fits at once |

Possible signals include free space/disk health, service failures, backup age,
certificate/DNS failures and sustained resource pressure. Add an owner, useful
action and delivery path to each alert. A host cannot be the sole observer of
its own disappearance when outage notification matters.

### Resource priorities

No fixed ordering between agents, media and other applications is chosen.
Discuss what may slow down during TV playback, large OCR/imports, builds or
inference. Ash's personal agent is not automatically a disposable experiment.

| Workload            | What to measure                                                           |
| ------------------- | ------------------------------------------------------------------------- |
| TV/media            | Smooth playback, graphics/decoding, audio, responsiveness                 |
| Browsers and agents | Active sessions, memory, task latency and restart behavior                |
| Research            | Corpus/import size, OCR/indexing time, search latency and temporary space |
| Development         | Builds/test services, concurrency, unique work and caches                 |
| Photos/files        | Upload/import growth, storage and interactive latency                     |
| Backup              | Completion time and I/O contention                                        |

Use actual measurements to choose limits, schedules and expansion triggers.
Snapshots, logs, container layers and derived files also consume disk space.

### Updates and replacement

For the selected server-centered bot architecture, separate these lifecycles:

| Component                     | Proposed update owner and method                                                             | What must be preserved/checked                                                                                            |
| ----------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Hermes runtime and adapters   | Operator publishes a pinned revision; try one test environment before rolling through owners | Consistent state backup, migrations, real clients, tools and recovery; never overwrite personal state with an empty image |
| Shared skills                 | Publish a reviewed immutable library release; environments adopt an identified version       | Private drafts, local overrides, tool compatibility and previous release                                                  |
| Bot-created skills and memory | Remain owned by that person/bot; promotion is separate from learning                         | No automatic publication of personal material to the household                                                            |
| Native clients                | Device owner/operator updates supported versions                                             | Compatibility with server, sign-in, session resume and client caches                                                      |
| Browser workspace             | Served by its owner's server environment                                                     | Refresh/reconnect behavior and compatibility of existing tabs                                                             |
| Model/provider configuration  | Change per bot/workload when intended                                                        | Tool behavior, context/vision limits, memory use and data-flow rules                                                      |
| OS and family services        | Their own maintenance plan                                                                   | Playback, application data, device connectivity and recovery                                                              |

Updating the runtime should not require updating copies of skills on every
laptop: clients use server state. An ordinary skill improvement also need not
restart every person's agent. Determine the selected runtime's reload behavior;
do not switch revisions during an in-flight action without defined handling.
Pause new work and drain/checkpoint active work where supported before required
restarts. An image rollback cannot undo an incompatible database migration or
an external action that already happened. A fleet-wide updater is an optional
mechanism, not a reason to deploy untested changes to every person at once.
See [skill ownership](../design/data-and-portability.md#shared-skills-without-shared-private-state).

Proposed workflow when implementation begins: understand changing versions and
migrations, establish usable recovery for affected state, evaluate/build the
change, try an isolated copy when warranted, apply at a suitable time, check real
clients and subsequent backup, and record the actual deployed revision.

OS rollback, older application images and database restoration are separate.
Pinning versions helps reproducibility but still needs security maintenance.
Automatic OS updates and stateful application updates may need different policy.
Use [portability](../design/data-and-portability.md) when replacement also changes tools/providers.

### Restart, login and power

Test whether background services return without a TV login, dependencies and
mounts appear in order, browser/agent state is recovered, encrypted storage can
unlock as intended, and optional jobs do not overwhelm startup. Rootless services
need their real boot/user-manager lifecycle tested.

UPS, automatic power-on and unattended unlock are hardware/security choices.
They are not selected and do not substitute for recovery copies.

### Incident planning

| Symptom                   | First direction to document for the chosen deployment                    |
| ------------------------- | ------------------------------------------------------------------------ |
| App unavailable           | Check dependencies and functional health before repeated restarts        |
| TV stuck or AI owns focus | Human stop/takeover and a usable launcher/session recovery path          |
| Disk full                 | Identify growth and stop nonessential writers before deleting            |
| Missing/corrupt content   | Preserve remaining copies and avoid propagating damage                   |
| Compromised agent/account | Restrict access, recover trusted control and review affected credentials |
| Failed update             | Identify state changes before rollback or coordinated restore            |
| Host loss                 | Use independent recovery material and prioritized restores               |

These are discussion outlines. Commands, identities and safe stop points need
the actual deployment. Acceptance should cover ordinary client use, intended
permissions, restart, complete state capture, restore and human failure handling;
see the [service record](../design/experience.md#minimum-service-record-before-real-data).
