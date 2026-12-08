// Public evidence and trial recommendations. This file is not a live account view.
window.HOMELAB_REVIEW = {
  checked: "2026-12-08",
  topics: [
    {
      id: "coding",
      title: "Coding",
      verdict: "Choose Pi. Trial Herdr for the apps.",
      summary: "Use one coding harness on the laptop and Dell. Start laptop-only work locally; start work that should outlive the laptop on the Dell. Herdr is the first native desktop and Android pairing to evaluate, not a second harness.",
      comparison: [
        ["Pi + Herdr Desktop / Mobile", "GPUI on Linux, phone access to the live Dell terminal over SSH, no required Herdr account or relay.", "Terminal-first, not rich chat. Verify the pinned NixOS packages and same-session Android handoff."],
        ["Pi + plain SSH", "Fallback: use a Dell tmux session from the laptop and ConnectBot on Android. Pi keeps its own session files either way.", "No agent inbox or rich mobile chat. Saved history can be resumed after a reboot; an in-flight process cannot."],
        ["Pi + Ghostex", "Native GPUI workspace and mobile chat without changing the harness. SSH is an alternative to Easy Connect.", "Broader and more maintainer-dependent. Verify Pi chat, headless Dell access, and which remote features work without Easy Connect."],
        ["OpenCode 2 + Rune / Mobile", "Best integrated chat and review alternative. Rune is native Rust; Android is first-party. OpenCode can run on the Dell without Go.", "Rune is dev-only, with CLI version matching. Official off-LAN pairing uses OpenTunnel; verify a private alternative."],
      ],
      findings: [
        {
          title: "The Dell owns the running session",
          label: "First trial",
          text: "Run Pi under herdr-core on the Dell. Use Herdr Desktop on the laptop and Herdr Mobile on Android, connecting privately over SSH. Mobile cannot attach to the separate Herdr TUI runtime. Disable desktop usage reports. Keep repos and skills in Git, Pi sessions in private backups, and coding credentials separate from EVE. Pi can use Go now or a local model later; local session storage does not make hosted inference private.",
          sources: [
            { label: "Herdr Mobile", url: "https://herdr.dev/mobile/" },
            { label: "Herdr privacy", url: "https://herdr.dev/privacy/" },
            { label: "Nixpkgs: herdr-desktop and herdr-core", url: "https://github.com/NixOS/nixpkgs/pull/595558" },
            { label: "Pi sessions", url: "https://docs.pi.dev/latest/sessions" },
            { label: "Pi security", url: "https://docs.pi.dev/latest/security" },
            { label: "Local models", url: "https://docs.pi.dev/latest/llama-cpp" },
            { label: "ConnectBot", url: "https://github.com/connectbot/connectbot" },
          ],
        },
        {
          title: "Native chat without switching harnesses",
          label: "Watch",
          text: "Use Zed as the editor if wanted; it can also run Pi through ACP, but do not assume its agent panel attaches to a live Herdr terminal. Orbit Pi and Pi GPUI offer native local chat over Pi RPC and reuse saved Pi sessions. They are young projects, and a local RPC client is not a Dell-to-phone handoff. Try Ghostex before adding a separate Pi mobile bridge if rich chat on Android is essential.",
          sources: [
            { label: "Zed external agents", url: "https://zed.dev/docs/ai/external-agents" },
            { label: "Orbit Pi release", url: "https://github.com/imrj05/orbit/releases/tag/v0.2.24" },
            { label: "Pi GPUI Linux beta", url: "https://pi-gpui.dev/linux/" },
            { label: "Ghostex on Android", url: "https://ghostex.dev/docs/anywhere/phone" },
            { label: "Ghostex SSH and headless hosts", url: "https://ghostex.dev/docs/anywhere/other-computers" },
          ],
        },
        {
          title: "What would make OpenCode win?",
          text: "Use a small bug with a failing test. First check private laptop → Dell → Android handoff while work runs, including with the laptop asleep. If native chat and diff review are materially better in Rune and Mobile, compare Pi and OpenCode in fresh worktrees using the same commit, prompt, Go model, and reasoning effort. Repeat; compare passing tests and diff quality first, then time, cache hits, and Go allowance used. Higher token consumption has not been demonstrated.",
          sources: [
            { label: "OpenCode Mobile pairing", url: "https://opencode.ai/mobile" },
            { label: "Rune release channels", url: "https://github.com/anomalyco/opencode-rune/blob/dev/docs/releasing.md" },
            { label: "Rune and CLI versions", url: "https://github.com/anomalyco/opencode-rune/blob/dev/docs/trying-opencode-rune.md" },
            { label: "Go in Pi", url: "https://docs.pi.dev/latest/subscriptions#opencode-go" },
            { label: "Go request accounting", url: "https://opencode.ai/docs/console/api/inference/#cost" },
          ],
        },
        {
          title: "Other harnesses",
          text: "Oh My Pi is the most interesting terminal alternative if built-in language-server and debugger tools become important; it is a separate Pi fork, not a frontend. Goose has a portable CLI and local-model options, but its desktop is Electron. OpenHands Agent Canvas is self-hostable but browser-based; its legacy CLI is no longer actively maintained. Codex, Claude Code, and Cursor are not the baseline because they make a vendor part of the default workflow.",
          sources: [
            { label: "Oh My Pi releases", url: "https://github.com/can1357/oh-my-pi/releases" },
            { label: "Goose desktop", url: "https://github.com/aaif-goose/goose/tree/main/ui/desktop" },
            { label: "Agent Canvas", url: "https://github.com/OpenHands/OpenHands" },
            { label: "OpenHands CLI status", url: "https://github.com/OpenHands/OpenHands-CLI" },
          ],
        },
        {
          title: "Delta by Zed",
          label: "Optional",
          text: "A Dell runner moves execution, not thread storage. Delta documents cloud storage for synced threads and attached work, and remote dispatch needs it. The public roadmap does not promise a fully local or self-hosted backend. Revisit when there is a shipped option; keep decisions and work in Git.",
          sources: [
            { label: "Delta providers", url: "https://delta.dev/docs/agents/models-and-providers" },
            { label: "Personal Runners", url: "https://delta.dev/docs/agents/cloud-runners" },
            { label: "What Delta stores", url: "https://delta.dev/docs/privacy-and-security/data-storage" },
            { label: "Public roadmap", url: "https://delta.dev/roadmap" },
          ],
        },
        {
          title: "Popular directory: coding workspaces",
          label: "29 screened",
          text: "Herdr advances. Orca and T3 Code have useful remote worktrees and phone apps, but their desktops are Electron. Paseo is the mobile-only fallback if direct private access and rich Pi chat matter: Android can connect to its self-hosted daemon without the Electron desktop, and its GPUI port is experimental. AionUi and Antumi add coworking and automation rather than improving this one-person workflow. OpenHands is covered under Other harnesses.",
          sources: [
            { label: "Popular directory", url: "https://agent-orchestrators.com/categories/popular/" },
            { label: "Orca Electron build", url: "https://github.com/stablyai/orca/blob/main/electron.vite.config.ts" },
            { label: "T3 Code client architecture", url: "https://github.com/pingdotgg/t3code/blob/main/AGENTS.md" },
            { label: "Paseo clients and daemon", url: "https://github.com/getpaseo/paseo/blob/main/docs/architecture.md" },
            { label: "Paseo experimental GPUI app", url: "https://github.com/getpaseo/paseo/blob/main/packages/app/gpui/README.md" },
          ],
        },
        {
          title: "Popular directory: add-ons and team platforms",
          label: "Defer",
          text: "Plannotator is a browser-based review add-on, OpenDesign is for prototyping, Yoji is a personal organizer, and Prismor is a tool-policy layer. Paperclip, Multica, qm, and buzz are built around teams or shared queues; Ruflo and CrewAI coordinate multiple agents; oh-my-codex requires Codex. None is needed for one developer handing off one session.",
          sources: [
            { label: "Plannotator", url: "https://github.com/backnotprop/plannotator" },
            { label: "Paperclip", url: "https://github.com/paperclipai/paperclip" },
          ],
        },
        {
          title: "Popular directory: assistants",
          label: "Not coding",
          text: "Hermes stays with EVE. OpenClaw, OpenWorker, OpenMausBot, Rakazo, Octop, Nanobot, OpenHuman, QwenPaw, ZeroClaw, and NanoClaw are assistants, coworkers, or assistant runtimes. They are not candidates for this coding setup.",
        },
      ],
    },
    {
      id: "eve",
      title: "EVE",
      verdict: "Use Hermes",
      summary: "Run one personal assistant on the Dell. Extend Hermes with small skills rather than maintaining a second agent stack.",
      comparison: [
        ["Hermes", "Existing memory, skill system, local models, and desktop client.", "Verify packaging, desktop control, and audio on NixOS."],
        ["OpenClaw", "Fallback if Hermes misses a required workflow.", "A second runtime now would split effort and memory."],
        ["Custom assistant", "Control over every component.", "Build only an integration that Hermes cannot supply."],
      ],
      findings: [
        {
          title: "One backend, multiple clients",
          label: "Chosen",
          text: "Keep Hermes state on the Dell. Desktop supports remote gateway or SSH connections. Official Mobile access is still listed as a beta waitlist.",
          sources: [
            { label: "Hermes Desktop", url: "https://hermes-agent.nousresearch.com/docs/user-guide/desktop" },
            { label: "Remote Desktop connections", url: "https://hermes-agent.nousresearch.com/docs/user-guide/multi-connection-desktop" },
            { label: "Nous Mobile availability", url: "https://hermes-agent.nousresearch.com/mobile" },
          ],
        },
        {
          title: "What we build on top",
          label: "First trial",
          text: "Plan one workflow: open an app, verify it is running, and remember a preference after restart. Use direct Linux desktop actions first; add voice after text works.",
          sources: [
            { label: "Computer use and target session", url: "https://hermes-agent.nousresearch.com/docs/user-guide/features/computer-use" },
            { label: "Voice modes", url: "https://hermes-agent.nousresearch.com/docs/user-guide/features/voice-mode" },
          ],
        },
        {
          title: "Improve the assistant before training a model",
          label: "Local first",
          text: "Hermes can run a local tool-capable model and load short SKILL.md procedures as needed. Version the skills, review proposed edits, and compare the same tasks with and without each skill. This improves the agent, not the model weights. Training is a separate project; Hermes can export trajectories for evaluation or a curated training dataset.",
          sources: [
            { label: "Hermes skills", url: "https://hermes-agent.nousresearch.com/docs/user-guide/features/skills" },
            { label: "Local models", url: "https://hermes-agent.nousresearch.com/docs/user-guide/local-models" },
            { label: "Trajectory format", url: "https://hermes-agent.nousresearch.com/docs/developer-guide/trajectory-format" },
          ],
        },
        {
          title: "Control cost and resource use",
          text: "The model and extra calls drive API cost, not a Hermes license. Compare a small local model on the laptop GPU and a lighter always-on Dell candidate. Measure tool-call success, latency, and RAM before combining local inference with document indexing. Check auxiliary calls, explicit cloud use, and tool egress separately.",
          sources: [
            { label: "Main and auxiliary model slots", url: "https://hermes-agent.nousresearch.com/docs/user-guide/configuring-models" },
            { label: "Hermes Nix support", url: "https://hermes-agent.nousresearch.com/docs/getting-started/nix-setup" },
          ],
        },
      ],
    },
    {
      id: "dell",
      title: "Dell",
      verdict: "Recommend direct NixOS",
      summary: "Replace Fedora with direct NixOS if EVE only needs control of its own desktop. Keep assistant, coding, and household services under separate accounts or service boundaries.",
      comparison: [
        ["Direct NixOS", "One OS to manage and a direct path to desktop input, audio, and the monitor.", "A separate account is not a boundary against host administrator access."],
        ["NixOS guest for EVE", "Prefer if EVE needs administrator access to its own OS but not the host.", "More RAM and another OS to maintain. Verify that EVE can control the intended desktop and audio."],
      ],
      findings: [
        {
          title: "Decide the boundary before planning the reinstall",
          text: "The decision is desktop control versus OS administration, not which screen EVE uses. Neither layout is ready until a backup restore is verified and the exact Hermes build is checked on NixOS.",
          sources: [{ label: "Hermes Nix support", url: "https://hermes-agent.nousresearch.com/docs/getting-started/nix-setup" }],
        },
      ],
    },
    {
      id: "memory",
      title: "Memory & study",
      verdict: "Keep memory; compare search",
      summary: "Keep Hermes memory. Evaluate Hindsight Knowledge Banks separately for course materials.",
      comparison: [
        ["Local files + plain search", "Baseline for text PDFs and known terms; nothing proprietary to restore.", "Weak on diagrams, scanned pages, and spoken lectures without preprocessing."],
        ["Hindsight Knowledge Banks", "Try for page and timestamp retrieval across media.", "More compute and storage; adopt only if it finds materially more correct sources."],
        ["Hindsight memory provider", "Adds conversation recall, not better document ingestion.", "Defer until Hermes misses an important recall case."],
      ],
      findings: [
        {
          title: "Keep built-in Hermes memory",
          label: "Default",
          text: "MEMORY.md and USER.md hold compact facts and preferences. Hindsight's memory-provider plugin adds automatic recall and LLM-based extraction; it is not required for document search. Keep the plugin off for the first study trial. If deeper personal recall later proves useful, test a separate local profile with automatic retention and mirroring off first. Only disable built-in memory if the replacement wins and recovery works.",
          sources: [
            { label: "Hermes memory", url: "https://hermes-agent.nousresearch.com/docs/user-guide/features/memory" },
            { label: "Hindsight integration and retention", url: "https://hindsight.ai/oss/sdks/integrations/hermes" },
          ],
        },
        {
          title: "Knowledge Banks for university material",
          label: "Trial candidate",
          text: "Available in OSS since 1.3.0. Ingest PDFs, slides, notes, audio, and video; search returns pages or timestamps. PDFs use page images and the text layer with a multimodal embedder. A text-only embedder needs usable text; OCR scans separately if required. Search does not require a generative LLM; synthesizing an answer from the results does. Hindsight Pages are generated summaries, not the source documents.",
          sources: [
            { label: "Knowledge Banks", url: "https://hindsight.ai/oss/developer/knowledge-banks" },
            { label: "Knowledge Bank API", url: "https://hindsight.ai/oss/developer/api/knowledge-banks" },
            { label: "Release 1.3.0", url: "https://hindsight.ai/oss/blog/2026/11/24/version-1-3-0" },
            { label: "Developer quickstart", url: "https://hindsight.ai/oss/developer/api/quickstart" },
          ],
        },
        {
          title: "Keep the study library separate",
          text: "Keep originals in local folders and treat Hindsight as a rebuildable index. Ingest files separately; give the study profile authenticated search and document reads, not write/delete tools. A bank URL isn't an authorization boundary. Verify local embedding, reranking, and answer generation independently. Compare with plain search on one permitted course sample: text PDF, scan, and lecture clip. Check citation accuracy, ingestion time, and peak RAM.",
          sources: [
            { label: "MCP and authentication", url: "https://hindsight.ai/oss/developer/mcp-server" },
            { label: "Knowledge Bank MCP tools", url: "https://github.com/hindsightai/hindsight/pull/6801" },
            { label: "Configuration", url: "https://hindsight.ai/oss/developer/configuration" },
            { label: "Storage and backups", url: "https://hindsight.ai/oss/developer/admin-cli" },
            { label: "Open issue: local PDF ingest RAM", url: "https://github.com/hindsightai/hindsight/issues/7233" },
          ],
        },
      ],
    },
  ],
};
