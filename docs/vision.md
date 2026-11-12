# Vision and requirements

## Product statement

One always-on home computer could provide private services for family life,
research, and development. A custom website could make those services easier to
find and use, while established applications retain responsibility for their own
specialized work.

**The home server should be a dependable appliance first and an experimental
platform second.** This is a proposed priority, not yet a user-approved tradeoff.

## Three domains, not three machines

| Domain | Intended outcomes | Data that needs particular care |
| --- | --- | --- |
| Family | Preserve memories; access media, books, and files; make everyday tasks easy | Original photos, private documents, reading history, passwords, home activity |
| Research | Collect sources; annotate and retrieve knowledge; run reproducible analysis | Original sources, annotations, datasets, provenance, unpublished work |
| Developer | Work remotely; reproduce environments; run builds and supervised agents | Unpushed code, work in progress, credentials, project data |

These domains describe ownership and access. They do not imply three VMs, three
dashboards, or a shared account for every person in a domain.

## Proposed experience

### Family

- A person can find their services without learning server internals.
- Mobile photo uploads can be checked for success; upload and backup status are
  clearly different.
- Personal libraries stay private unless explicitly shared.
- A service outage does not make a local password database inaccessible.
- A new device can be onboarded with a short, documented process.

### Research

- A source can be stored with its origin, date, licensing constraints, and notes.
- Search results lead back to the original material, not only an AI summary.
- An experiment can identify its code revision, environment, inputs, and outputs.
- A derived index can be rebuilt without losing original sources or annotations.
- Restricted material does not become accessible through a shared search index.

### Developer

- A trusted user can connect to a server workspace with an editor or SSH.
- Recreating a development environment does not require changing the host OS.
- Long builds and agent tasks cannot consume the resources reserved for family use.
- Untrusted tasks cannot read family data, host credentials, or backup repositories.
- Work in progress survives loss of a terminal session and has an explicit backup policy.

## Proposed quality priorities

In conflicts, prefer:

1. Recoverability and protection of irreplaceable data.
2. Security boundaries and privacy.
3. Ease of everyday family use.
4. Maintainability by one person.
5. Features and experimentation.

This order needs discussion. In particular, a “research machine with useful home
services” may need a different design from a “family appliance with spare lab capacity.”

## What private-first should mean

- Application access is limited to approved local networks and enrolled remote devices by default.
- An internet outage does not prevent core local use where applications support it.
- Data is not sent to hosted AI, telemetry, or external integrations without an explicit choice.
- Offsite backup may still be encrypted storage at a third party; private-first
  does not automatically mean “no external dependencies.”
- Public HTTPS certificates, DNS hosting, software downloads, Git hosting, and
  a possible relay each have separate privacy implications.

The exact acceptable external dependencies remain open.

## Initial non-goals to consider

- High availability or uninterrupted service during host maintenance.
- A cluster, Kubernetes, or a general-purpose cloud platform.
- Rebuilding existing photo, file-sync, and reading applications inside a dashboard.
- A native application for every device.
- An AI with unattended administrator access.
- Moving all repositories away from GitHub simply because a server exists.
- Selecting every application before the first useful workflow works.

These are scope recommendations, not permanent exclusions.

## Requirements that must become measurable

| Topic | What we need to decide |
| --- | --- |
| People | Number of users, age/access needs, administrator and recovery contact |
| Devices | Actual phone, TV, laptop, and desktop operating systems |
| Reliability | Acceptable outage duration and maintenance windows |
| Recovery | Acceptable data loss and recovery time per data class |
| Capacity | Current data size, annual growth, concurrent use, compute workloads |
| Privacy | Which external services are acceptable, for which data |
| Cost | Hardware budget, electricity, offsite storage, possible domain or relay |
| Maintenance | Sustainable monthly effort and who acts on alerts |
| Language | Arabic/English UI, right-to-left support, search and OCR needs |
| First value | The single workflow that would make an initial release useful |

“Always-on” describes intent, not an uptime guarantee. One host remains one
failure domain, regardless of how many containers or VMs run on it.
