# Vision and current context

Owns what Ash has told us, the people and machine we are designing for, and the
experiences under discussion. Updated from the conversation on 2026-11-17.

## Main idea

A useful, futuristic AI home environment that keeps evolving: personal agents,
family services, research, programming, and interaction with the living-room TV.
Ash wants to start with existing hardware, add capabilities progressively, and
remain free to change projects, agents, models, APIs, and subscriptions.

The aim is usefulness across different lives and workflows. A single universal
application is not required. The current interests below are revisable, not a
fixed release specification.

## People and experiences

There are **five people in the household**, with possible expansion to other
relatives. We have discussed these needs; this is not a full account inventory.

Three household members have their own laptops. Computers include macOS and
Linux; phones are mostly Android with one iPhone. Exact models/OS versions are
unknown. Ash wants personal bots accessible across devices, with server-held
skills and managed updates; Telegram is optional and Hermes Mobile is not a
dependency of the design.

| Person or context              | What Ash described                                                                                                                                    | Still to discover                                                                         |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Ash                            | Powerful personal AI, programming, coding agents, persistent working environments                                                                     | Main coding tasks, client tools, agent independence, workspace layout                     |
| Father                         | Large evolving research library: Arabic/English PDFs, books, web sources, databases, OCR, search and analysis; specialist bots such as legal/business | Corpus size, scanning quality, desired outputs, citations, access to paid/private sources |
| A household member who teaches | Teaching-related help                                                                                                                                 | Subject, age group, lesson/assessment workflows, document needs                           |
| Family generally               | Fast simple questions and useful actions against home services, such as finding photos or playing a show                                              | Devices, language/UI preferences, sharing and per-person history                          |
| Shared household               | Drive/file storage, possibly a shared calendar and messaging group                                                                                    | Ownership, editing permissions, preferred clients and messaging channel                   |
| TV users                       | A useful screen interface for opening apps and watching content                                                                                       | Input device, audio, app launcher/media UI, control handoff with AI                       |

Jellyfin and Immich were examples of desired service interactions, not claims
that those services are installed. OpenClaw was an example of a possible different
research tool, not a selection. T3 Code was mentioned as a coding-workflow example;
its exact intended project and role need confirmation.

## Existing hardware: user-reported

| Item                    | What is known                                                                                                     |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Starting machine        | Existing Dell Micro PC                                                                                            |
| Current OS and desktop  | Fedora Atomic with GNOME; exact variant/version unknown                                                           |
| Physical display        | Already connected to the household's non-smart TV                                                                 |
| Current screen use      | Mainly opening one app to watch something; GNOME feels poorly matched                                             |
| Existing data           | Ash reports nothing important needs preserving and is willing to reformat                                         |
| Expansion               | New hardware can be considered in the future; begin with this machine                                             |
| Detailed specifications | To be supplied later; CPU, RAM, storage, GPU and upgrade limits unverified                                        |
| Current data            | User estimates less than 500 GB across the present collection                                                     |
| Growth target           | Roughly 4–5 TB of working storage, plus a separate backup destination; retention/headroom still open              |
| Procurement             | UK, Turkey, China, Saudi Arabia, Qatar and EU sourcing are possible; used/refurbished acceptable                  |
| Hardware budget scope   | Storage, backup, UPS and audio peripherals should be considered together; taxes excluded from the requested scope |

Ash has discussed a roughly USD 1,000 hardware goal for local/offline home
intelligence; exact shopping plan and purchase timing are open. This is not a
quoted build cost or purchase approval.

The imported 16 GB RAM / 1 TB configuration is not confirmed. Willingness to
reformat is planning context; no disk action is part of this repository work.

## Current preferences

- Hermes is the selected starting agent platform under Ash's delegated choice;
  alternatives and replacement triggers are documented, not permanently excluded.
- A powerful, evolving AI with a consistent conversational personality and
  lasting memories is central to the experience; character details are open.
- Current discovery should explain available technology and capabilities first;
  character/name/voice details can be discussed later.
- Explore one or several persistent bots per person, each using many skills,
  and communication between bots acting for different people. A concrete example
  is asking a brother's bot to consider a calendar request or notify its owner.
- Ash's tentative starting pattern is an advanced personal environment while
  family members mainly get easy chat and services; specialist needs may use
  other applications or agents.
- The AI should have its own persistent computer, accounts and permissions,
  with broad ability to act across the server and open/control applications.
- The physical TV is part of the desired experience, not merely an admin monitor.
- Skills and other valuable state should survive changes of agent or provider.
- Voice/hearing, more local/offline inference, and additional hardware are
  possible later directions. No timing or hardware capability is established.
- First-version intelligence can use cloud/API models. Local/offline everyday
  control is a hardware goal; coding and research may continue to use APIs.

Precise authority, per-person privacy, and the meaning of lossless replacement
are still open. See [agent computer](design/companion.md), [security](operations/access-and-privacy.md),
and [portability](design/data-and-portability.md).

## Questions we will discover progressively

Exact clients and user journeys; family identities and sharing; cloud/API privacy
and budget; media and research collection sizes; agent permissions; TV controls;
hardware specifications; network reachability; backup destinations; maintenance
tolerance; and the first experience worth trying.

These are a discovery backlog, not a questionnaire to finish before useful
discussion. The next round lives in [decisions](decisions.md#next-discussion).
