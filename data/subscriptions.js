// Public catalog snapshot, not an account export. Model recommendations are unbenchmarked.
window.HOMELAB_SUBSCRIPTIONS = {
  checked: "2026-12-08",
  plans: [
    {
      id: "plus",
      title: "ChatGPT Plus",
      price: "$20/month",
      facts: [
        ["Use", "Instant for everyday chat; Thinking for harder questions. Work and Codex are optional, not part of the local setup."],
        ["Limits", "The shared ChatGPT/Codex token allowance starts rolling out in December. Instant chat does not draw from it. Settings → Usage and the signed-in picker are authoritative for the account."],
        ["Billing", "Plus does not cover the separate OpenAI API. No account-specific entitlements were checked."],
      ],
      columns: ["Model or mode", "Use or skip"],
      groups: [
        { title: "Chat", rows: [
          ["GPT-6.2 Instant / Thinking", "Instant for everyday chat; Thinking for harder questions."],
        ] },
        { title: "Work & Codex", rows: [
          ["GPT-6.2 Sol", "First choice for optional multi-step work, if available."],
          ["GPT-6.2 Astra", "Reserve for hard tasks if offered."],
          ["GPT-6 Luna", "Lighter option, if available."],
        ] },
      ],
      sources: [
        { label: "Plus plan", url: "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus" },
        { label: "Shared allowance", url: "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits" },
        { label: "Chat models", url: "https://help.openai.com/en/articles/20001354-gpt-6-and-other-models-in-chatgpt" },
        { label: "Work & Codex models", url: "https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex" },
      ],
    },
    {
      id: "go",
      title: "OpenCode Go",
      price: "$10/month",
      facts: [
        ["Use", "GLM-5.3-Flash or MiMo-V2.6-Flash for routine coding; compare GLM-5.3 on harder tasks. Avoid contributor models that train on requests."],
        ["Limits", "Paid models share one allowance: 5-hour (20%), weekly (50%), and monthly windows. The monthly equivalents below apply if only that model is used. They are not independent balances or additional charges."],
        ["Usage", "OpenCode 2.4.6 reports the windows in /usage. Keep Extra Usage off for a fixed budget. Public listing does not guarantee access under account or region privacy settings."],
      ],
      columns: ["Model", "Monthly allowance", "Use or skip"],
      groups: [
        // One row per ID in the public Go models endpoint.
        { title: "Chat", rows: [
          ["GLM-5.3-Flash", "$60", "Start here for routine coding."],
          ["MiMo-V2.6-Flash", "$60", "Routine alternative."],
          ["GLM-5.3", "$200", "Try for harder changes."],
          ["MiniMax-M3", "$60", "Compare if the starter models miss a task."],
          ["Qwen3.8 Flash", "$30", "Compare for screenshots and documents."],
          ["Qwen3.7 Plus", "$60", "Optional multimodal comparison."],
          ["Kimi K3.1 Pro", "$60", "Compare for harder tasks."],
          ["Step 5", "$60", "Limited-time candidate; don't depend on it."],
          ["MiniMax M3.1 Flash", "$20", "Overlap; not a default."],
          ["MiniMax M4", "$15", "Evaluate only for a clear quality gain."],
          ["MiMo-V2.6-Pro", "$15", "Evaluate only for a clear quality gain."],
          ["GLM-5.4", "$15", "Evaluate only for a clear quality gain."],
          ["Kimi K3", "$15", "Reserve for hard tasks; lower allowance."],
          ["Qwen3.8 Max", "$15", "Reserve for hard tasks; lower allowance."],
          ["Qwen4 Max", "$15", "Reserve for hard tasks; lower allowance."],
          ["Hy4", "$60", "Watch; no distinct need yet."],
          ["Hy4 flash", "$100", "Watch as a routine alternative."],
          ["GPT-6 Luna", "$15", "Optional comparison; listed retention."],
          ["Claude Haiku 5.5", "$15", "Optional comparison; listed retention."],
          ["Gemini 4 Argon", "$15", "Optional media comparison; listed retention."],
        ] },
        { title: "Decision", rows: [
          ["Jev 1.14", "$10", "Typed classifications; $0.042 per million input tokens."],
          ["Gemini Decision 1", "$10", "Media-aware decision comparison; $0.10 per million input tokens."],
          ["GPT-6 Luna Decision", "$10", "Media-aware alternative; $0.10–$0.20 per million input tokens, depending on context."],
        ] },
        { title: "Embedding", rows: [
          ["Qwen3 Embedding 8B", "$10", "Text retrieval; $0.01 per million input tokens."],
          ["text-embedding-3-small", "$10", "Text retrieval alternative; $0.02 per million input tokens."],
          ["Gemini Embedding 2", "$10", "Multimodal retrieval; $0.20 per million input tokens."],
        ] },
        { title: "Skip for now · Chat models", muted: true, rows: [
          ["DeepSeek V4.1 Flash 1017", "$100", "Requires Global regions."],
          ["DeepSeek V4 Pro", "$15", "Requires Global regions."],
          ["LongCat-2.5", "$60", "Requires Global regions."],
          ["GPT-5.6 Luna", "$15", "Overlaps with GPT-6 Luna; requests retained."],
          ["Grok 4.7", "$15", "Not needed for the shortlist; requests retained."],
          ["Muse Spark 1.2 Contributor", "$60", "Request data used for training."],
          ["Muse Spark 1.3 Contributor", "$60", "Request data used for training."],
          ["Beam Contributor", "Free offer", "Request data used for training."],
          ["Iceman Contributor Free", "Free offer", "Request data used for training."],
          ["SubQ Savant 1.4 Free", "Free offer", "Disposable tests only; requests retained."],
        ] },
      ],
      sources: [
        { label: "Go model lineup", url: "https://opencode.ai/console/go" },
        { label: "Public model catalog", url: "https://opencode.ai/inference/go/v1/models" },
        { label: "Limits, prices & privacy", url: "https://opencode.ai/docs/console/go/" },
        { label: "Usage in v2.4.6", url: "https://opencode.ai/changelog/v2.4.6" },
      ],
    },
  ],
};
