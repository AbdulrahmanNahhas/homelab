# Decisions and open questions

## Confirmed scope

The user requested substantial refinement and organized Markdown documentation
of an initial idea, with further discussion expected.

No technical decision or first release has yet been confirmed in this repository.
The original proposal's “confirmed,” “selected,” and “final architecture” wording
does not carry approval into this register.

## Proposed decision register

Every row below is **Proposed** unless explicitly marked otherwise.

| ID | Topic | Recommended direction | Why / what could change it |
| --- | --- | --- | --- |
| D01 | Host | One NixOS host initially | Matches the proposal; revisit if family reliability and risky experiments cannot coexist |
| D02 | Configuration | Flakes + systemd; Home Manager only where useful | Reproducible inputs and clear service ownership without forcing user config into infrastructure |
| D03 | Exposure | Private apps by default | Limits attack surface; public sharing needs its own decision |
| D04 | Runtime | Native where support is good; compatible containers otherwise | Support/recovery quality wins over a blanket packaging rule |
| D05 | Containers | Podman + Quadlet as a candidate default | Verify NixOS integration and app support before standardizing |
| D06 | Storage | Select after hardware/data inventory | No justified filesystem or redundancy choice yet |
| D07 | Recovery | Independent encrypted backups and tested restores before important migration | Configuration rollback and mirrors do not protect all data |
| D08 | Remote access | Evaluate plain WireGuard first | Reachability, enrollment, roaming, and acceptable relay dependencies may change the choice |
| D09 | HTTPS/DNS | Caddy; choose naming and trust model together | Native/mobile client compatibility may favor public DNS-01 certificates |
| D10 | Secrets | SOPS + age runtime integration with independent key recovery | Exact integration and key custody are unresolved |
| D11 | Identity | Per-person app accounts initially | SSO only after compatibility and recovery needs justify it |
| D12 | Custom interface | Responsive website; navigation before deep integration | First useful workflow may not need a dashboard |
| D13 | Development | Keep existing remotes; project environments; scoped workspaces | Remote hosting is separate from workspace location |
| D14 | Agents | Disposable least-privilege tasks; separate kernel for higher risk | More isolation is justified by risk, not fashion |
| D15 | Assistant | Optional narrow read-only experiment after authorization works | No assumed model, hardware, or need for universal indexing |
| D16 | Growth | One complete workflow at a time | Reduces operational debt and makes recovery testable |
| D17 | Heavy compute | Reserve essential resources; measure before buying hardware | Actual workload and available devices are unknown |

**Deferred recommendations:** Kubernetes, permanent VMs for every service,
unattended AI administration, wholesale Git migration, mandatory native clients,
and ephemeral-root complexity in the first slice.

**Open rather than deferred:** research workflow, local display purpose, SSO need,
filesystem choice, first application, hardware purchases, offsite destination.

## How a decision becomes accepted

For each consequential choice, record:

- Decision ID and an explicit accepted status.
- The agreed outcome, scope, and relevant constraints.
- Alternatives considered and why this option wins.
- Consequences, unresolved risks, and what would trigger reconsideration.
- Reference to the discussion or approval that established it.

Do not mark something accepted because implementation happened to start.
Do not silently overwrite an accepted decision; supersede it with a reason.

## Questions for our next discussion

Start with the first question, then work through the others as needed. This is
not a request to answer a long questionnaire before we can talk.

### 1. What should this project feel like?

Is the main goal a dependable family appliance, a personal research/development
machine, or a custom integrated product whose home services are part of the experience?

**Why it matters:** this changes acceptable downtime, isolation, compute sharing,
and whether building the custom website is central or optional.

### 2. What is the first workflow worth shipping?

If the first useful version could do only one thing, what should it do, and for whom?

**Why it matters:** selects the first vertical slice without pretending the full
proposal is the initial release.

### 3. What hardware and data already exist?

What are the home PC's actual CPU/RAM/disks, what important data is already
stored, and which other compute devices are really available?

**Why it matters:** storage, inference, virtualization, electricity, and capacity.
Do not include serial numbers, keys, or private inventories in public docs.

### 4. Who will use it, from which devices?

Which family members need accounts, which phone/TV/computer clients matter,
and is Arabic/RTL support a requirement?

**Why it matters:** app choice, certificate trust, identity, onboarding, and UI.

### 5. What does research mean here?

Academic papers and citations, personal knowledge, datasets and notebooks,
AI experiments, or something else?

**Why it matters:** the original idea leaves this domain least defined.

### 6. What loss and downtime are acceptable?

For photos, documents, research notes, and code, how much recent work could be
lost, and how long could service recovery take?

**Why it matters:** backup frequency, destinations, capacity, recovery effort,
and whether a single host is acceptable.

### 7. What external dependencies are acceptable?

Are an owned domain, encrypted offsite storage, GitHub, a relay/VPS, managed VPN
coordination, or external AI allowed—and for which data?

**Why it matters:** “private-first” otherwise has several incompatible interpretations.

### 8. What is the network situation?

Is remote access needed immediately? What do we know about CGNAT, IPv6, router
control, and upload bandwidth?

**Why it matters:** determines whether plain WireGuard is practical and whether
remote use belongs in the first slice.

### 9. What are Nahhasio and BookOrbit today?

Which repositories are intended, what exists already, and which features are
essential versus ideas?

**Why it matters:** no release/API claim can be trusted until project identity is clear.

### 10. How much operating work is sustainable?

What is the budget, acceptable recurring cost, maintenance time, and fallback
if the administrator is unavailable?

**Why it matters:** a system that works only while its owner constantly fixes it
does not meet the proposed appliance goal.
