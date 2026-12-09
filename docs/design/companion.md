# AI companion: personality, memory and action

Owns the AI's character, continuity, contextual understanding, learning behavior,
and persistent computer. User goals live in [vision](../vision.md); data ownership
lives in [portability](data-and-portability.md); permissions and disclosure live
in [access and privacy](../operations/access-and-privacy.md).

## Desired experience

Ash wants an agent with its own accounts, persistent browser, files and desktop,
able to act broadly across the server, open apps, and potentially use the TV.
Hermes is the selected starting runtime, not a permanent dependency. Other people may
use different agents or specialist applications.

## Selected starting platform

This selects the runtime, not a ready family application. The server-centered
phone/laptop architecture and remaining delivery/identity work live in
[family access](experience.md#family-access-the-missing-connection). Family
rollout is conditional on that complete path working; feature lists alone are
not acceptance evidence.

**2026-11-17: use Hermes for the initial agent environment.** Ash explicitly
delegated comparison and selection for the plan. This is a revisable planning
choice, not an installation or a claim of tested household reliability.

The rationale is the documented combination of persistent Bot Mode, profile
state, reusable skills, memory, routines, inter-bot messages and browser/desktop
tools. It matches the requested experience without first assembling a custom
agent framework. This is a fit judgment, not a benchmark win over OpenClaw.

| Part                     | Starting choice                                                                   | Why / boundary                                                                                                    |
| ------------------------ | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Primary runtime          | Hermes                                                                            | Build around one coherent candidate and test real workflows                                                       |
| Bot arrangement          | Persistent personal and specialist bots; begin with two test identities           | A bot can use many skills; avoid precreating a large unused roster                                                |
| Personality and memory   | Hermes's native persona, curated memory, history and skills first                 | Character details remain deferred; add memory infrastructure only for an observed gap                             |
| Inference                | Cloud/API first, configurable per workload                                        | No single model/subscription selected; local runtime remains a measured later choice                              |
| Computer use             | Hermes browser and built-in Cua route                                             | Virtual agent display and physical TV remain separate work surfaces to validate                                   |
| Everyday service actions | Documented application tools/APIs where suitable                                  | Calendar/photos/media need adapters and real account permissions; UI automation remains useful for app-only tasks |
| Lasting data             | Preserve originals, reviewed skills and useful exports outside runtime dependence | Export/import and recovery tests are required; no promise of lossless internal-state migration                    |
| Initial machine          | Retain existing Fedora Atomic for prototype planning                              | No reinstall needed to select the application; runtime/display compatibility still untested                       |

### Why not the alternatives as the initial core?

**OpenClaw remains the fallback.** It documents comparable multi-agent routing,
memory and session messaging. Further research also confirms
[computer use](https://docs.openclaw.ai/nodes/computer-use) and an
[experimental Cua plugin](https://docs.openclaw.ai/plugins/reference/cua-computer)
for desktop control. Do not claim desktop capability is exclusive to Hermes.
Running both full stacks now would add state and maintenance without a proven
need. Reconsider OpenClaw if Hermes fails essential workflows, deployment or
authority boundaries, required channels, or acceptable maintenance/resource use.

**Nod is deferred for the shared household core**, not dismissed as a competitor.
Its one-person published scope and browser/web LAN restrictions are a weaker
fit for multiple persistent personal agents acting across private services.
Its approvals, inspectable memory and task UX remain useful comparison ideas.
Reconsider when multi-person/cooperating-agent support and the required private
integration paths are demonstrated, or when a separate single-owner use case wins.

**Do not build a custom framework first.** [Pi](https://github.com/earendil-works/pi)
is an agent toolkit/coding CLI; [OpenHands](https://github.com/OpenHands/OpenHands)
targets development agents. Both remain possible specialist components. Selecting
one as the household foundation would require additional integration work before
meeting the stated personal-bot experience. Neither is ruled out for coding.
The catalog retains imported aliases and links for traceability.

### Acceptance and replacement triggers

Before adoption beyond test data, demonstrate: two persistent bots; authenticated
sender/recipient routing; a calendar request with accepted/pending/failed results;
duplicate/conflict handling; intended person-level access boundaries; correction
and recall of a remembered fact; useful skill reuse; browser login after restart;
human takeover; model/provider switching; and export/restore of unique state.

Profiles are a state organization mechanism, not proof of private multi-user
isolation. The intended family design uses separate person/service identities
and deployment boundaries where needed. Do not share the operator's broad
administrative credentials with every family bot by convenience. Ash's desire
for a broadly capable operator agent remains part of the plan.

Arabic quality, latency, memory usage, complete migration, TV behavior and
maintenance remain untested. Local inference must repeat the same tasks; count
context and concurrent turns as well as model weights. A failure can trigger a
configuration change, another runtime, or a split layout rather than forcing
the household into this initial selection.

Ash also wants a powerful, useful, evolving AI with a real conversational
personality and lasting memories, talking like a familiar member of the home.
The name, character, voice, degree of proactivity and one-versus-many companions
are not chosen. Treat personality as a central experience, not terminal styling.

## What makes the companion feel continuous

The following are design dimensions to discuss and test, not a selected memory
stack or a guarantee of human-like understanding.

| Dimension                 | Desired behavior                                                         | Design question                                                                   |
| ------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Identity and voice        | Recognizable character, conversational rhythm and values across sessions | Name, language, warmth, humor, directness, disagreement and boundaries?           |
| Knowledge of people       | Recall relevant preferences, projects and corrections                    | Which facts are personal, shared, uncertain, outdated or intentionally forgotten? |
| Shared history            | Refer to actual earlier events and unfinished work                       | How is the event recorded and retrieved without inventing a memory?               |
| Understanding the home    | Know what services/devices exist and check what is happening now         | Which facts need live tools rather than a remembered assumption?                  |
| Useful skills             | Reuse a successful procedure and improve it after feedback               | Which lessons become reusable skills and how can they be inspected or reverted?   |
| Initiative                | Follow up, prepare work or start approved routines                       | When may it speak first, interrupt, act quietly or wait?                          |
| Continuity through change | Retain meaningful identity/history when changing tools/models            | What transfers directly and what needs adaptation or behavioral retesting?        |

An example to investigate: “Put on what we were watching yesterday.” It could
require the requesting person's identity, real playback history, current TV
state, a suitable service action, and a short natural response. Personality
alone does not provide that context; a large transcript alone does not ensure
the right memory is retrieved.

## Memory and learning behavior

Keep identity, personal facts, shared events, research sources, reusable skills,
active tasks and live service state distinguishable. The AI should be able to
correct a learned fact, explain where a memory came from when useful, and honor
an explicit forget request within the designed retention policy. Do not require
the person to maintain all context manually in every chat.

“Evolving” can mean learning a preference, improving a procedure, adding a tool,
or switching to a stronger model. These are different mechanisms. Saving notes
or skills does not by itself retrain model weights or guarantee better reasoning.
We can first evaluate useful learning from feedback without building a training
pipeline or selecting another memory service.

One named household companion with private personal areas, separate companions,
and a shared character with specialist bots are all open designs. Shared
personality does not have to mean a shared private memory pool.

## What Hermes currently offers

Primary sources reviewed 2026-11-17; these are documented mechanisms, not a
local test of personality consistency or household suitability.

- [Personality and SOUL.md](https://hermes-agent.nousresearch.com/docs/user-guide/features/personality):
  a durable identity/persona file and session-level personality overlays.
- [Persistent memory](https://hermes-agent.nousresearch.com/docs/user-guide/features/memory):
  agent notes, user-profile memory, past-conversation search, and learning into
  memories or procedural skills. Actual recall and correction need task tests.

These make Hermes a candidate for the experience. They do not establish that
every model will express the same character or remember every important event.
Keep a portable identity description and inspectable memories/skills independent
of any claim that the runtime is permanently selected.

## Personal bots and communication

Ash wants to understand available technology before defining the character.
The current example is one or several bots per person, each able to use many
skills, exchange requests, and act according to its owner's preferences and
permissions. This is an exploration target, not a chosen bot roster.

| Concept                 | Role in the design                                                            |
| ----------------------- | ----------------------------------------------------------------------------- |
| Persistent personal bot | Has its own identity, history, memory, configuration and ongoing relationship |
| Skill                   | Reusable procedure a bot can use; a bot can have many                         |
| Tool/integration        | Actual capability to query or change a service                                |
| Temporary subagent      | Helper created for a task; not automatically a lasting personal bot           |
| Inter-agent request     | Message/task with an identified sender, recipient and requested outcome       |
| Inference model         | Computes the next response/tool choice; can be local or API-based             |

Bots need not each load a different model. A proposed local setup can share a
model endpoint and schedule turns, retaining separate bot state. Simultaneous
activity, context and queueing still consume resources; bot count alone is not
a model-memory sizing rule.

### Current project evidence

Primary sources reviewed 2026-11-17. No household workflow has been tested.

| Candidate                                                                                   | Documented mechanism                                                                                                | What remains to integrate or verify                                                          |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [Hermes profiles](https://hermes-agent.nousresearch.com/docs/user-guide/profiles)           | Separate persistent configuration, memory, sessions and skills; Bot Mode presents profiles as bots                  | Person/account isolation, credential-sharing defaults, and entry points                      |
| [Hermes Bot Mode](https://hermes-agent.nousresearch.com/docs/user-guide/bot-mode)           | Attributed bot messages through `message_agent`, with specific canonical-chat/setup requirements; peer routes exist | Headless delivery, busy/offline cases and whether a reply means the service action completed |
| [Hermes A2A](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/a2a)           | Calling/exposing independent compatible agents across process/machine/framework boundaries                          | The actual peer's support, authentication, action semantics and data policy                  |
| [OpenClaw multi-agent](https://docs.openclaw.ai/concepts/multi-agent)                       | Separate agent workspaces/state and routed conversations                                                            | Workspace separation is not a hard sandbox; configure actual permissions                     |
| [OpenClaw session tools](https://docs.openclaw.ai/concepts/session-tool)                    | Cross-session/agent messaging such as `sessions_send` under configured access rules                                 | Sending a task is distinct from posting an external channel message                          |
| [Hermes local providers](https://hermes-agent.nousresearch.com/docs/integrations/providers) | Local endpoints such as Ollama or vLLM as well as cloud providers                                                   | Tool-capable model, real served context, latency, memory and task accuracy                   |

The same-product routes are the simplest first comparison. A2A is a later
interoperability candidate when independent products or machines actually need
to exchange tasks; it is not a complete memory migration or permissions system.

### Hermes, OpenClaw and Nod: first-pass comparison

Reviewed 2026-11-17. This is a documentation-based shortlist, not a runtime
benchmark or a conclusion about which product is more reliable.

| Requirement                         | Hermes                                                           | OpenClaw                                                                                             | Nod                                                                                                |
| ----------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Persistent personal/specialist bots | Profiles and Bot Mode are documented                             | Multiple agent workspaces/state and routing are documented                                           | Current published server offering is for one person; independent tasks share owner context         |
| Bots sending requests to each other | Bot messaging and peer routes are documented                     | Cross-agent session messaging is documented                                                          | Equivalent household bot federation has not been established by this review                        |
| Personality and memory              | Durable persona, curated memory and history tools                | Workspace memory is documented; detailed recall comparison still needed                              | Inspectable memory and learned procedures are advertised; quality needs task tests                 |
| Browser/computer experience         | Browser tools, Cua integration and virtual Bot Screen            | Managed browsers and computer-use/Cua integration documented; actual Linux session still needs tests | Own browser and workspace; private-LAN restrictions matter for home apps                           |
| Local versus API inference          | Both documented; effective context and tool use need measurement | Local/Ollama and API routes documented; equivalent task measurements needed                          | Local providers documented with tool/context requirements; no hardware sizing result               |
| Household privacy and authority     | Profiles do not alone establish per-person OS isolation          | Workspaces do not alone establish a hard sandbox                                                     | Owner-scoped model; sharing one server should not be assumed to provide separate family identities |
| Planning outcome                    | Selected starting platform                                       | Fallback if initial choice fails the required workflow                                               | Deferred household core; retain as competitor/UX reference                                         |

Nod's [official site](https://nod.n8n.io/) identifies it as a research preview,
offers Linux x64 preview and one-person self-hosting, and describes local model
support. Its [architecture](https://nod.n8n.io/docs/how-it-works/architecture/)
describes independent tasks sharing the owner's workspace/memory. Its
[security model](https://nod.n8n.io/docs/trust/security-model/) says browser/web
tools cannot reach the local network. This is not a claim that every other
integration route is unavailable; LAN adapters need their own investigation.

Additional OpenClaw evidence: [memory](https://docs.openclaw.ai/concepts/memory),
[browser profiles](https://docs.openclaw.ai/tools/browser/profiles), and
[local models](https://docs.openclaw.ai/gateway/local-models). These establish
documented mechanisms, not stronger memory, easier maintenance or better Arabic
performance than another product.

Compare account boundaries, recall/correction, skills, browser/desktop actions,
the brother/calendar workflow, local/API switching, exports, updates and resource
use. Unknown entries are research tasks, not automatic failures or rejection.
The first-pass evidence is retained here; the planning outcome is now the
[selected starting platform](#selected-starting-platform). Final OS choice stays
open in [the register](../decisions.md), informed by [platform/layout](platform-and-layout.md).

### Brother and calendar example

Proposed workflow, not an out-of-the-box guarantee:

1. Ash asks his bot to invite his brother to an event.
2. His bot sends an identified request with date/time/timezone and purpose.
3. The brother's bot checks calendar access, conflicts and explicit delegated rules.
4. It either asks its owner, declines, proposes another time, or performs an
   action within existing authorization.
5. The calendar/messaging adapter performs the operation and returns an outcome.
6. The requesting bot reports accepted, pending, declined or failed accurately.

“The owner usually likes this” can guide a suggestion. Automatic execution should
use an actual delegated rule or explicit acceptance, not a model's guess that the
owner would agree. A recorded rule might allow tentative family events but
require confirmation for external commitments. Exact policy is open.

Calendar candidates include [Nextcloud Calendar](https://docs.nextcloud.com/server/latest/user_manual/en/groupware/calendar.html)
with account sharing, or [Radicale](https://github.com/kozea/radicale) as a calendar
server requiring a client. These are alternatives to evaluate, not newly
selected services. A bot-specific adapter and tested permissions are still needed.

### Local models and reliable execution

Short routing, lookup and calendar tasks are plausible local-model evaluation
targets. Actual model quality must be measured with Arabic/English requests,
ambiguity, dates, tool choice and multi-step follow-through. The conventional
software should validate identities, arguments, permissions and duplicate requests.

The current Hermes provider docs specify a 64K context minimum for local agent
use with tools. Verify the selected version's behavior and actual context memory
before sizing hardware; a small model file alone does not establish suitability.
No throughput or reliable model size on the Dell is established.

Local bot-to-bot traffic, local inference and LAN services could run without
internet if all dependencies are available. Telegram delivery still needs its
external service; switching the model to local does not make Telegram offline.

### Initial workflow validation

If implementation is later authorized, validate Hermes with two persistent test
bots and one test calendar. Exercise a request, owner acceptance, a standing rule,
ambiguity, a conflict, offline recipient and retried delivery. Then try a local
model on the same tasks. Apply the same cases to OpenClaw if a replacement trigger
is reached; no parallel stack is needed merely to keep a fallback available.
No trial is authorized by this document.

## Separate the work surfaces

| Surface               | Intended role                                              | Question                                                      |
| --------------------- | ---------------------------------------------------------- | ------------------------------------------------------------- |
| Private agent desktop | Background computer work, downloads, authenticated browser | How does a person watch, sign in, take over, and stop it?     |
| Household TV session  | Media, app launching and visible shared actions            | How does the AI hand control back without disrupting viewing? |
| Coding workspace      | Source edits, builds, tests and development agents         | Persistent workspace plus disposable tasks, container or VM?  |
| Research workspace    | Source processing, indexes, notebooks and specialist bots  | Which user and applications own the durable library?          |

One desktop does not have to serve all four roles. Conversely, each role does
not automatically require a VM. The private agent screen and physical HDMI TV
must not be confused when evaluating a product.

## Hermes and Cua: upstream research

Sources reviewed on 2026-11-17 in this discussion; no local compatibility test.

| Capability                                                                                         | Documented behavior                                                                               | Design implication                                                                 |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| [Hermes browser](https://hermes-agent.nousresearch.com/docs/user-guide/features/browser)           | Local Chromium; fresh profile by default; persistent user-data directory can keep cookies/logins  | Persist the intended profile deliberately; investigate concurrent-session behavior |
| [Bot Screen](https://hermes-agent.nousresearch.com/docs/user-guide/features/bot-screen)            | Linux virtual Xfce desktop with viewing and human takeover in Hermes Desktop                      | Useful private work surface; does not itself establish physical-TV control         |
| [Hermes computer use](https://hermes-agent.nousresearch.com/docs/user-guide/features/computer-use) | Integration with cua-driver for desktop actions                                                   | Browser tooling and desktop control are distinct routes                            |
| [Cua Driver](https://cua.ai/docs/cua-driver)                                                       | Reads UI state and performs actions on the machine where it runs                                  | A control component, not an independent OS or isolation system                     |
| [Cua platform support](https://cua.ai/docs/cua-driver/concepts/platform-support)                   | Linux behavior depends on display system and toolkit                                              | Validate the actual TV/virtual display and apps before selecting a shell           |
| [Hermes vault](https://hermes-agent.nousresearch.com/docs/user-guide/features/credential-vault)    | Encrypted credentials with origin-bound fills designed to avoid exposing secrets in model context | Credentials still need durable key recovery and OS access boundaries               |

Bot screens may share an OS account and its files/network. The vault does not
protect against code with the same effective privileges; default file-key
storage keeps the key beside the vault. These are reasons to design identities
and backups explicitly, not reasons to discard the desired experience.

## Persistent identity and replaceable runtime

Candidate state to preserve: conversations, preferences, skills, agent-created
files, browser sessions, saved credentials and keys, schedules, integration
configuration, and project context. Ownership and migration behavior vary;
see [portability](data-and-portability.md#what-needs-to-survive).

The agent software can be replaced while its old environment remains available
for reference or migration. Do not promise direct transfer of browser sessions,
internal memory databases or running tasks between unrelated products.

## Authority to design

Ash prefers broad capability, including server/app control. Discuss these
separately: application accounts, user desktop actions, project tools, service
management, and OS administration. Full root access also exposes state and
credentials within its reach. A VM's protection is reduced when the agent also
holds host administrator credentials.

Possible designs include broad administration through an explicit admin channel,
scoped service tools for everyday tasks, or a broadly privileged dedicated
machine. None is selected. A human stop/recovery path remains useful in each.

## Candidate evaluation tasks

When trials are authorized, use noncritical data and compare the same tasks:
open an app; sign into an agent-owned test account; retain login after restart;
download and recover a file; take over and hand back control; perform an allowed
service action; change model/provider; inspect/export a skill; recover state in
a replacement environment. TV handoff is a separate test from Bot Screen.

These are future evaluation ideas, not commands to run now.
