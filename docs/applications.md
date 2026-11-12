# Application catalog and evaluation

## Status of this catalog

Every application below is a **candidate**, including entries marked “selected”
in the original proposal. No upstream project identity, release, API, or
deployment mode should be inferred solely from its name.

The goal is one good workflow per need—not an application collection.

## Family candidates

| Need | Candidate | Fit to evaluate | Before adoption |
| --- | --- | --- | --- |
| Photos and mobile uploads | Immich | Photo browsing and upload workflow | Phone behavior, per-user sharing, storage growth, matched database/assets restore |
| Custom media experience | Nahhasio | Preserve the intended custom product | Confirm repository, existing functionality, scope, playback and API contracts |
| Books and reading | BookOrbit | Reading/library workflow from the proposal | Confirm exact project/repository, license, formats, clients, API and export |
| Files and synchronization | OpenCloud or Seafile | Choose by actual sync and sharing needs | Offline edits, conflict handling, phone support, export, backup/restore |
| Bookmarks and saved reading | Karakeep | Capture, retrieval, optional enrichment | Actual version capabilities, browser capture, data export, AI dependencies |
| PDF utilities | Stirling-PDF | Occasional conversion and manipulation | Sandboxing untrusted uploads, temporary-file retention, resource limits |
| Smart home | Home Assistant | Only if real automations/devices are in scope | Device/radio access, discovery, backup, local-control behavior |
| Passwords | KeePassXC/KDBX | Keep an existing workflow if one is actually in use | Confirm current use, mobile client, sync conflicts, independent recovery |
| Password sharing | Vaultwarden | Possible alternative if household sharing is necessary | Account recovery, clients, critical-security maintenance burden |
| Camera processing | Frigate | Only if cameras and retention needs exist | Privacy, recording volume, acceleration, network segmentation |

The proposal's claim that KDBX is already in use is not independently confirmed
in this conversation. Likewise, no capability is assumed for Nahhasio or BookOrbit
until their actual code or upstream documentation is identified.

## Research capability map

The original proposal names a research domain without defining its workflow.
Choose capabilities before adding more products:

| Capability | Question to resolve |
| --- | --- |
| Source collection | Papers, web pages, PDFs, datasets, books, or all of these? |
| Citation management | Are bibliographies and scholarly references required? |
| Annotation | Which annotations must survive export and application replacement? |
| Search | Filename/full-text search first, or a demonstrated need for semantic search? |
| OCR | Which languages and document quality, especially Arabic? |
| Analysis | Interactive notebooks, scripts, databases, or scheduled pipelines? |
| Reproducibility | Which inputs and artifacts must be retained to reproduce results? |
| AI assistance | Which specific tasks benefit, with what accuracy and privacy constraints? |

Karakeep may cover saved web content without replacing citation management,
dataset versioning, or every document workflow.

## Core candidates

| Capability | Proposed direction | Important caveat |
| --- | --- | --- |
| Host configuration | NixOS + flakes + systemd | Check actual module support on pinned inputs |
| Container lifecycle | Podman + Quadlet where compatible | Not an automatic translation target for every Compose stack |
| Reverse proxy | Caddy | Choose DNS and certificate trust model first |
| Remote access | WireGuard if practical | Reachability and enrollment are still unknown |
| Backups | Restic with application-consistent preparation | Independent destination and restore procedure required |
| Secret delivery | SOPS + age integration | Runtime delivery and independent recovery required |
| VM isolation | microvm.nix or a suitable full VM | Verify guest requirements and host integration |
| Local display | Labwc + Quickshell | Optional, driven by actual display interaction |

An operations UI such as virt-manager is only useful if it supports the chosen
VM management stack. It is not automatically the control plane for
microvm.nix-managed guests.

## Avoid overlapping platforms by default

- Choose one primary file-sync workflow; add Syncthing only for a distinct
  device-to-device need.
- Do not deploy OpenCloud, Seafile, and Nextcloud together just to compare them
  using live family data. Evaluate in disposable environments.
- Keep the dashboard a navigation/integration layer rather than a duplicate
  implementation of each application.
- Keep Git hosting separate from workspace hosting.
- Add a dedicated DNS platform, identity provider, metrics stack, or Forgejo
  only when the smaller design cannot meet a concrete requirement.

## Evaluation checklist

Score candidates against actual requirements rather than popularity:

1. Exact project identity, license, maintenance, and supported deployment.
2. Required device support, language/RTL behavior, and accessibility.
3. Per-user privacy, sharing, deletion, and account recovery.
4. Exportability and the ability to leave the product.
5. Backup consistency and a successfully tested restore.
6. Expected RAM, CPU, disk growth, and any acceleration requirement.
7. Integration/API maturity, versioning, and authentication.
8. External services, telemetry, hosted AI, and offline limitations.
9. Upgrade/migration procedure and expected operator effort.
10. Whether it solves something needed in the chosen stage.

## Minimum service record before real data

Each adopted service needs an implementation-specific record containing:

| Field | Required information |
| --- | --- |
| Owner and purpose | Who maintains it and which workflow it serves |
| Version and runtime | Pinned source/image, update method, native/container/VM choice |
| Dependencies | Database, extensions, sidecars, storage, DNS and certificates |
| Identity and permissions | Unix/service identity, user roles, shared collections |
| Exposure | Listen addresses, proxy route, allowed clients, outbound dependencies |
| State | Every persistent path/volume and who owns it |
| Secrets | Secret identifiers and delivery method, never values |
| Backup and recovery | Capture method, target policy, restore procedure, evidence |
| Health and resources | User-facing probe, limits, expected baseline, growth |
| Exit path | Export format, migration limits, removal without accidental data loss |

Do not create dozens of empty records now. Add one when a service is selected
and replace assumptions with tested facts.
