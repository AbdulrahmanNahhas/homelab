# Proposed architecture

## Design rule

Use the fewest operational mechanisms that meet the workload's support,
recovery, and isolation needs. Do not force every application into the same
runtime, but do not introduce a second runtime without a concrete benefit.

## Logical view

```mermaid
flowchart TD
    Clients["Approved local and remote devices"] --> Access["LAN or private remote access"]
    Access --> Proxy["Private HTTPS entry points"]
    Proxy --> Family["Family applications"]
    Proxy --> Research["Research applications"]
    Proxy --> Portal["Custom website"]
    Access --> Admin["Restricted administrator access"]
    Admin --> Host["NixOS and systemd"]
    Host --> Family
    Host --> Research
    Host --> Dev["Bounded development workspaces"]
    Host --> Sandboxes["Isolated experimental workloads"]
    Family --> FamilyState["Family application state"]
    Research --> ResearchState["Research state"]
    Dev --> DevState["Project state"]
    FamilyState --> Backup["Application-consistent backup pipeline"]
    ResearchState --> Backup
    DevState --> Backup
    Backup --> Independent["Independent encrypted recovery copies"]
```

Arrows show conceptual dependencies, not an approved firewall configuration.
The portal is another client of services, not an authority allowed to bypass
their authorization.

## Host responsibilities

NixOS is the proposed host OS. systemd manages service lifecycle, scheduling, and
resource controls. A flake would pin configuration inputs; the lock file would
be reviewed along with updates.

Separate these responsibilities:

| Layer | Owns | Should not own |
| --- | --- | --- |
| Host configuration | Boot, disks, mounts, firewall, system identities, service declarations | Application user content |
| Application deployment | Version, configuration, dependencies, health checks | General host administration |
| Persistent state | Databases, originals, configuration that cannot be recreated | Disposable build/cache output |
| Recovery | Consistent backup, retention, independent credentials, tested restores | Merely checking that a timer ran |
| User interface | Navigation, status, approved integrations | Direct root access or direct database mutation |

Home Manager is a candidate for administrator or graphical-session preferences,
not a requirement for deploying system services.

## Native services versus containers

The original “native NixOS first” rule is a useful preference, but not enough on
its own. A module's existence does not prove that it supports the required app
version, extensions, migration path, or upstream troubleshooting workflow.

Evaluate in this order:

1. Does the upstream-supported deployment meet the requirements?
2. Does a NixOS module provide an equally maintainable path on the chosen nixpkgs revision?
3. Does containerization simplify dependencies without compromising recovery?
4. Does translating upstream Compose to Podman create maintenance we can avoid?
5. Is a VM required by the threat model or operating-system needs?

| Mechanism | Good fit | Main cost or limitation |
| --- | --- | --- |
| Native NixOS module | Host infrastructure and well-supported applications | Module/package cadence and migrations must fit |
| Rootless Podman + Quadlet | Compatible application stacks with explicit mounts and ports | UID mapping, networking, device access, user-manager boot behavior |
| Rootful container | A justified compatibility or hardware-access exception | Greater host impact; must be reviewed explicitly |
| Upstream Compose deployment | App whose supported operational path depends on Compose | Additional runtime/workflow if Docker is required |
| MicroVM | Riskier workloads needing a separate kernel | Guest lifecycle, storage, network policy, debugging |
| Full VM | Another OS, desktop experiments, complex virtual hardware | More memory, disk, and maintenance |

Quadlet is a systemd generator, not a separate orchestrator. Generated services
need the appropriate install dependencies in their source definitions.
Rootless services need an explicitly tested boot lifecycle without interactive login.
See [upstream evidence](reference/sources.md#reviewed-primary-sources).

NixOS OCI container declarations and hand-authored Quadlets should not both
manage the same container. Choose one configuration owner per deployment.
The NixOS-to-Quadlet integration method remains open.

## Isolation is separate from packaging

- A Nix development shell selects tools; it is not a security sandbox.
- A rootless container reduces privilege but shares the host kernel.
- A separate worktree separates edits, not permissions.
- A VM adds a kernel boundary but loses that benefit if given broad host mounts,
  credentials, unrestricted network access, or device passthrough.
- A dedicated Unix account helps separate services; it is not equivalent to
  multi-tenant isolation against a compromised kernel or host administrator.

High-risk agents should initially use a separate-kernel boundary or run elsewhere.
Disposable low-privilege containers may be sufficient for lower-risk,
supervised tasks after their permissions are reviewed.

## Dependencies and shared infrastructure

Share infrastructure where it reduces effort without creating unnecessary coupling.

- Caddy can provide private HTTPS entry points.
- Each app gets a distinct database identity and its own state boundaries.
- A shared PostgreSQL instance is a possible optimization, not an automatic rule.
  Extension/version conflicts and coordinated outages may favor app-owned instances.
- No shared database superuser or shared all-purpose service account.
- Heavy indexing, builds, model inference, and transcoding need limits and scheduling.
- Backups and administrator access must not depend on the dashboard or assistant.
- Local operation should not require an optional relay or remote inference device.

## Local display

Labwc + Quickshell is a candidate for a local monitor or TV experience. It should
be optional: reboot, backups, networking, and services must work without a
graphical login.

Before adopting it, decide whether the display needs a kiosk, a TV remote
interface, a browser, media playback, or actual desktop administration.
Those are different products. A GPUI client is likewise a future possibility,
not a dependency of the website or server.

## Implementation layout

Defer actual module names and directories until the first slice is chosen.
The implementation should nevertheless keep host-specific hardware settings,
reusable service modules, deployment versions, and secret references distinct.

No live path, NixOS option, or partition layout in these documents is a
deployment instruction. Those must be checked against the selected environment.
