# HomeLab documentation

## Project state

**Exploration and design. Nothing here authorizes installation, data migration,
hardware purchases, or public exposure.**

The goal is not to install every interesting self-hosted application. It is to
build a home system that is useful, understandable, private, and recoverable,
without turning its owner into a full-time administrator.

## Reading order

1. [Vision and requirements](vision.md): what the system should do and for whom.
2. [Architecture](architecture.md): boundaries, dependencies, and service placement.
3. [Decisions and questions](decisions.md): recommendations versus actual commitments.
4. [Delivery stages](roadmap.md): possible increments, not an approved release plan.

Then read the relevant topic:

| Document | Scope |
| --- | --- |
| [Storage and recovery](storage-and-recovery.md) | Hardware inputs, data ownership, filesystems, backups, disaster recovery |
| [Networking and access](networking.md) | LAN, remote access, DNS, HTTPS, firewall policy |
| [Security and identity](security.md) | People, service identities, secrets, isolation, threat model |
| [Application catalog](applications.md) | Candidate applications, overlap, evaluation and onboarding |
| [Development and research](development-and-research.md) | Workspaces, agents, research data, compute |
| [Dashboard and assistant](dashboard-and-assistant.md) | User experience, integration contracts, AI permissions |
| [Operations](operations.md) | Health, updates, capacity, incidents, operational acceptance |
| [Sources and claim review](reference/sources.md) | Evidence, unverified claims, and limits of this draft |
| [Original proposal](reference/original-proposal.md) | Supplied text, not the current specification |

## Status language

| Label | Meaning |
| --- | --- |
| Confirmed | Explicitly agreed in this project discussion |
| Proposed | A recommended direction awaiting agreement |
| Candidate | An option worth evaluating, not a commitment |
| Deferred | Intentionally outside the proposed initial scope; revisitable |
| Open | Missing information or a choice still to make |
| Verified upstream | An upstream document supports a specific claim; not a local compatibility test |

Only the request to organize and refine the idea into Markdown is confirmed.
The technical direction is proposed throughout, even when a section uses
imperative language to describe how the future design should behave.

## How to keep these docs useful

- Put decisions in the [decision register](decisions.md), not only in chat.
- Keep each subject in its owning document; link rather than copy policies.
- Separate current implementation, intended design, and future possibilities.
- When implementation starts, record actual versions, deployment modes, state
  locations, backup coverage, and tested procedures—not hypothetical commands.
- Preserve the original proposal as historical input. Correct claims in the
  refined docs rather than silently rewriting the source.
- Do not store credentials, private network inventories, family information, or
  recovery keys in these documents. A private Git repository is not a secret store.

There is deliberately no configuration example presented as ready to deploy.
Hardware, network conditions, and data-loss tolerance are still unknown.
