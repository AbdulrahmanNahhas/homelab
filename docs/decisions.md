# Choices and discussion

Owns cross-cutting choices and the next useful conversation. User context is
in [vision](vision.md); per-project choices are in the [catalog](ai-homelab-master-list.md).

## Working agreement

This project is discussion and research. All ideas and technical choices can
change. We will develop the design through concrete options and small rounds
of questions, updating the documents as Ash explains more. No deployment is
implied by documenting a preference or recommendation.

## Status vocabulary

Use these terms here and in the catalog. Status is about our intended use,
not installation, upstream maturity, or verification.

| Status    | Meaning                                                                    |
| --------- | -------------------------------------------------------------------------- |
| Undecided | Open idea or option; neither adopted nor rejected                          |
| Leaning   | Current user preference; still provisional                                 |
| Evaluate  | User agreed to compare or trial it; not adoption                           |
| Use       | Explicit user selection for a stated scope; may later change               |
| Defer     | Revisit under a stated condition or after another need is met              |
| Reject    | Not suitable for a stated scope; retain why and reconsideration conditions |
| Idea only | Want a named capability or experience without adopting that product        |
| Retired   | Previously selected, subsequently replaced; retain the reason              |

For a consequential choice record status, scope, date, user rationale, evidence,
and what could change it. An agent recommendation alone cannot create Use,
Reject, or Defer. Scope matters: one OS can be rejected as the host and used as
a guest. No accepted choice is permanent.

## Delegated selection

On 2026-11-17 Ash asked the agent to compare, choose and document the result.
The selections below use that explicit delegation. They remain revisable
planning decisions, not deployment authorization or claims of tested operation.
The detailed rationale and alternatives live in [companion](design/companion.md#selected-starting-platform).

## Current decision register

Updated 2026-11-17. No complete technical stack is selected.

| ID  | Choice                                 | Status    | Current thinking / what changes it                                                                                                                                                                                                                                         |
| --- | -------------------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D01 | Foundation and physical TV             | Undecided | Compare a direct Linux install with a virtualization host, including HDMI/graphics and the current Fedora baseline; exact hardware comes later.                                                                                                                            |
| D02 | Configuration and deployment ownership | Undecided | Nix, image-based OS management, and conventional Linux automation remain options; depends on D01.                                                                                                                                                                          |
| D03 | Private access and data flows          | Use       | 2026-11-17 delegated planning choice: cloud/API inference first; specific models/providers and allowed data scopes remain open.                                                                                                                                            |
| D04 | Application runtimes                   | Undecided | Native services, Compose, Podman/Quadlet, and VMs should be compared per workload.                                                                                                                                                                                         |
| D05 | Container/service lifecycle            | Undecided | Compare Quadlet, OS-managed declarations and application-native deployment; choose a clear owner per deployment.                                                                                                                                                           |
| D06 | Storage and hardware layout            | Undecided | Start on the existing Dell; no filesystem, RAM/storage capacity, or expansion purchase selected.                                                                                                                                                                           |
| D07 | Backup and recovery                    | Undecided | Need to preserve valuable work and state; destinations, schedule, and tolerable loss not defined.                                                                                                                                                                          |
| D08 | Remote access                          | Undecided | WireGuard, Tailscale/Headscale and other routes are catalog candidates; network facts unknown.                                                                                                                                                                             |
| D09 | Service naming and HTTPS               | Undecided | Internal names/private trust versus owned-domain certificates; depends on clients.                                                                                                                                                                                         |
| D10 | Credentials and authority              | Undecided | Broad agent/server control desired; distinguish app accounts, desktop session, and OS administration.                                                                                                                                                                      |
| D11 | Family identity and sharing            | Use       | 2026-11-17 delegated planning choice: private person-level server environments, multiple bots per person, deliberately shared spaces; profiles alone are insufficient. Packaging, administrator trust and recovery still open.                                             |
| D12 | TV and other interfaces                | Leaning   | Dell directly drives the existing non-smart TV; prefer a useful app/media interface over the current general GNOME desktop. Exact UI open.                                                                                                                                 |
| D13 | Coding workspaces                      | Undecided | Persistent development work with specialist coding tools; VM versus containers depends on hardware and desired independence.                                                                                                                                               |
| D14 | Persistent agent and disposable tasks  | Undecided | A durable personal environment is wanted; individual risky experiments may still be disposable.                                                                                                                                                                            |
| D15 | Personal-agent software                | Use       | 2026-11-17 delegated planning choice: Hermes is the initial runtime; OpenClaw is the fallback and Nod deferred for household core. See companion rationale and acceptance tests.                                                                                           |
| D16 | Delivery order                         | Undecided | Discuss the foundation first while using real workflows to refine it; no fixed release stages.                                                                                                                                                                             |
| D17 | Compute and future expansion           | Undecided | Begin on Dell; local/offline models, more hardware and voice can follow when useful and feasible.                                                                                                                                                                          |
| D18 | Portability                            | Leaning   | Preserve skills and valuable state across agents, models, APIs and subscriptions; exact migration guarantees need design.                                                                                                                                                  |
| D19 | People, bots, and shared spaces        | Use       | 2026-11-17 delegated planning choice: persistent personal/specialist bots, reusable skills and attributed bot requests; start validation with two test identities, then expand. Person-level access boundaries still need design and tests.                                |
| D20 | Character details                      | Defer     | 2026-11-17: Ash wants personality and lasting memory, but prefers technology/capability discovery before choosing name, style, voice or character.                                                                                                                         |
| D21 | State across devices                   | Use       | 2026-11-17 delegated planning choice: server-authoritative chats, memory, bot accounts, skills and jobs; devices connect to the same owner environment. No live profile-folder sync; client continuity/caches need validation.                                             |
| D22 | Shared skill distribution              | Use       | 2026-11-17 delegated planning choice: reviewed versioned server library, read-only releases and private writable drafts; test/publish/adopt/revert separately from runtime updates.                                                                                        |
| D23 | Family clients                         | Evaluate  | 2026-11-17 delegated planning choice: evaluate Hermes browser workspace across Android/iOS/macOS/Linux and remote Desktop on supported laptops. Mobile later if compatible; Telegram optional. Reconsider runtime if family UX requires substantial custom infrastructure. |

Earlier blanket preferences for NixOS, native-first deployment, a read-only
assistant added late, and permanent feature exclusions have been replaced by
the open choices above. Git retains the earlier wording; it is not a second
specification.

## Next discussion

The user identified missing family identity, device continuity and maintenance
design. The selected concept is private server-side environments with several
bots per owner and server-authoritative state. Evaluate browser workspace access
and remote Desktop; Hermes Mobile is a later optional client, Telegram an optional
channel. Three household members have laptops; computers are macOS/Linux and
phones mostly Android with one iPhone. See [family access](design/experience.md#family-access-the-missing-connection).

Architecture choices D11/D21/D22 are recorded; complete client usability remains
unverified. The official mobile page is a beta waitlist. Browser workspace and
machine-management dashboard are different surfaces, both requiring appropriate
owner boundaries. Internal peer requests and user notifications need separate
tests. Do not build a custom family app before evaluating the existing workspace.

The comparison has produced a starting choice: Hermes, native memory/skills,
cloud/API inference and a prototype baseline retaining existing Fedora Atomic.
OpenClaw is the fallback; Nod is deferred for the household core. D01 stays open
for final OS/layout; neither a reinstall nor a fixed guest count is selected.

Next work is prototype design and validation planning: two owners with two bots
each, phone/laptop conversation resume, private boundaries, skill release/revert,
calendar request with real outcomes, memory correction, browser persistence,
provider switch and state recovery. Actual trials need implementation authorization.

Next focused discussion: should a person's specialist bots share selected personal
context by default, or start with separate memory and receive explicit handoffs?
Also resolve administrator recovery rights and the first research/service task;
these choices must not be invented from the generic word “profile.”

Exact Dell specifications and the physical TV session determine the final
platform. Local-model sizing, purchases, service choices and research-app
selection remain open; do not infer them from the agent-runtime decision.
