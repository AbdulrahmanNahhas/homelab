// Public evidence and trial recommendations. This file is not a live account view.
window.HOMELAB_REVIEW = {
  checked: "2026-12-08",
  topics: [
    {
      id: "coding",
      title: "Coding",
      verdict: "Recommend Pi first",
      summary: "Use Pi as the default for laptop and SSH work. Keep OpenCode 2 with Rune and Mobile as the challenger if Android access proves important.",
      comparison: [
        ["Pi", "Local session files, JSONL export, and replaceable providers.", "Terminal-first; no first-party Android handoff in this plan."],
        ["OpenCode 2", "One backend for desktop and Android. Rune is the preferred desktop candidate.", "Verify private reconnect and Rune/CLI compatibility. Higher token use is unproven."],
        ["Delta", "Review and collaboration.", "Synced threads need vendor storage even when execution is on the Dell."],
        ["Codex / Claude Code / Cursor", "Optional if a specific task calls for them.", "No vendor-dependent default or additional subscription."],
      ],
      findings: [
        {
          title: "What would change the recommendation?",
          text: "Choose OpenCode if the same Dell session resumes privately on Android while the laptop sleeps, and the coding result and cost are comparable. If Android only needs status or doesn't matter in practice, stick to Pi over SSH. Keep Git and skills outside either harness.",
          sources: [
            { label: "Web & SSH", url: "https://opencode.ai/docs/cli/web" },
            { label: "Android client", url: "https://opencode.ai/mobile" },
            { label: "Rune and CLI versions", url: "https://github.com/anomalyco/opencode-rune/blob/dev/docs/trying-opencode-rune.md" },
            { label: "Pi sessions and export", url: "https://docs.pi.dev/latest/sessions" },
          ],
        },
        {
          title: "Compare cost per passing result",
          text: "Use fresh sessions with the same starting commit, prompt, provider, model, and reasoning setting. Compare tests and diff quality first, then time, token and cache usage, and spend. Include a repeat run so one cache miss or retry doesn't decide the result.",
          sources: [
            { label: "OpenCode compaction", url: "https://opencode.ai/docs/compaction" },
            { label: "Go request accounting", url: "https://opencode.ai/docs/console/api/inference/#cost" },
            { label: "Pi session statistics", url: "https://docs.pi.dev/latest/sessions" },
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
