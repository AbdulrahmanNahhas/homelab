// Public evidence and trial recommendations. This file is not a live account view.
window.HOMELAB_REVIEW = {
  checked: "2026-12-08",
  topics: [
    {
      id: "coding",
      title: "Coding",
      summary: "Shortlist: Pi and OpenCode 2. Prefer local sessions, portable skills, and replaceable model providers.",
      findings: [
        {
          title: "OpenCode 2",
          label: "Shortlist",
          text: "The strongest UI fit: Rune on desktop and Mobile on Android. Compare private Dell-hosted access without relying on Go or a public relay.",
          sources: [
            { label: "Release", url: "https://opencode.ai/changelog/v2.4.6" },
            { label: "Web & SSH", url: "https://opencode.ai/docs/cli/web" },
            { label: "Android client", url: "https://opencode.ai/mobile" },
          ],
        },
        {
          title: "Does OpenCode burn more tokens?",
          label: "Measure",
          text: "Not established. Rune and Mobile can steer the same backend session; the UI alone does not determine usage. Model price, reasoning effort, tool output, cache misses, compaction, and extra agent runs can all change the cost. Compare fresh OpenCode and Pi sessions on the same repo, model, effort, and task. Record input, cache reads and writes, output, total allowance used, and whether the tests pass.",
          sources: [
            { label: "OpenCode compaction", url: "https://opencode.ai/docs/compaction" },
            { label: "Go request accounting", url: "https://opencode.ai/docs/console/api/inference/#cost" },
            { label: "Pi session statistics", url: "https://docs.pi.dev/latest/sessions" },
          ],
        },
        {
          title: "OpenCode Rune",
          label: "Watch",
          text: "Native OpenCode desktop client. Linux dev builds exist; wait for reliable CLI version matching before depending on it.",
          sources: [
            { label: "Rune setup and version matching", url: "https://github.com/anomalyco/opencode-rune/blob/dev/docs/trying-opencode-rune.md" },
            { label: "Rune releases", url: "https://github.com/anomalyco/opencode-rune/releases" },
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
          title: "Pi",
          label: "Shortlist",
          text: "Terminal-first with local session trees, JSONL and HTML export, skills, and interchangeable providers. Prefer a few reviewed extensions over rebuilding the OpenCode UI. Not automatically cheaper or sandboxed.",
          sources: [
            { label: "Pi", url: "https://pi.dev/" },
            { label: "Pi subscriptions", url: "https://docs.pi.dev/latest/subscriptions" },
          ],
        },
        {
          title: "Codex and other vendor-dependent stacks",
          label: "Not now",
          text: "Don't make Codex, Cursor, or Claude Code the default. The core workflow should survive a vendor or subscription change. Existing subscriptions are optional, not part of the foundation.",
        },
      ],
    },
    {
      id: "eve",
      title: "EVE",
      summary: "Hermes on the Dell for personal assistance, not everyday coding.",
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
      id: "memory",
      title: "Memory & study",
      summary: "Keep Hermes memory. Evaluate Hindsight Knowledge Banks separately for course materials.",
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
