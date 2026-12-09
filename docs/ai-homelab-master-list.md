# Tools, projects and ideas

Owns the project inventory and per-item decisions. Updated 2026-11-17. Rows
preserve the supplied master list and earlier discussion candidates; they are
not an installation plan or an independent upstream audit.

## Navigate

| Area                   | Section                                                                                                                                         |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Agents and comparisons | [Personal agents](#personal-agents-and-product-references)                                                                                      |
| Computer control       | [Browser and desktop](#browser-and-desktop-tools)                                                                                               |
| Everyday AI            | [Chat and knowledge interfaces](#chat-and-knowledge-interfaces)                                                                                 |
| Programming            | [Coding and development tools](#coding-and-development-tools)                                                                                   |
| Models                 | [Gateways and AI observability](#gateways-and-ai-observability), [providers](#providers-and-hosted-access), [local inference](#local-inference) |
| Memory and automation  | [Memory/retrieval](#memory-and-retrieval-components), [workflows/protocols](#automation-frameworks-and-protocols)                               |
| Research               | [Search/documents/OCR](#search-documents-and-ocr), [evaluation](#evaluation)                                                                    |
| Foundation             | [Platforms](#platforms), [runtimes](#runtimes-and-environment-management)                                                                       |
| Access and operation   | [Networking](#networking), [identity](#identity-and-credentials), [backup/monitoring](#backup-and-monitoring)                                   |
| Home and screen        | [Home services](#home-services), [TV/interface ideas](#tv-and-interface-ideas)                                                                  |
| Storage and machines   | [Storage tools](#storage-tools-and-filesystems), [hardware](#hardware)                                                                          |

## Recording a choice

Use the shared [status definitions](decisions.md#status-vocabulary): Undecided,
Leaning, Evaluate, Use, Defer, Reject, Idea only, or Retired. Adoption is scoped;
it does not mean deployment. Keep the reason, date, desired borrowed idea,
evidence or reconsideration condition in the final cell as appropriate.

Most roles/links are imported descriptions. Check identity, availability,
capabilities, license and support when an item becomes relevant. Missing links
are intentionally unresolved. Product names from pasted text are not verified
products, and their “primary/selected” labels did not establish decisions.
No catalog product was runtime-tested by this documentation review.

## Catalog

Each project has one decision row, with related provider offerings combined
where their roles still need investigation. Section placement is for finding
items; it does not commit us to an architecture or imply a license category.

### Personal agents and product references

| Item / source                                                           | Role to investigate          | Status    | Reason / next question                                                                                                                                                                                                                 |
| ----------------------------------------------------------------------- | ---------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Hermes Agent](https://github.com/NousResearch/hermes-agent)            | Persistent personal agent    | Use       | 2026-11-17: selected under user-delegated planning authority as the initial personal/household agent runtime; native memory/skills and Cua route first. Not deployed. See [rationale](design/companion.md#selected-starting-platform). |
| [Nod](https://github.com/n8n-io/nod)                                    | Personal-agent comparison    | Defer     | 2026-11-17: genuine personal-assistant competitor, deferred as household core because of current one-person scope and browser/web LAN limits. Revisit for a winning single-owner task or demonstrated household/private-service fit.   |
| [OpenClaw](https://github.com/openclaw/openclaw)                        | Personal-agent alternative   | Defer     | 2026-11-17: fallback, not a parallel initial stack. Comparable bot/memory/desktop capabilities documented; reconsider if Hermes fails required workflows, access boundaries, channels or operational fit.                              |
| [Open Interpreter](https://github.com/OpenInterpreter/open-interpreter) | Computer/task execution      | Undecided | Distinct need or overlap with Hermes?                                                                                                                                                                                                  |
| [Pi Agent / pi-mono](https://github.com/badlogic/pi-mono)               | Extensible agent tooling     | Undecided | Standalone workflow, framework, or inspiration?                                                                                                                                                                                        |
| [OpenHands](https://github.com/All-Hands-AI/OpenHands)                  | Software-development agent   | Undecided | Distinct role alongside interactive coding agents?                                                                                                                                                                                     |
| [Grok Bot](https://x.ai/bot)                                            | Hosted-agent comparison      | Undecided | Verify product and availability; adopt a service or borrow an interaction idea?                                                                                                                                                        |
| [Muse](https://ai.meta.com/muse/)                                       | Hosted-agent comparison      | Undecided | Verify exact product; identify the workflow worth comparing.                                                                                                                                                                           |
| ChatGPT dots                                                            | Agent/product comparison     | Undecided | Supplied name and account-eligibility claim need official confirmation.                                                                                                                                                                |
| ChatGPT Work                                                            | Agent/product comparison     | Undecided | Confirm exact offering and which experience we want to compare.                                                                                                                                                                        |
| Gemini Spark                                                            | Agent/product comparison     | Undecided | Confirm exact offering and source.                                                                                                                                                                                                     |
| [Poke](https://poke.com)                                                | Personal-agent comparison    | Undecided | Hosted use, integrations, or idea-only reference?                                                                                                                                                                                      |
| [Matrix OS](https://matrix-os.com)                                      | Agent-environment comparison | Undecided | Confirm project identity and hosting/control model.                                                                                                                                                                                    |
| Instinct                                                                | Personal-agent comparison    | Undecided | Identify the intended product before evaluating it.                                                                                                                                                                                    |

### Browser and desktop tools

| Item / source                                                 | Role to investigate   | Status    | Reason / next question                                                                                                                          |
| ------------------------------------------------------------- | --------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| [Cua / cua-driver](https://github.com/trycua/cua)             | Desktop control       | Use       | 2026-11-17: use through Hermes built-in computer-use integration for the prototype plan. Actual Linux/TV display compatibility remains to test. |
| [Playwright](https://github.com/microsoft/playwright)         | Browser automation    | Undecided | Direct tool, underlying dependency, or unnecessary extra layer?                                                                                 |
| [browser-use](https://github.com/browser-use/browser-use)     | Browser agent/tooling | Undecided | Identify library versus hosted-service need and Hermes overlap.                                                                                 |
| [agent-browser](https://github.com/vercel-labs/agent-browser) | Agent browser tooling | Undecided | Does it add a capability beyond Hermes's browser?                                                                                               |
| [Crawl4AI](https://github.com/unclecode/crawl4ai)             | Web extraction        | Undecided | Needed extraction scale and deployment cost?                                                                                                    |
| [Firecrawl](https://github.com/firecrawl/firecrawl)           | Web extraction        | Undecided | Compare hosted/self-hosted routes against actual sources.                                                                                       |

### Chat and knowledge interfaces

| Item / source                                                | Role to investigate         | Status    | Reason / next question                                                                  |
| ------------------------------------------------------------ | --------------------------- | --------- | --------------------------------------------------------------------------------------- |
| [Open WebUI](https://github.com/open-webui/open-webui)       | Family chat interface       | Undecided | Supplied primary recommendation; family UX and identity needs still open.               |
| [LibreChat](https://github.com/danny-avila/LibreChat)        | Chat interface alternative  | Undecided | Compare with Open WebUI if a separate family chat is wanted.                            |
| [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) | Chat and document workflows | Undecided | What distinct document workflow would justify it?                                       |
| [LobeChat / LobeHub](https://github.com/lobehub/lobe-chat)   | Chat/agent interface        | Undecided | Confirm current project naming and desired experience.                                  |
| [Big-AGI](https://github.com/enricoros/big-AGI)              | Chat interface              | Undecided | Compare only against defined interface needs.                                           |
| [Jan](https://github.com/menloresearch/jan)                  | Desktop AI interface        | Undecided | Supplied text says previously tried and unsuitable; confirm before recording rejection. |
| [Khoj](https://github.com/khoj-ai/khoj)                      | Personal knowledge search   | Undecided | Which sources and retrieval workflow?                                                   |
| [Onyx](https://github.com/onyx-dot-app/onyx)                 | Connected knowledge search  | Undecided | Is its integration/identity scope useful at home?                                       |
| [RAGFlow](https://github.com/infiniflow/ragflow)             | Document retrieval pipeline | Undecided | Need a dedicated document platform or a simpler workflow?                               |
| [Open Notebook](https://github.com/lfnovo/open-notebook)     | Notebook-style research     | Undecided | Compare source-based study workflow and export.                                         |
| [NotebookLM](https://notebooklm.google.com)                  | Hosted research reference   | Undecided | Hosted use or idea-only source-based study experience?                                  |

### Coding and development tools

| Item / source                                             | Role to investigate          | Status    | Reason / next question                                                                  |
| --------------------------------------------------------- | ---------------------------- | --------- | --------------------------------------------------------------------------------------- |
| [OpenCode](https://github.com/anomalyco/opencode)         | Coding agent                 | Undecided | Supplied primary recommendation; homelab role not selected.                             |
| [OpenAI Codex CLI](https://github.com/openai/codex)       | Coding agent                 | Undecided | Distinguish existing personal use from a homelab deployment decision.                   |
| [Aider](https://github.com/Aider-AI/aider)                | Coding agent                 | Undecided | Distinct workflow versus the preferred coding tools?                                    |
| [Cline](https://github.com/cline/cline)                   | Editor coding agent          | Undecided | Fit with actual editor and remote work?                                                 |
| [Roo Code](https://github.com/RooCodeInc/Roo-Code)        | Editor coding agent          | Undecided | Distinct value and current project status?                                              |
| [Continue](https://github.com/continuedev/continue)       | Coding assistance            | Undecided | Which client/workflow would use it?                                                     |
| [Goose](https://github.com/block/goose)                   | Extensible task/coding agent | Undecided | Alternative agent or interface inspiration?                                             |
| [SWE-agent](https://github.com/SWE-agent/SWE-agent)       | Software task automation     | Undecided | Need batch issue-solving experiments?                                                   |
| [Claude Code](https://www.anthropic.com/claude-code)      | Coding agent                 | Undecided | Compare on the same tasks and access constraints.                                       |
| [Cursor](https://cursor.com)                              | AI editor                    | Undecided | Would adopting another editor solve a real need?                                        |
| [Amp](https://ampcode.com)                                | Coding agent                 | Undecided | Distinct capability or overlap?                                                         |
| [Windsurf](https://windsurf.com)                          | AI editor                    | Undecided | Fit with existing editor preference?                                                    |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli) | Coding/task CLI              | Undecided | Evaluate independently of the supplied commercial grouping; verify license if relevant. |
| T3 Code                                                   | Coding environment reference | Undecided | Ash mentioned it as an example; confirm exact project and what experience is wanted.    |
| Forgejo                                                   | Git hosting                  | Undecided | Earlier candidate; hosting repositories is separate from hosting workspaces.            |
| Zellij                                                    | Persistent terminal sessions | Undecided | Earlier candidate; session continuity is not backup or task isolation.                  |
| Mosh                                                      | Remote interactive access    | Undecided | Earlier option; actual clients and networking may make SSH sufficient.                  |

### Gateways and AI observability

| Item / source                                                      | Role to investigate      | Status    | Reason / next question                                                       |
| ------------------------------------------------------------------ | ------------------------ | --------- | ---------------------------------------------------------------------------- |
| [LiteLLM](https://github.com/BerriAI/litellm)                      | Model API gateway        | Undecided | Need centralized keys/policies now, or direct provider access first?         |
| [OpenRouter](https://openrouter.ai)                                | Hosted model access      | Undecided | Provider coverage, privacy, cost, and routing requirements?                  |
| [RouteLLM](https://github.com/lm-sys/RouteLLM)                     | Model routing            | Undecided | Does routing improve measured quality/cost on our tasks?                     |
| [FrugalGPT](https://github.com/stanford-futuredata/FrugalGPT)      | Cost/routing research    | Undecided | Research idea or deployable component for this use case?                     |
| [Semantic Router](https://github.com/aurelio-labs/semantic-router) | Semantic routing         | Undecided | What routing decision needs it?                                              |
| [Not Diamond](https://notdiamond.ai)                               | Model routing service    | Undecided | Benefit and data flow compared with direct selection?                        |
| [Portkey AI Gateway](https://github.com/Portkey-AI/gateway)        | Model gateway            | Undecided | Alternative to LiteLLM; avoid selecting overlapping gateways without a need. |
| [Helicone](https://github.com/Helicone/helicone)                   | AI observability/gateway | Undecided | Which role is wanted, and what sensitive content would be retained?          |
| [Langfuse](https://github.com/langfuse/langfuse)                   | AI traces and evaluation | Undecided | Supplied recommendation; establish monitoring need and retention scope.      |
| [OpenLIT](https://github.com/openlit/openlit)                      | AI observability         | Undecided | Compare against a small set of required signals.                             |

### Providers and hosted access

| Item / source                                      | Role to investigate                   | Status    | Reason / next question                                                                     |
| -------------------------------------------------- | ------------------------------------- | --------- | ------------------------------------------------------------------------------------------ |
| OpenAI / ChatGPT Plus / Pro / API / Codex services | Provider, subscriptions, hosted tools | Undecided | Separate product roles, authentication routes, billing, and data policies before choosing. |
| Anthropic / Claude / Claude services               | Provider, subscriptions, hosted tools | Undecided | Separate chat subscription from supported agent/API access.                                |
| Google / Gemini / AI Studio                        | Provider and development services     | Undecided | Which service, access route, and data policy?                                              |
| xAI / Grok                                         | Provider and chat services            | Undecided | Distinguish model API/chat from the Grok Bot entry.                                        |
| Mistral                                            | Model/provider ecosystem              | Undecided | Which hosted endpoint or model, and for which task?                                        |
| DeepSeek                                           | Model/provider ecosystem              | Undecided | Hosted API or locally run model?                                                           |
| Qwen                                               | Model ecosystem                       | Undecided | Identify model and serving provider separately.                                            |
| Kimi                                               | Model/provider ecosystem              | Undecided | Identify model/service and access route.                                                   |
| [Poe](https://poe.com)                             | Hosted model interface                | Undecided | Separate interface use from API/integration needs.                                         |
| [Chutes](https://chutes.ai)                        | Hosted inference                      | Undecided | Models, availability, privacy, and billing to evaluate.                                    |

### Memory and retrieval components

| Item / source                                          | Role to investigate         | Status    | Reason / next question                                               |
| ------------------------------------------------------ | --------------------------- | --------- | -------------------------------------------------------------------- |
| [Mem0](https://github.com/mem0ai/mem0)                 | Agent memory                | Undecided | What measured gap in Hermes memory would it solve?                   |
| [Letta / MemGPT](https://github.com/letta-ai/letta)    | Stateful agents/memory      | Undecided | Replacement agent architecture or an integration?                    |
| [Graphiti](https://github.com/getzep/graphiti)         | Knowledge graph/memory      | Undecided | What relationship or temporal query needs it?                        |
| [Zep](https://www.getzep.com)                          | Memory service              | Undecided | Compare product versus Graphiti library and hosting needs.           |
| [LangGraph](https://github.com/langchain-ai/langgraph) | Stateful agent workflows    | Undecided | Framework, not a default extra memory service; what would we build?  |
| [MemOS](https://github.com/MemTensor/MemOS)            | Memory system               | Undecided | Integration, ownership, and export requirements?                     |
| [HippoRAG](https://github.com/OSU-NLP-Group/HippoRAG)  | Retrieval research          | Undecided | Research experiment or useful application component?                 |
| [LightRAG](https://github.com/HKUDS/LightRAG)          | Retrieval system            | Undecided | Compare on representative research material.                         |
| [Qdrant](https://github.com/qdrant/qdrant)             | Vector storage              | Undecided | Does an adopted application require a separate vector service?       |
| [pgvector](https://github.com/pgvector/pgvector)       | PostgreSQL vector extension | Undecided | Existing database fit and actual retrieval need?                     |
| [sqlite-vec](https://github.com/asg017/sqlite-vec)     | Embedded vector search      | Undecided | Could embedded storage meet the requirement?                         |
| A-MEM                                                  | Agent-memory research idea  | Undecided | Confirm paper/repository identity; name the idea before adopting it. |

### Automation frameworks and protocols

| Item / source                                                       | Role to investigate             | Status    | Reason / next question                                                                                                       |
| ------------------------------------------------------------------- | ------------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------- |
| [n8n](https://github.com/n8n-io/n8n)                                | Repeatable workflow automation  | Undecided | Which automation needs a workflow platform?                                                                                  |
| [Windmill](https://github.com/windmill-labs/windmill)               | Scripts/workflows               | Undecided | Compare with n8n on an actual repeatable task.                                                                               |
| [Temporal](https://github.com/temporalio/temporal)                  | Durable execution               | Undecided | Does the workflow justify this operating complexity?                                                                         |
| [Activepieces](https://github.com/activepieces/activepieces)        | Workflow automation             | Undecided | Needed connectors and self-hosting constraints?                                                                              |
| [PydanticAI](https://github.com/pydantic/pydantic-ai)               | Agent framework                 | Undecided | What custom agent software would we write?                                                                                   |
| [Mastra](https://github.com/mastra-ai/mastra)                       | Agent framework                 | Undecided | Fit for a specific custom application?                                                                                       |
| [CrewAI](https://github.com/crewAIInc/crewAI)                       | Multi-agent framework           | Undecided | Is multiple-agent coordination actually needed?                                                                              |
| [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) | Agent framework                 | Undecided | Specific custom development need and provider constraints?                                                                   |
| [MCP](https://modelcontextprotocol.io)                              | Tool integration protocol       | Undecided | Which tools need it, and who enforces their permissions?                                                                     |
| [A2A](https://a2a-protocol.org)                                     | Agent interoperability protocol | Undecided | Cross-product/machine bot requests are now an interest; Hermes documents a plugin. Same-product messaging may suffice first. |

### Search, documents and OCR

| Item / source                                                   | Role to investigate           | Status    | Reason / next question                                               |
| --------------------------------------------------------------- | ----------------------------- | --------- | -------------------------------------------------------------------- |
| [SearXNG](https://github.com/searxng/searxng)                   | Self-hosted metasearch        | Undecided | Required sources and ongoing maintenance?                            |
| [Tavily](https://tavily.com)                                    | Search/extraction service     | Undecided | Compare task quality, external data flow, and cost.                  |
| [Exa](https://exa.ai)                                           | Search service                | Undecided | Which search tasks benefit?                                          |
| [Brave Search API](https://brave.com/search/api/)               | Search API                    | Undecided | Coverage, Arabic quality, and cost on actual queries?                |
| [Docling](https://github.com/docling-project/docling)           | Document structure extraction | Undecided | Test representative layouts and Arabic sources if needed.            |
| [Marker](https://github.com/datalab-to/marker)                  | PDF conversion                | Undecided | Output quality, compute, and licensing to check.                     |
| [OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF)                | Searchable scanned PDFs       | Undecided | Needed workflow and Arabic quality?                                  |
| [Tesseract OCR](https://github.com/tesseract-ocr/tesseract)     | OCR engine                    | Undecided | Standalone need or dependency of another tool?                       |
| [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR)          | OCR tooling                   | Undecided | Compare on the same scanned documents.                               |
| [Paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) | Document archive              | Undecided | Family archive, research archive, or both with separate permissions? |

### Evaluation

| Item / source                                                                | Role to investigate   | Status    | Reason / next question                                         |
| ---------------------------------------------------------------------------- | --------------------- | --------- | -------------------------------------------------------------- |
| [promptfoo](https://github.com/promptfoo/promptfoo)                          | Model/tool evaluation | Undecided | Choose after defining a small real task set.                   |
| [DeepEval](https://github.com/confident-ai/deepeval)                         | Evaluation framework  | Undecided | Needed checks versus promptfoo or simpler scripts?             |
| [Ragas](https://github.com/explodinggradients/ragas)                         | Retrieval evaluation  | Undecided | Is a RAG workflow selected and ready to measure?               |
| [Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)                 | Evaluation framework  | Undecided | Needed agent-evaluation features and current project identity? |
| [OpenAI Evals](https://github.com/openai/evals)                              | Evaluation tooling    | Undecided | Match to our evaluation scope and current support.             |
| [lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) | Model benchmarking    | Undecided | Local model benchmarking or a simpler application test?        |

### Local inference

| Item / source                                      | Role to investigate      | Status    | Reason / next question                                      |
| -------------------------------------------------- | ------------------------ | --------- | ----------------------------------------------------------- |
| [Ollama](https://github.com/ollama/ollama)         | Local model serving      | Undecided | Hardware, model size, quality, and concurrency remain open. |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | Local inference          | Undecided | Which hardware and model workload?                          |
| [vLLM](https://github.com/vllm-project/vllm)       | Model serving            | Undecided | Does throughput demand justify this serving stack?          |
| [SGLang](https://github.com/sgl-project/sglang)    | Model serving            | Undecided | Compare only against a defined inference workload.          |
| [LocalAI](https://github.com/mudler/LocalAI)       | Local inference services | Undecided | Required modalities and compatibility?                      |

### Platforms

| Item / source                                      | Role to investigate                        | Status    | Reason / next question                                                                                                                                                       |
| -------------------------------------------------- | ------------------------------------------ | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [NixOS](https://nixos.org)                         | Host or guest OS                           | Undecided | On the foundation shortlist; not selected by the pasted recommendation.                                                                                                      |
| [Debian Stable](https://www.debian.org)            | Host or guest OS                           | Undecided | Compare direct host versus agent/service VM roles.                                                                                                                           |
| [Ubuntu Server](https://ubuntu.com/server)         | Host or guest OS                           | Undecided | Compare with Debian for the agent desktop and dependencies.                                                                                                                  |
| [Proxmox VE](https://www.proxmox.com)              | Virtualization host                        | Undecided | Compare with a direct Linux host now that physical TV use is known; hardware/display path unverified.                                                                        |
| [Fedora bootc](https://github.com/bootc-dev/bootc) | Image-based OS approach                    | Undecided | Existing shortlist; custom OS image workflow versus simpler guests.                                                                                                          |
| [Fedora CoreOS](https://fedoraproject.org/coreos/) | Container host OS                          | Undecided | Existing shortlist; container-service role versus agent desktop role.                                                                                                        |
| [Omarchy](https://github.com/omacom/omarchy)       | Desktop environment/distribution reference | Undecided | Supplied version and desktop-only judgment not adopted; intended role needs discussion.                                                                                      |
| Fedora Atomic (current installation)               | Existing Dell OS baseline                  | Use       | 2026-11-17: retain current Dell OS as prototype baseline; exact variant/dependencies unverified. This is not final host OS selection or authorization to change the machine. |
| Talos Linux                                        | Kubernetes-focused platform                | Undecided | Earlier comparison idea; no Kubernetes requirement is established.                                                                                                           |
| Incus                                              | VM/container management                    | Undecided | Earlier alternative for independent environments; compare only if relevant.                                                                                                  |

### Runtimes and environment management

| Item / source                                  | Role to investigate              | Status    | Reason / next question                                                 |
| ---------------------------------------------- | -------------------------------- | --------- | ---------------------------------------------------------------------- |
| [Docker](https://www.docker.com)               | Application containers           | Undecided | Upstream application support, permissions, and deployment ownership?   |
| [Podman](https://github.com/containers/podman) | Application containers           | Undecided | Compare on actual stacks, not blanket preference.                      |
| [systemd](https://systemd.io)                  | Service lifecycle                | Undecided | Underlying platform component; usage follows OS/runtime choices.       |
| Quadlet                                        | Container lifecycle with systemd | Undecided | Earlier candidate; deployment ownership and app support need checking. |
| Home Manager                                   | User-environment configuration   | Undecided | Earlier Nix-related idea; not a prerequisite for server services.      |
| microvm.nix                                    | Nix-managed virtual machines     | Undecided | Earlier isolation option; verify guest and hardware requirements.      |
| virt-manager                                   | VM administration interface      | Undecided | Earlier idea; not automatically the manager for microvm.nix guests.    |

### Networking

| Item / source                                      | Role to investigate          | Status    | Reason / next question                                                    |
| -------------------------------------------------- | ---------------------------- | --------- | ------------------------------------------------------------------------- |
| [WireGuard](https://www.wireguard.com)             | Private remote connectivity  | Undecided | Reachability and device-enrollment requirements?                          |
| [Tailscale](https://tailscale.com)                 | Private connectivity service | Undecided | Convenience versus acceptable coordination dependencies?                  |
| [Headscale](https://github.com/juanfont/headscale) | Self-hosted coordination     | Undecided | Feature fit and added operational responsibility?                         |
| [Caddy](https://github.com/caddyserver/caddy)      | HTTPS reverse proxy          | Undecided | Service naming and certificate trust first.                               |
| [Traefik](https://github.com/traefik/traefik)      | Reverse proxy                | Undecided | Does dynamic service discovery justify it over alternatives?              |
| Technitium                                         | DNS service                  | Undecided | Earlier candidate if router/existing DNS cannot meet a demonstrated need. |

### Identity and credentials

| Item / source                                             | Role to investigate               | Status    | Reason / next question                                                   |
| --------------------------------------------------------- | --------------------------------- | --------- | ------------------------------------------------------------------------ |
| [Authentik](https://github.com/goauthentik/authentik)     | Identity/SSO                      | Undecided | Which apps/clients support the intended login flow?                      |
| [Authelia](https://github.com/authelia/authelia)          | Authentication/access layer       | Undecided | Required role and native-client compatibility?                           |
| [sops-nix](https://github.com/Mic92/sops-nix)             | Nix runtime secret delivery       | Undecided | Depends on selecting a Nix-managed environment.                          |
| [agenix](https://github.com/ryantm/agenix)                | Nix runtime secret delivery       | Undecided | Alternative to compare if Nix is selected.                               |
| [Vaultwarden](https://github.com/dani-garcia/vaultwarden) | Password service                  | Undecided | Family sharing, agent accounts, or neither?                              |
| [Bitwarden](https://bitwarden.com)                        | Password management               | Undecided | Hosted/self-hosted and human/agent roles to distinguish.                 |
| [1Password](https://1password.com)                        | Password management               | Undecided | User workflow versus service/agent integration?                          |
| SOPS / age                                                | Secret encryption and key tooling | Undecided | Earlier options; delivery, custody and independent recovery remain open. |

### Backup and monitoring

| Item / source                                          | Role to investigate     | Status    | Reason / next question                                                  |
| ------------------------------------------------------ | ----------------------- | --------- | ----------------------------------------------------------------------- |
| [Restic](https://github.com/restic/restic)             | Backup                  | Undecided | Proposed tool; destinations, data scope, and recovery remain open.      |
| [BorgBackup](https://github.com/borgbackup/borg)       | Backup alternative      | Undecided | Compare against required destinations and restore workflow.             |
| [Prometheus](https://github.com/prometheus/prometheus) | Metrics                 | Undecided | Need a full metrics service or smaller health checks?                   |
| [Grafana](https://github.com/grafana/grafana)          | Monitoring dashboards   | Undecided | Which decisions would the dashboards support?                           |
| [Uptime Kuma](https://github.com/louislam/uptime-kuma) | Availability monitoring | Undecided | Functional checks, alert destination, and independent outage detection? |

### Home services

| Item / source                                            | Role to investigate                 | Status    | Reason / next question                                                                               |
| -------------------------------------------------------- | ----------------------------------- | --------- | ---------------------------------------------------------------------------------------------------- |
| [Nextcloud](https://github.com/nextcloud/server)         | Files and collaboration             | Undecided | Define drive/sync/sharing needs before selecting.                                                    |
| [Radicale](https://github.com/kozea/radicale)            | Calendar/contact server             | Undecided | Alternative calendar backend for personal-bot workflows; requires clients and an authorized adapter. |
| [Immich](https://github.com/immich-app/immich)           | Photos                              | Undecided | User named it as an example desired service; final adoption and deployment open.                     |
| [Home Assistant](https://github.com/home-assistant/core) | Smart home                          | Undecided | Which devices and automations exist?                                                                 |
| [Syncthing](https://github.com/syncthing/syncthing)      | Device file synchronization         | Undecided | Distinct device-to-device need versus drive application?                                             |
| Jellyfin                                                 | Media service / TV playback         | Undecided | User example of family service control; installation and final selection unconfirmed.                |
| Nahhasio                                                 | Custom media experience             | Undecided | Earlier candidate; confirm intended relationship with other media services.                          |
| BookOrbit                                                | Books/reading                       | Undecided | Earlier candidate; exact project and needed workflow unresolved.                                     |
| OpenCloud                                                | Files/drive                         | Undecided | Earlier alternative; compare actual sharing/sync/client needs.                                       |
| Seafile                                                  | Files/drive                         | Undecided | Earlier alternative; no simultaneous platform deployment implied.                                    |
| Karakeep                                                 | Saved web content                   | Undecided | Earlier capture/retrieval idea; export and external enrichment need review.                          |
| Stirling-PDF                                             | PDF utilities                       | Undecided | Earlier candidate for occasional processing; distinct from the research library.                     |
| KeePassXC / KDBX                                         | Password client and database format | Undecided | Earlier proposal did not establish actual household use.                                             |
| Frigate                                                  | Camera processing                   | Undecided | Earlier idea; no cameras or retention requirements established.                                      |
| Telegram                                                 | Messaging entry point               | Undecided | User example of possible family-group access; privacy and integration route unresolved.              |
| WhatsApp                                                 | Messaging entry point               | Undecided | User example; verify actual integration and complete data flow if pursued.                           |
| Signal                                                   | Messaging entry point               | Undecided | User example; encrypted transport alone does not settle bot/model privacy.                           |

### TV and interface ideas

| Item / source | Role to investigate           | Status    | Reason / next question                                                            |
| ------------- | ----------------------------- | --------- | --------------------------------------------------------------------------------- |
| Labwc         | Local display/compositor idea | Undecided | Earlier proposal; actual TV navigation and computer-use compatibility decide fit. |
| Quickshell    | Custom shell/UI idea          | Undecided | Earlier proposal; compare maintenance with an existing launcher or frontend.      |
| GPUI          | Native interface toolkit idea | Undecided | Earlier custom-client possibility; no native client requirement selected.         |

### Storage tools and filesystems

| Item / source | Role to investigate             | Status    | Reason / next question                                                     |
| ------------- | ------------------------------- | --------- | -------------------------------------------------------------------------- |
| Disko         | Declarative disk-layout tooling | Undecided | Earlier optional approach; not backup or authorization to partition.       |
| ext4          | Filesystem candidate            | Undecided | Compare once actual disks and recovery needs are known.                    |
| Btrfs         | Filesystem candidate            | Undecided | Profiles, topology, snapshots and recovery familiarity matter.             |
| ZFS           | Filesystem/storage candidate    | Undecided | Compare topology, expansion, host support and operating cost.              |
| bcachefs      | Filesystem research candidate   | Undecided | Support and suitability unreviewed; no important-data deployment selected. |

### Hardware

| Item / source       | Role to investigate | Status | Reason / next question                                                                                                                                                    |
| ------------------- | ------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Existing Dell Micro | Initial machine     | Use    | 2026-11-17: Ash will start with the owned Dell, currently Fedora Atomic/GNOME and connected to the TV; exact specs later. The imported 16 GB/1 TB example is unconfirmed. |

## Related documents

- [Vision](vision.md): what people want and the real starting hardware.
- [Decisions](decisions.md): cross-cutting choices and the next conversation.
- [Platform comparison](design/platform-and-layout.md): researched foundation options.
- [Agent computer](design/companion.md): Hermes/Cua behavior and durable work surfaces.
- [Portability](design/data-and-portability.md): keeping useful state when these products change.
- [Service evaluation](design/experience.md): workflows and eventual service records.

The proposed stacks, trial order and budgets in the supplied text were not
adopted. Names can be added, reclassified or corrected as research develops.
