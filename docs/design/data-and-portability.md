# Portability and lasting ownership

Owns how valuable work survives changes of agent, model, subscription, API,
application or hardware. This is a proposed design response to Ash's goals,
not an assurance that the current tools already meet them.

## Different kinds of change

| Change                    | What should remain                                   | What may need adaptation                                    |
| ------------------------- | ---------------------------------------------------- | ----------------------------------------------------------- |
| Model                     | Files, sources, skills and account ownership         | Prompting, context limits, tool/vision quality              |
| API/provider/subscription | Same useful workflows and durable state              | Authentication, supported features, billing and data policy |
| Agent product             | User knowledge, work, skills and inspectable history | Tool contracts, memory import, schedules, conversations     |
| Application               | Exportable originals and meaningful metadata         | Formats, identity mapping and feature-specific state        |
| Machine/OS                | Recoverable services and working data                | Paths, permissions, devices and deployment configuration    |

Supporting multiple providers is narrower than supporting arbitrary agent
replacement. An API compatibility layer alone cannot migrate memory, browser
profiles, custom tools, or unfinished tasks.

## What needs to survive

Ash wants skills and valuable state retained without dependence on one model
or subscription. Exact completeness and immediate-continuation requirements
remain open; use this inventory to investigate them.

| State                                        | Proposed durable home                                               | Portability limit to investigate                                 |
| -------------------------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Companion identity                           | Readable character/voice description under user control             | Different models may interpret the same description differently  |
| Original PDFs, books, photos, files and code | User-owned storage/applications, separate from agent runtime        | Supported export, metadata, permissions, licensing               |
| Human annotations and research conclusions   | Exportable notes with source/page references                        | Preserve anchors and distinguish human from generated notes      |
| Skills and reusable procedures               | Reviewed, readable files under user control                         | Agent-specific format and executable dependencies                |
| Tools and service actions                    | Documented adapters/APIs                                            | Protocol support is not identical authorization or semantics     |
| Preferences and durable memory               | Inspectable records with provenance and user ownership              | Not every internal memory structure has a lossless export/import |
| Conversations                                | Original records plus useful export where supported                 | Attachments, branches, tool events and provider metadata         |
| Browser profiles and logins                  | Protected state with recoverable credentials                        | Browser/OS encryption, sessions expiring, profile compatibility  |
| Schedules and automations                    | Exported definitions and named credentials                          | Different runtimes and retry/approval behavior                   |
| Coding work                                  | Normal Git repositories plus uncommitted/unpushed state             | Editor buffers and ephemeral task files need explicit treatment  |
| Search indexes and embeddings                | Rebuildable from originals and retained annotations where practical | Embedding model changes can require reindexing                   |
| Running tasks                                | Checkpoints or recorded work products where supported               | Live execution usually needs explicit handoff or restart         |

This is a logical ownership model. It does not choose a universal database,
memory service, vector store, file format, or synchronization protocol yet.

## Server state and device access

Planning selection, 2026-11-17: the home server is the authoritative location for
personal agent state. A phone or laptop connects to its owner's environment;
installing a client must not silently create a second independent assistant.
See [family access](experience.md#family-access-the-missing-connection) for the
identity and client design. This is a target architecture, not a verified sync
feature across every Hermes interface.

| State                                          | Authoritative location                             | Device behavior                                                               |
| ---------------------------------------------- | -------------------------------------------------- | ----------------------------------------------------------------------------- |
| Bot identity, memory and preferences           | Owner's persistent server environment              | Read/edit through the authenticated service                                   |
| Conversations and attachments                  | Owner's server-side session storage                | List and resume the chosen conversation; local caches depend on client        |
| Active jobs, schedules and approvals           | Server runtime and durable records where supported | Observe, approve or cancel through the client; disconnect is not cancellation |
| Personal drafts and specialist skills          | Owner/bot-specific server storage                  | Clients manage them remotely                                                  |
| Approved reusable skills                       | Versioned server skill library                     | Each environment uses an identified release                                   |
| Bot browser profiles and accounts              | Protected server desktop/browser environment       | Remote viewing/control when configured; not a shared human browser profile    |
| Photos, calendar, files and research originals | Their owning services and storage                  | Native apps can access those services directly                                |
| Local coding workspaces                        | Explicitly chosen laptop or server workspace       | Git/file transfer under that workflow; not automatically part of chat sync    |

Opening the same bot on two devices should offer the same server conversations.
A new conversation remains distinct from resuming an existing one; shared memory
does not make transcripts identical. Use one coordinated runtime for each bot
home, not independent laptop and server writers. Test concurrent messages,
reconnect, cancellation and duplicate actions against the selected release.

Do not synchronize a live Hermes home or SQLite database between devices with
Syncthing/drive sync as the session-sharing mechanism. Use the server's client
protocol and supported consistent backups. A supported export is a separate
artifact, not a second live database.

Server-authoritative does not mean no local copies: browser storage, downloads,
notifications and native-client caches may retain content. Inspect actual client
behavior and device sign-out/revocation. Cloud inference can still receive the
selected conversation/context; server storage alone does not make inference local.

The server must be reachable for its bots to act. Local inference can remove
model-provider internet dependence only when all required tools also work
locally. An offline phone is not an offline copy of the household assistant;
cached reading or queued messages require explicit client support.

## Shared skills without shared private state

Planning selection, 2026-11-17: maintain a reviewed, Git-versioned skills library
on the server, with per-person/bot drafts and explicit release adoption. This
repository remains discussion-only; private/runtime skill files are not being
created here.

An approved skill describes a reusable procedure such as calendar lookup. The
person's tool credentials determine which calendar it can access. A common
procedure must not contain another person's password, chat, legal case facts or
memory. Keep personal and specialist libraries separate when their content is
private. Permission to load a skill does not grant permission to invoke its tools.

Hermes documents external skill directories and the Agent Skills format.
External directories are not inherently read-only: the process can modify them
when filesystem permissions allow it. Local/project skills can also shadow
shared skills of the same name. Therefore enforce a read-only shared release
through OS permissions/mounts, keep new learning in a writable personal area,
and check overrides when applying fixes. Agent-specific scripts, dependencies
and tool names still need compatibility tests when changing runtimes.
Source reviewed 2026-11-17: [Hermes skills](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills#external-skill-directories).

Promotion flow: personal draft → review for correctness and private information
→ try with test data → publish an identified library release → opt environments
into it → retain the previous release for recovery. A shared improvement is not
an immediate uncontrolled rewrite of every person's assistant. Operational
rollout belongs in [maintenance](../operations/storage-and-maintenance.md#updates-and-replacement).

## Memory ownership and correction

Possible scopes are a person's private context, deliberately shared household
context, a specialist research/project context, and the companion's identity.
Private person/bot state is the default; household context is shared deliberately.
How specialists within one person's environment reuse that person's memory
remains open. A consistent voice does not require merging private information.

Useful memory records may need an owner, source, date, confidence, visibility,
and a correction/supersession relationship. Decide deletion and export behavior
for notes, source records, derived indexes and history together. The behavior
we want is discussed in [companion](companion.md#memory-and-learning-behavior).

Back up identity and valuable memory along with skills. Keep original evidence
available where permitted so a replacement agent need not trust an old summary
as its only source. Storage location alone does not prevent relevant retrieved
context from reaching an external model.

## Ways to reduce dependence

- Keep the authoritative research corpus outside a single bot's private memory.
- Keep application permissions attached to people/service identities rather
  than embedding universal credentials in prompts or skills.
- Give specialized agents access to the same permitted sources through adapters
  instead of copying all knowledge into each conversation.
- Separate reviewable skill intent from product-specific configuration.
- Prefer documented exports and preserve a working old environment during moves.
- Record a provider's limitations rather than treating every API as interchangeable.

Standardization can also become maintenance work. Introduce a custom adapter or
memory layer only when it solves an observed portability gap.

## Proposed replacement test

Once a candidate is chosen, a small exercise could change a provider/model,
recreate a workspace, reuse a skill, retrieve an original document and note,
and explain what failed to carry over. A later agent replacement should have
its own test. Name losses and manual conversion rather than declaring success
because the new bot can answer one question.

## Portability and backup

Export makes a migration possible. An independent backup protects against loss.
A live shared data folder provides neither a tested migration nor an independent
recovery copy by itself. Destination choice and restore procedures belong in
[storage and recovery](../operations/storage-and-maintenance.md).

For sensitive data, track what reaches external inference separately from where
the files are stored. See [security](../operations/access-and-privacy.md#privacy-and-external-inference).
