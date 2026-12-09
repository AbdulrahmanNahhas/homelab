# People, applications and interfaces

Owns the workflows offered to people and the surfaces they use: family chat,
TV, services, messaging, and voice. Tool selection stays in the [catalog](../ai-homelab-master-list.md);
specialist coding/research environments live in [workspaces](workspaces.md).

## Application workflows

### Workflows to explore

| Need               | Experience to design                                                               | Existing candidate ideas                                          |
| ------------------ | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Photos             | Upload, browse, share, find a photo through chat with correct permissions          | Immich                                                            |
| Media              | Browse/play a show on the TV and recover manual control                            | Jellyfin, Nahhasio; distinct experiences to discuss               |
| Drive/files        | Private folders, shared folders, phone/computer access, sync and conflict handling | Nextcloud, OpenCloud, Seafile; Syncthing for a distinct sync need |
| Calendar           | Shared household events and agent-assisted changes                                 | Application not selected                                          |
| Simple AI help     | Fast questions and a few useful service actions                                    | Dedicated chat UI, agent UI, or messaging; exact app open         |
| Research library   | Large Arabic/English source collection, search, OCR, analysis, specialist bots     | See [research design](workspaces.md#research-library)             |
| Teaching           | Preparation, explanations, worksheets or other actual teaching work                | Workflow and application open                                     |
| Books and reading  | Personal/shared libraries and reading state                                        | BookOrbit; confirm exact project                                  |
| Saved web content  | Capture, retrieve, export, optional enrichment                                     | Karakeep                                                          |
| Document archive   | Find household documents with appropriate privacy                                  | Paperless-ngx                                                     |
| PDF tools          | Occasional manipulation and conversion                                             | Stirling-PDF                                                      |
| Passwords          | Separate human/agent access, recovery and possible family sharing                  | KeePassXC/KDBX, Vaultwarden, Bitwarden, 1Password                 |
| Smart home/cameras | Actual device actions, local behavior, recording scope                             | Home Assistant, Frigate; devices and need unconfirmed             |

Do not collapse these into one app merely because an agent can call them.
Equally, avoid adopting several overlapping applications without a distinct
workflow. A family UI can stay simple while specialist environments are rich.

### Evaluation questions

1. What exact workflow and person benefits, on which real devices?
2. What is the exact project, current support model, license and deployment path?
3. How do Arabic/English, RTL, accessibility, and real sample content behave?
4. Who owns private/shared content and who can recover or revoke access?
5. Can humans use it if the agent or custom interface is unavailable?
6. Can useful originals and metadata be exported? What state is trapped?
7. What reaches external services, and can optional AI be disabled?
8. What storage, RAM, CPU/acceleration and background work does it require?
9. What are the update, backup/restore, and removal procedures?
10. Does an integration add real value, and is its API sufficiently scoped?

Research what is relevant when a candidate becomes active; do not audit every
catalog entry before discussing a first workflow.

### Minimum service record before real data

If implementation is later authorized, add a real service record containing:

| Field                 | Record                                                                     |
| --------------------- | -------------------------------------------------------------------------- |
| Purpose and owner     | User workflow, operator and recovery contact                               |
| Deployment            | Version/source, host/guest, runtime and update method                      |
| Dependencies          | Databases, extensions, storage and required external services              |
| Identity and exposure | Users/roles, service accounts, ports, private URL and outbound connections |
| State                 | Every persistent path/volume and its owner                                 |
| Credentials           | Identifiers and delivery/recovery method, never values                     |
| Recovery              | Consistent capture, destinations, restore procedure and actual evidence    |
| Health and resources  | Useful probe, limits, growth and alerts                                    |
| Portability/removal   | Exports, known losses, migration and retained/deleted state                |

There are no implementation records yet. Do not populate hypothetical versions,
paths, ports or green status to make the plan appear finished.

## Interaction surfaces

### Family access: the missing connection

Planning architecture selected under Ash's delegation, 2026-11-17: **private
personal bots on the server, reached from multiple clients**. Telegram is an
optional channel. The design does not depend on the release of Hermes Mobile.
Selecting this architecture does not claim the complete experience is deployed
or already available in one product.

#### People, bots, conversations and devices

A person is the owner and access boundary. Each person can have several bots;
each bot has its own identity, memory, tools and conversations. A device is a
client of those bots, not another copy of the person's agent. Skills are reusable
procedures, not separate people or bots.

```mermaid
flowchart TD
    AP["Ash · phone and laptop"] --> AA["Authenticated Ash endpoint"]
    FP["Father · phone and laptop"] --> FA["Authenticated father endpoint"]
    AA --> AB["Ash environment · personal bot and specialists"]
    FA --> FB["Father environment · personal, legal, business bots"]
    AB --> AS["Ash private chats, memory, files and accounts"]
    FB --> FS["Father private chats, memory, files and accounts"]
    LIB["Approved skill releases · read-only"] --> AB
    LIB --> FB
    AB --> TOOLS["Service adapters · per-owner permissions"]
    FB --> TOOLS
    AB -. "Attributed request · recipient rules" .-> FB
```

Repeat the person boundary for the other household members. A shared household
bot is optional and has its own explicitly shared resources; it does not gain
everyone's personal histories. Relatives can be added without joining all
private data. Several bots can use one inference service; a model need not be
loaded separately per bot. Actual concurrent capacity remains unknown.

#### Profiles inside a private environment

Use a separately authorized server environment per person, with durable storage
and an endpoint that exposes only that owner's environment. Separate OS service
users or appropriately restricted containers are deployment candidates; final
packaging remains tied to the platform choice. Multiple specialist profiles
within that boundary belong to the same person. They do not automatically share
all memories; grant particular sources or implement explicit handoffs.

[Hermes profiles](https://hermes-agent.nousresearch.com/docs/user-guide/profiles)
provide separate state for assistants. They do not establish family privacy
under a common OS account. The [dashboard documentation](https://hermes-agent.nousresearch.com/docs/user-guide/features/web-dashboard)
explicitly calls for separate users/containers to separate tenants. A URL/profile
selector, another password or `--isolated` alone is insufficient. The family
must not be connected to Ash's host-wide administrative environment.

Server administrators can ordinarily access hosted state. Host-root access in
Ash's agent would also bypass these person boundaries. Distinguish private from
other family clients/bots from private against the administrator; the latter
requires a different trust/encryption design. Broad administrative control and
its recovery rules remain open in [authority](../operations/access-and-privacy.md#authority-and-isolation).

#### Client choices

Evaluate the existing Hermes browser workspace first as the common access path,
then offer native Desktop on supported laptops. Add Mobile when it meets the
same contract. These clients must attach to the owner's server environment.

| Client                            | Current evidence and intended use                                                                 | Remaining acceptance work                                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Hermes browser workspace (Webapp) | Upstream documents the Desktop workspace served by a gateway, remote sign-in and gateway-run chat | Android/iOS layout, reliable login, private endpoint mapping, uploads, reconnect and real family usability      |
| Hermes Desktop                    | Upstream documents macOS Apple Silicon/Linux clients and authenticated remote backends            | Exact Mac/Linux compatibility, remote Bot Mode/session behavior and client/backend version compatibility        |
| Hermes Mobile                     | Official page is a beta waitlist; user knows it is not ready                                      | Self-hosted remote server support, Android/iOS support, history continuity, notifications and device revocation |
| Telegram/other messengers         | Optional additional channel when wanted                                                           | Channel privacy, session mapping and approval delivery; not the mandatory family interface                      |
| Simplified family client          | Fallback if existing clients fail ordinary family use                                             | Select an existing compatible product before considering custom development                                     |

Sources reviewed 2026-11-17: [Desktop and browser workspace](https://hermes-agent.nousresearch.com/docs/user-guide/desktop),
[Mobile waitlist](https://hermes-agent.nousresearch.com/mobile).
The Webapp is distinct from the machine-management dashboard; it is nevertheless
a powerful workspace, with file/terminal/configuration capabilities, not a
proven restricted consumer chat portal. Do not promise a chat-only role without
verifying enforcement. Access is limited by its per-person backend, and useful
simplification still needs evaluation. Do not assume installable PWA behavior,
offline chat, background delivery or mobile push.

Use authenticated private LAN/VPN access and HTTPS appropriate to the clients.
Network membership alone is not authentication. Product choice for remote access
and SSO remains open; five person-specific endpoints do not require a custom
central identity portal. Design device access revocation and recovery before
distributing credentials. A laptop client is not automatically permission for
the agent to control that laptop: its persistent desktop/browser lives on the
server unless a separate device-control integration is granted.

#### What someone actually does

1. Father opens his saved browser link or remote Desktop connection and signs
   into his environment. He sees his bots, not a household administrator roster.
2. He opens his research bot and starts or resumes a named conversation. An
   uploaded PDF is stored in its intended private server location; the research
   library remains a separately owned source collection.
3. On his phone he connects to the same environment and resumes that conversation.
   Another bot or new conversation is a deliberate choice. This cross-device
   path is an acceptance requirement, not a claim about unreleased Mobile.
4. Closing the client leaves server work running when the runtime supports it.
   Pending jobs/results must be visible on reconnect. Message delivery while the
   phone is closed needs a separately verified notification channel.
5. For photo lookup, playback or a calendar edit, a configured adapter checks the
   person's service permissions, performs the action, and reports its outcome.
   Client installation alone does not implement these service integrations.

Chats, memory and skills are server-authoritative; local caches depend on the
client. See [state locations](data-and-portability.md#server-state-and-device-access)
and [shared skills](data-and-portability.md#shared-skills-without-shared-private-state).
Native drive/photo/calendar apps remain useful for direct browsing and editing.

#### Communication between people's bots

The internal route is independent of the phone app: owner's request → sender's
bot → authenticated request to recipient's bot → recipient's recorded rule or
approval → authorized service action → result to the correct owner/client.

Only the request and permitted context cross the boundary. A request does not
grant access to the recipient's memory or authority. For “ask my brother to add
dinner,” show pending until acceptance or an applicable explicit rule; avoid
duplicate calendar writes on retry. The recipient must be able to decline.

Hermes Bot Mode's `message_agent` has canonical Bot Chat/setup restrictions.
Do not assume it automatically bridges separately isolated people or every
client session. An authenticated peer/A2A adapter and durable request/approval
delivery are candidates, still requiring design and tests. See [coordination](companion.md#personal-bots-and-communication).
If Telegram is later used, its bots do not receive each other's messages;
it is a human-facing channel, not the internal request mechanism.
Source: [Telegram bot FAQ](https://core.telegram.org/bots/faq).

#### Proof required before household rollout

Use two test owners, each with two bots, and a phone plus laptop for one owner.
Demonstrate private endpoint/profile access, same-conversation resume, distinct
specialist memories, permitted source sharing, reconnect during a task, and
concurrent-message behavior. Reject cross-owner file/history/credential access.
Apply and revert one shared skill release without exposing private drafts.
Complete one pending/accepted/declined calendar request, verify the actual event,
test retries, revoke a device, and restore owner state from a consistent backup.

These tests separate documented building blocks from a finished family product.
If Hermes's interfaces cannot deliver this without substantial custom work,
reconsider the client or runtime before committing all household data. Final OS,
deployment configuration, detailed account recovery and notification provider
remain open; none is resolved merely by choosing the agent runtime.

### Different people can use different surfaces

| Surface                       | Intended value                                                 | Choice to explore                                                      |
| ----------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Family chat                   | Fast questions, photo lookup, play requests and simple actions | Existing chat UI, Hermes/bot UI, messaging or a small custom interface |
| Ash's personal environment    | Advanced agent work and inspectable long-running tasks         | Personal desktop/chat plus specialist tools                            |
| Coding interface              | Source review, changes, terminals and development feedback     | Specialist coding agents/editor rather than compulsory family chat     |
| Father's research environment | Library search, OCR, sources, analysis and specialist bots     | Research application(s) and agent(s) suited to the workflow            |
| Teaching workspace            | Useful teaching outputs                                        | Clarify actual tasks before selecting                                  |
| TV                            | Find/open content and apps from a distance                     | Media-centered UI, launcher, kiosk or custom shell                     |
| Messaging group               | Shared requests and household coordination                     | Telegram, WhatsApp, Signal or another channel; none selected           |
| Voice                         | Speak to and hear the system                                   | Later microphone/speaker, wake behavior and privacy design             |

An existing application may supply the interface. A custom dashboard is an
option, not a mandatory front door or a fixed navigation-only product.

### Physical TV experience

The Dell already drives a non-smart TV. General GNOME currently feels poorly
matched to mostly opening an app and watching content. This is a UX problem to
explore before choosing a replacement desktop or OS.

| Approach                          | Benefit                                                  | Tradeoff                                                |
| --------------------------------- | -------------------------------------------------------- | ------------------------------------------------------- |
| Media-centered frontend           | Content-first navigation at TV distance                  | Non-media apps may need another launcher                |
| Focused app launcher              | Simple way to open several useful apps                   | Requires consistent Back/Home, input and focus behavior |
| Single-app/kiosk session          | Direct and minimal when one app dominates                | App switching and recovery need a deliberate path       |
| Custom shell                      | Could combine media, household status and AI interaction | A separate product to maintain                          |
| Improved existing desktop session | Lowest disruption while learning                         | May still feel like a computer desktop                  |

These are proposed alternatives. [GNOME documents single-app mode](https://help.gnome.org/system-admin-guide/lockdown-single-app-mode.html)
(reviewed 2026-11-17); that establishes an option, not compatibility or a selected UI.
Labwc/Quickshell, a GPUI client and native clients remain earlier ideas in the
catalog, not dependencies of the host.

Discuss current input devices, remote navigation, audio, subtitles, font size,
startup behavior, app switching, and how a person regains control. Decide whether
AI background work has its own display while the TV stays undisturbed.

### Acting through services or the screen

A request such as “play this show” might use an application's API, remote-control
interface, or visible desktop interaction. Compare reliability, authorization,
and user feedback before choosing. Do not assume every app exposes a suitable API.

For a custom integration, favor documented APIs, requesting-user permissions,
server-side credentials, bounded requests, clear errors and source/freshness
information. Direct application-database writes need a justified design rather
than a convenient shortcut.

### Assistant permission model

The model proposes actions; the tool or application checks actual identity and
authority. Broad operator control and ordinary family requests may need different
tools and accounts. See [security](../operations/access-and-privacy.md#authority-and-isolation).

When approval is wanted, bind it to the actual target/action/parameters and
define expiry, retries and duplicate-action handling. A chat statement that an
action succeeded is not evidence that the application performed it.

### Messaging and voice

Group membership, bot identity, message retention, attachments and inferred
speaker identity affect privacy. Encrypted transport alone does not establish
end-to-end privacy through the bot, logs, tools and model provider. Local models
would address inference data flow, not automatically every messaging dependency.

Voice adds household consent, who is speaking, accidental activation, visible
listening state, mute controls and playback interruptions. No hardware or voice
pipeline has been selected. These remain roadmap topics, not requirements for
the first prototype.
