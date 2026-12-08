# Platform and system layout

Owns hardware/platform comparisons, component relationships and alternative
machine layouts. This is a design discussion, not a selected stack. User-stated
hardware and budget context lives in [vision](../vision.md).

## System layout

### Prototype baseline selected for planning

2026-11-17: retain the existing Dell/Fedora Atomic installation for the initial
Hermes prototype plan. This avoids coupling an application evaluation to an
unjustified reinstall. It does not prove the existing Fedora variant can host
every required dependency or TV/agent display arrangement.

The final host/guest OS and layout remain open pending exact specifications,
actual runtime/display compatibility and workload measurements. If the current
environment blocks a required supported path, compare a conventional Linux
guest/container or host with the other layouts below. Proxmox, NixOS and the
image-based alternatives remain available; none is permanently rejected.

### Components to keep distinguishable

```mermaid
flowchart TD
    People["People · phones, computers, TV"] --> UI["Chat, research/coding apps and TV interface"]
    UI --> Agents["Replaceable agents and specialist tools"]
    UI --> Services["Photos, media, drive, calendar and other services"]
    Agents --> Models["Selectable local or external models"]
    Agents --> Computer["Agent computer · browser, desktop, accounts"]
    Agents --> Integrations["Granted APIs and action tools"]
    Integrations --> Services
    Agents --> Knowledge["Durable files, sources, notes and portable skills"]
    Services --> State["Application-owned state"]
    Computer --> State
    Knowledge --> Recovery["Independent backup and recovery"]
    State --> Recovery
```

These are responsibilities, not separate machines. Multiple products can serve
different people. APIs and permissions connect them; the diagram does not grant
every agent universal access.

### Three layouts to compare

| Layout                    | What it looks like                                                                             | Advantage                                      | Main question                                                                       |
| ------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------- |
| Direct Linux machine      | Host drives the TV; applications run as services/containers; optional VMs                      | Direct physical display and fewer layers       | How much separation is needed between the TV, agents, development and family state? |
| Virtualization host       | Host manages service, agent and development guests; TV belongs to a guest or separate frontend | Independent environments and guest replacement | Can this Dell provide a satisfactory physical display/input/audio path?             |
| Split frontend and server | TV computer is separate from background services/compute                                       | Independent screen and server lifecycles       | Worth another device later, and what works when disconnected?                       |

The current single Dell can be the first version of a layout that later splits.
No layout or VM count is selected. A virtualization host is not automatically
better, and existing Fedora need not be replaced just to explore the experience.

### Ownership boundaries

| Component              | Owns                                                               |
| ---------------------- | ------------------------------------------------------------------ |
| Host/platform          | Boot, physical devices, networking, mounts, resource allocation    |
| Application deployment | Version, dependencies, lifecycle and configuration                 |
| Application            | Its authoritative database and supported content operations        |
| Agent computer         | Agent runtime, browser/desktop, personal working state             |
| Portable knowledge     | User-owned originals, reviewed notes, skills and migration exports |
| Interfaces             | Navigation, requests, presentation and human takeover              |
| Recovery               | Independent copies and the ability to reconstruct useful service   |

Native services, containers, and VMs are deployment mechanisms. Choose support,
state ownership, graphics access, and maintenance needs before standardizing.
A shared database may save resources but introduce version or outage coupling;
per-application databases remain an alternative. No shared database owner is
selected.

### Isolation is separate from packaging

Project tool environments and Git worktrees do not create a security boundary.
Containers share a host kernel; VMs have a guest kernel. Mounts, credentials,
network routes, and administrative access still determine effective authority.
See [security](../operations/access-and-privacy.md#authority-and-isolation).

A persistent personal agent and a disposable coding task have different
lifetimes. Both can exist in the same design. The [agent computer](companion.md)
owns that distinction; [coding and research](workspaces.md) owns
the specialist workspaces.

### Dependencies to avoid accidentally creating

Proposed design considerations, to revisit against actual needs:

- Replacing an agent should not require moving the original research library.
- Changing a model provider should not replace family application accounts.
- TV session login should not be required for unrelated background services.
- Agent failure should leave a human path to apps, administration and recovery.
- Optional inference workers should not become implicit dependencies of basic
  media/file use.

The detailed durability, access and maintenance designs live in
[portability](data-and-portability.md), [networking](../operations/access-and-privacy.md),
[storage](../operations/storage-and-maintenance.md), and [operations](../operations/storage-and-maintenance.md).

## Platform comparison and evidence

### What the foundation needs to accommodate

Persistent agents with broad capabilities; private family applications; a
physical TV interface; development and research workspaces; portable data; and
possible later compute/storage machines. Exact capacity is unverified. Compare
these workloads before choosing a host or a fixed VM count.

### Options and fit

Fit judgments are agent recommendations for discussion, not selected platforms.

| Option                             | Strength                                                                   | Cost/question for this project                                                                                                     |
| ---------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Keep/evolve current Fedora Atomic  | Existing working HDMI desktop, no immediate reinstall required             | Confirm exact variant and supported service/agent deployment; GNOME UX dissatisfaction does not by itself require replacing the OS |
| Debian/Ubuntu directly on hardware | Conventional environment with a direct desktop/device path                 | Build the desired TV session, service management and isolation; compare maintenance with existing Fedora                           |
| NixOS directly on hardware         | Declarative host/services and reproducible configuration                   | Nix-specific integration; still needs a suitable physical UI and agent runtime                                                     |
| Proxmox VE with guests             | Web/API guest management, independent environments and guest backup        | Extra host/guest lifecycle; prove this Dell's display, input, audio, and graphics arrangement                                      |
| Fedora bootc                       | Custom OS image delivered through OCI tooling                              | Image build/distribution ownership; define mutable workspaces and desktop dependencies                                             |
| Fedora CoreOS                      | Minimal container host with declarative provisioning and automatic updates | More natural for a background service node than the complete interactive TV/agent machine                                          |

Keeping Fedora is an added baseline comparison, not a new selected OS. The
original shortlist remains available. A guest OS can differ from its host.

### Upstream evidence

Reviewed in this discussion on 2026-11-17; not tested on the Dell.

- [Proxmox features](https://www.proxmox.com/en/products/proxmox-virtual-environment/features):
  KVM VMs, LXC containers, web/API management and backup facilities.
- [Proxmox PCI passthrough](https://github.com/proxmox/pve-docs/blob/master/qm-pci-passthrough.adoc):
  device assignment to a VM has hardware requirements; a passed-through GPU's
  framebuffer is not presented through the usual noVNC/SPICE console.
- [NixOS manual](https://nixos.org/manual/nixos/stable/): declarative system management.
- [Hermes Nix integration](https://hermes-agent.nousresearch.com/docs/getting-started/nix-setup):
  native Nix/NixOS is currently Tier 2/best-effort; Docker or an FHS environment
  is recommended for a supported setup. This does not rule out a conventional
  agent guest on a NixOS host.
- [bootc](https://github.com/bootc-dev/bootc): transactional OS delivery through
  OCI images, with a normal booted kernel/userspace on the target.
- [Fedora CoreOS FAQ](https://github.com/coreos/fedora-coreos-docs/blob/main/modules/ROOT/pages/faq.adoc):
  container-host focus, Ignition, update streams and the evolving bootc relationship.
- [Fedora Atomic Desktops](https://fedoraproject.org/atomic-desktops/): Atomic
  includes desktop variants; do not equate the reported current installation
  with CoreOS or assume its exact edition without checking.

### Current recommendation and its limits

Compare **a direct Linux TV/server machine** with **Proxmox plus guests** first.
The earlier recommendation favored Proxmox before the existing physical TV
role was known. That added requirement makes a direct install a serious peer,
including retaining Fedora while exploring the interface.

If independent guests and experimentation win, Proxmox remains compelling. If
the physical screen and simpler device access win, a direct host may fit better.
Neither assessment proves Dell passthrough compatibility or sufficient capacity.

### Information needed later

Exact Dell model/CPU, RAM, disks, graphics, virtualization/IOMMU support, available
ports and storage expansion; input/audio devices; whether TV and background
work run together; and realistic concurrent workloads. Specs can arrive later.

No model-serving capacity, VM count, filesystem, partition plan, or purchase
recommendation is justified yet. The agent's feature research is maintained
separately in [agent computer](companion.md).
