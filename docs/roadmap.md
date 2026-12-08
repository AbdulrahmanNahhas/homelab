# Capability roadmap

Owns possible progression and expansion, not dates or an approved release plan.
All ordering can change with [user needs](vision.md) and [decisions](decisions.md).

## Selected starting direction

Use Hermes with native memory/skills and cloud/API inference first. Retain
existing Fedora Atomic as the prototype baseline. Start with two test identities
and one useful household interaction; expand after the workflow and state
recovery work. OpenClaw and Nod are alternatives with recorded reconsideration
conditions. See [rationale](design/companion.md#selected-starting-platform).
No runtime trial, reinstall, local-model build or hardware purchase is implied.

The family architecture now selects private server environments per person,
multiple bots, server-authoritative state and a reviewed shared skill library.
Evaluate browser workspace and remote Desktop access before depending on future
Mobile. The first continuity test uses a phone and laptop for one owner, then
another owner to test boundaries and requests. Test a skill update/revert as
part of this small slice; five fully equipped environments are not a prerequisite.

## Start from the existing Dell

Before expanding bots, prove the complete path from one intended phone/client
to the correct personal assistant, an authorized service action and a visible
result. Then repeat with another person and a cross-person request. The access
design is in [family access](design/experience.md#family-access-the-missing-connection).

The machine exists and is already connected to the TV. Its detailed resources
have not been supplied. The table separates ideas that can be evaluated on it
from claims about what it can run concurrently.

| Capability                  | Starting point to investigate                                                | Evidence needed                                                                           | Possible later expansion                                    |
| --------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Useful TV interface         | Improve the current session or try a focused launcher/media/kiosk experience | Actual input, audio, playback, startup and AI/human handoff                               | Dedicated frontend, custom shell or additional displays     |
| Personal AI computer        | Persistent browser/desktop with a candidate agent                            | Login persistence, tools, authority, restart/recovery and measured RAM                    | More bots/agents, independent workspaces and machines       |
| Companion continuity        | Define character and preserve useful memories/skills                         | Recognizable conversation, recall/correction, live context and provider-change tests      | Richer shared history, initiative and specialist companions |
| Personal bots coordinating  | Two persistent test bots and a calendar/notification workflow                | Sender identity, recipient rules, pending/accepted outcomes, conflicts and retry behavior | More household members, cross-machine/product communication |
| Family questions/actions    | Easy entry point with one useful service request                             | Real family use, correct identity and visible action outcome                              | More relatives, integrations and personalized access        |
| Drive/calendar/media/photos | Choose desired workflows and evaluate service(s)                             | Client behavior, storage, sharing, backup and restore                                     | More storage/services and richer household integration      |
| Coding                      | Persistent workspace and specialist coding tool                              | Build/edit/review/reconnect on real projects                                              | Dedicated dev VM/host, CI and disposable agent workers      |
| Research                    | Representative Arabic/English sources, OCR and library search                | Extraction/search quality, source references, corpus ownership                            | Larger indexes, analysis tools and specialist bots          |
| Replaceable providers       | Try a supported model/provider switch                                        | Reuse useful skills/files and name limitations                                            | Agent replacement and adapter improvements                  |
| Voice/hearing               | Define interaction and privacy first                                         | Audio hardware, recognition, speaker/consent and reliable stop/mute                       | Room devices, local speech stack and deeper TV interaction  |
| Local/offline inference     | Benchmark only after exact specs and task choice                             | Memory, latency, Arabic/tool quality, concurrent service load                             | More RAM, GPU or dedicated inference machine                |

These are candidates, not assurances that all are suitable for the current Dell.
Local/offline capability, model size, OCR throughput and hardware purchases
remain unverified. Hardware willingness does not imply a purchase plan.

The current direction permits cloud/API intelligence first, including coding
and research. Local home-service tasks are a separate goal: evaluate actual
photo/media/control actions, task reliability, Arabic quality and fallback
behavior rather than equating learned skills with a stronger base model.
Budget and storage context live in [vision](vision.md#existing-hardware-user-reported).

## Discussion progression

1. Clarify people, interaction surfaces and a few real tasks. This is underway.
2. Compare foundation layouts including the physical TV and current Fedora.
3. Choose a narrow experience to evaluate; a software experiment need not imply
   a full host reinstall or real-data migration.
4. If implementation is authorized, establish durable state, access and recovery
   alongside that experience rather than after important data accumulates.
5. Add capabilities as real use reveals their value and cost.

Private networking can move early if remote access is essential. Agents, coding,
research or TV can each be the first useful workflow; there is no rule that AI
must wait until a complete family platform is deployed.

## Revisit when projects change

At a candidate's evaluation, adoption or replacement, refresh its upstream
capabilities and support. Keep conclusions and reasons in the catalog. A better
project appearing in mid-2027 can trigger a replacement discussion without
changing ownership of the family's originals and valuable work.

Revisit capacity when another bot/person, a large import, or new inference job
changes concurrent load. Revisit the layout when another machine becomes useful.
Choose reviews around real changes rather than inventing calendar commitments.

## Signs that the next step should change

High maintenance effort, poor family usability, unexportable valuable state,
missing recovery, unacceptable data flows, or TV/service contention are reasons
to simplify, replace a component, change resource allocation, or split machines.
They are discussion inputs, not automatic permanent exclusions.
