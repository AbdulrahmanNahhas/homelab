// Public evidence and trial recommendations. This file is not a live account view.
window.HOMELAB_REVIEW = {
  checked: "2026-12-08",
  topics: [
    {
      id: "coding",
      title: "Coding",
      verdict: "Coding shortlist",
      summary: "No harness selected. Prefer native Linux apps and user-controlled sessions.",
      columns: ["Option", "Status", "Fit or constraint"],
      comparison: [
        { title: "Harness options", rows: [
          ["OpenCode 2", "Candidate", "TypeScript · Self-hostable server, provider choice, first-party clients."],
          ["Pi", "Candidate", "TypeScript · Small, extensible core. Local sessions and replaceable providers."],
          ["Oh My Pi (OMP)", "Candidate", "TypeScript / Rust · Pi fork with built-in language-server and debugger tools."],
          ["Delta", "Candidate", "Rust · Integrated agent and collaborative worktrees. Remote dispatch uses Delta’s servers."],
          ["Pax", "Candidate", "Python · Beta coding TUI built on Pydantic AI Harness; pluggable tools and sandboxes."],
          ["Codex · Claude Code", "Reference", "Coding quality, context handling, and agent architecture."],
        ] },
        { title: "Desktop and mobile apps", rows: [
          ["OpenCode Rune + Mobile", "Candidate", "Native Rune desktop (dev channel) and official Android app. OpenCode only."],
          ["Herdr Desktop + Mobile", "Candidate", "GPUI on Linux. Android attaches to herdr-core over SSH; no public mobile source found."],
          ["Rex", "Candidate · blocked", "Native terminal and multiplexer. Linux server available; Linux desktop and first-party Android pending."],
          ["T3 Code Desktop + Mobile", "Candidate", "Electron desktop and React Native Android. Headless Dell backend with private pairing."],
          ["Zed", "Candidate", "GPUI editor with SSH and ACP. No mobile client."],
          ["Delta", "Candidate", "Native collaborative app with integrated agent. Synced threads use managed storage."],
          ["Pi GPUI", "Reference", "Native Pi chat on Linux; Linux beta, no verified phone handoff."],
          ["Heeler · Moshi", "Reference", "Third-party mobile terminal clients."],
        ] },
        { title: "Extensions and standards · later", rows: [
          ["Oh My OpenAgent · Pi Extensions · Superpowers", "Reference", "Workflows, extensions, and reusable engineering skills."],
          ["Agent Skills · AGENTS.md", "Reference", "Portable skills and repository instructions."],
          ["ACP · MCP", "Reference", "Agent-to-client connections and external tools, respectively."],
        ] },
      ],
      sources: [
        { label: "OpenCode", url: "https://opencode.ai/docs/providers/" },
        { label: "Rune", url: "https://github.com/anomalyco/opencode-rune/blob/dev/docs/releasing.md" },
        { label: "OpenCode Mobile", url: "https://opencode.ai/mobile" },
        { label: "Pi", url: "https://docs.pi.dev/latest/sessions" },
        { label: "OMP", url: "https://github.com/can1357/oh-my-pi" },
        { label: "Pax", url: "https://pydantic.dev/docs/ai/pax/" },
        { label: "Herdr Desktop", url: "https://github.com/herdrdev/herdr-app" },
        { label: "Herdr Android", url: "https://play.google.com/store/apps/details?id=dev.herdr.app" },
        { label: "Rex platforms", url: "https://www.superlogical.com/rex/download" },
        { label: "T3 Code remote access", url: "https://github.com/pingdotgg/t3code/blob/main/docs/user/background-service.md" },
        { label: "Zed ACP", url: "https://zed.dev/docs/ai/external-agents" },
        { label: "Delta storage", url: "https://delta.dev/docs/privacy-and-security/data-storage" },
        { label: "Oh My OpenAgent", url: "https://omo.dev/" },
        { label: "Pi Extensions", url: "https://pi.dev/packages/pi-extensions" },
        { label: "Superpowers", url: "https://github.com/obra/superpowers" },
        { label: "Agent Skills", url: "https://agentskills.io/" },
        { label: "AGENTS.md", url: "https://agents.md/" },
        { label: "ACP", url: "https://agentclientprotocol.com/" },
        { label: "MCP", url: "https://modelcontextprotocol.io/" },
      ],
    },
    {
      id: "eve",
      title: "EVE",
      verdict: "Use Hermes",
      summary: "Run one personal assistant on the Dell. Extend Hermes with small skills rather than maintaining a second agent stack.",
      comparison: [{ rows: [
        ["Hermes", "Existing memory, skill system, local models, and desktop client.", "Verify packaging, desktop control, and audio on NixOS."],
        ["OpenClaw", "Fallback if Hermes misses a required workflow.", "A second runtime now would split effort and memory."],
        ["Custom assistant", "Control over every component.", "Build only an integration that Hermes cannot supply."],
      ] }],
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
      comparison: [{ rows: [
        ["Direct NixOS", "One OS to manage and a direct path to desktop input, audio, and the monitor.", "A separate account is not a boundary against host administrator access."],
        ["NixOS guest for EVE", "Prefer if EVE needs administrator access to its own OS but not the host.", "More RAM and another OS to maintain. Verify that EVE can control the intended desktop and audio."],
      ] }],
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
      comparison: [{ rows: [
        ["Local files + plain search", "Baseline for text PDFs and known terms; nothing proprietary to restore.", "Weak on diagrams, scanned pages, and spoken lectures without preprocessing."],
        ["Hindsight Knowledge Banks", "Try for page and timestamp retrieval across media.", "More compute and storage; adopt only if it finds materially more correct sources."],
        ["Hindsight memory provider", "Adds conversation recall, not better document ingestion.", "Defer until Hermes misses an important recall case."],
      ] }],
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
