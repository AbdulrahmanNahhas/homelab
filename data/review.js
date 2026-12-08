// Public evidence and trial recommendations. This file is not a live account view.
window.HOMELAB_REVIEW = {
  checked: "2026-12-08",
  topics: [
    {
      id: "coding",
      title: "Coding",
      summary: "Start the trial with OpenCode 2 for coding on your own machines. Keep Delta for review and collaboration. Compare Pi only if the workflow needs more control.",
      findings: [
        {
          title: "OpenCode 2",
          label: "Try first",
          text: "Upstream listed v2.4.6 at review time. It covers terminal, desktop, web and Android. A session runs on the machine that owns it, so a laptop session does not migrate to the Dell when the laptop sleeps. Try one Dell-hosted checkout, reconnect from the laptop, then check it from Android. Start with private access; do not make a public relay the default.",
          sources: [
            { label: "Release", url: "https://opencode.ai/changelog/v2.4.6" },
            { label: "Web & SSH", url: "https://opencode.ai/docs/cli/web" },
            { label: "Android client", url: "https://opencode.ai/mobile" },
          ],
        },
        {
          title: "OpenCode Rune",
          label: "Watch",
          text: "Rune is a newer native desktop client for OpenCode, not another coding agent or an editor for Zed. The project publishes Linux dev builds. Its docs describe sharing a daemon with a matching CLI and replacing it when versions differ. Use official OpenCode Desktop or TUI first; try Rune against a disposable checkout when the client and CLI versions line up.",
          sources: [
            { label: "Rune setup and version matching", url: "https://github.com/anomalyco/opencode-rune/blob/dev/docs/trying-opencode-rune.md" },
            { label: "Rune releases", url: "https://github.com/anomalyco/opencode-rune/releases" },
          ],
        },
        {
          title: "Delta by Zed",
          label: "Keep for review",
          text: "Use Delta for discussion, worktrees, parallel reviews and decisions you want attached to the diff. Delta documents Plus sign-in and OpenCode Go keys. A Personal Runner can run turns on the Dell, but remote dispatch uses a thread available through Delta's servers. Keep private family material out of these threads. A Go model in Delta does not turn it into the OpenCode harness.",
          sources: [
            { label: "Delta providers", url: "https://delta.dev/docs/agents/models-and-providers" },
            { label: "Personal Runners", url: "https://delta.dev/docs/agents/cloud-runners" },
            { label: "What Delta stores", url: "https://delta.dev/docs/privacy-and-security/data-storage" },
          ],
        },
        {
          title: "Pi and Codex",
          label: "Compare selectively",
          text: "Pi is the smaller extensible harness: persistent session trees, skills, extensions and RPC/SDK. It supports ChatGPT sign-in and OpenCode Go keys. Compare it if you need custom workflows or prefer an SSH-first terminal. Codex is the first-party Plus comparison, not another subscription to buy. Run the same small bug fix with the same model and starting commit before attributing differences to the harness.",
          sources: [
            { label: "Pi", url: "https://pi.dev/" },
            { label: "Pi subscriptions", url: "https://docs.pi.dev/latest/subscriptions" },
            { label: "Work and Codex", url: "https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex" },
          ],
        },
        {
          title: "No third plan or second daily stack yet",
          label: "Not now",
          text: "Defer paid alternatives such as Cursor or Claude Code for this trial, not because they are worse, but because they add cost or overlap before an unmet need is known. Compare outcome and test results, diff quality, interruptions, time and budget. Keep Git and repo-owned skills portable; don't expect conversations to transfer between harnesses.",
        },
      ],
    },
    {
      id: "eve",
      title: "EVE",
      summary: "Ash chose Hermes as EVE's starting runtime on the Dell. Extend it with reviewed skills and small integrations before building a separate app.",
      findings: [
        {
          title: "One backend, multiple clients",
          label: "Chosen",
          text: "Keep Hermes state on the Dell. Hermes Desktop is a client for the same agent and documents remote gateway or SSH connections. The official Nous Mobile page still showed a beta waitlist at review time. Access may differ; the marketplace adapter and similarly named Play Store app are not evidence of a general Nous release. Don't block the first EVE trial on Android.",
          sources: [
            { label: "Hermes Desktop", url: "https://hermes-agent.nousresearch.com/docs/user-guide/desktop" },
            { label: "Remote Desktop connections", url: "https://hermes-agent.nousresearch.com/docs/user-guide/multi-connection-desktop" },
            { label: "Nous Mobile availability", url: "https://hermes-agent.nousresearch.com/mobile" },
          ],
        },
        {
          title: "What we build on top",
          label: "First trial",
          text: "Try one workflow: EVE opens a named app in its own session, reads back whether it is running and remembers a preference after restart. Prefer deterministic Linux, Hyprland or Noctalia actions, with visual computer use only when needed. Test a spoken request after text works. EVE gets broad control of its own account, not the household password store or coding credentials.",
          sources: [
            { label: "Computer use and target session", url: "https://hermes-agent.nousresearch.com/docs/user-guide/features/computer-use" },
            { label: "Voice modes", url: "https://hermes-agent.nousresearch.com/docs/user-guide/features/voice-mode" },
          ],
        },
        {
          title: "Host and model are separate decisions",
          label: "Needs a local check",
          text: "Direct NixOS is a host candidate, not yet selected. Hermes documents a best-effort Tier 2 Nix path; Desktop, audio and Wayland still need a local check. Go documents a Hermes provider (v0.21.6+ for session headers), but shares the coding allowance and describes it as intended for coding-agent traffic. Start with a supervised, non-sensitive task; choose the provider or local model separately for unattended personal workloads. No custom agent framework, extra memory service or second runtime yet.",
          sources: [
            { label: "Hermes Nix support", url: "https://hermes-agent.nousresearch.com/docs/getting-started/nix-setup" },
            { label: "Go integration and limits", url: "https://opencode.ai/docs/console/go/" },
            { label: "Hermes model providers", url: "https://hermes-agent.nousresearch.com/docs/integrations/providers" },
          ],
        },
      ],
    },
    {
      id: "plans",
      title: "Plans & models",
      summary: "December 2026: Ash reports ChatGPT Plus ($20) and OpenCode Go ($10). Keep the $30 stack this month. No account inspection, purchases or changes to billing.",
      findings: [
        {
          title: "ChatGPT Plus: what is merging",
          text: "OpenAI says Plus, Pro and Business are moving to a shared token-based ChatGPT and Codex allowance starting in December. Instant chat does not draw from it. Check Settings → Usage for rollout, resets and remaining usage. Regular Chat documents GPT-6.2 Instant and Thinking where available; Work and Codex separately list GPT-6.2 Sol and Astra. Try Sol first and save Astra for hard tasks if offered. Eligible partner sign-in is opt-in and does not add another pool. Plus is not an OpenAI API balance.",
          sources: [
            { label: "December limits", url: "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits" },
            { label: "Regular Chat models", url: "https://help.openai.com/en/articles/20001354-gpt-6-and-other-models-in-chatgpt" },
            { label: "Work and Codex models", url: "https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex" },
            { label: "Plus and API billing", url: "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus" },
            { label: "OpenCode providers", url: "https://opencode.ai/docs/providers/" },
          ],
        },
        {
          title: "OpenCode Go: use a short model rotation",
          text: "The public Go endpoint returned 30 chat, 3 decision and 3 embedding models at review time. Try GLM-5.3-Flash or MiMo-V2.6-Flash for routine work, GLM-5.3 for harder changes, and use Kimi K3.1 Pro or GPT-6 Luna as comparators, not new defaults. That is a shortlist, not a quality ranking. Paid models share one allowance: 5-hour (20%), weekly (50%) and monthly windows all apply. Model-specific prices change how quickly it runs down. Keep Extra Usage off and don't opt into training-contributor models or relax privacy regions for this trial.",
          sources: [
            { label: "Live public model catalog", url: "https://opencode.ai/inference/go/v1/models" },
            { label: "Go plan and privacy", url: "https://opencode.ai/docs/console/go/" },
          ],
        },
        {
          title: "Decision and embedding APIs are real, but optional",
          label: "Watch",
          text: "Decision models return typed answers about a supplied state: Jev 1.14, Gemini Decision 1 and GPT-6 Luna Decision. Try a synthetic intent label only if normal structured output or a rule isn't enough. Embeddings support retrieval, not conversation or memory by themselves: Qwen3 Embedding 8B ($0.01), text-embedding-3-small ($0.02) and Gemini Embedding 2 ($0.20) per million input tokens. Both APIs draw from the same Go allowance at list price with no Go discount, equivalent to a $10 monthly cap if used alone. Don't send private documents or let a classifier authorize actions.",
          sources: [
            { label: "Go prices and endpoints", url: "https://opencode.ai/docs/console/go/#decision-models" },
            { label: "Console inference reference", url: "https://opencode.ai/docs/console/api/inference/" },
          ],
        },
      ],
    },
  ],
};
