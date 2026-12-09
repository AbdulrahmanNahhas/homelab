// Current machine records, project notes and next steps for index.html.
window.HOMELAB = {
  intro: "Devices, projects, and tools for a local-first HomeLab.",
  sections: [
    {
      id: "devices",
      title: "Devices",
      icon: "monitor",
      subtitle: "Hardware and operating systems.",
    },
    { id: "projects", title: "Projects", icon: "layers", subtitle: "What to work on." },
    {
      id: "review",
      title: "Stack",
      icon: "book",
      subtitle: "Coding tools, assistants, and research tools.",
    },
    {
      id: "lab",
      title: "Lab",
      icon: "cpu",
      subtitle: "EVE, the Dell, study, and home infrastructure.",
    },
    {
      id: "subscriptions",
      title: "Subscriptions",
      icon: "layers",
      subtitle: "December plans, model catalogs, and usage limits.",
    },
    {
      id: "next",
      title: "Next steps",
      icon: "flag",
      subtitle: "Discussion and actions. This week: planning and research only.",
    },
  ],
  devices: [
    {
      id: "server",
      title: "PC Server",
      icon: "cpu",
      name: "Dell OptiPlex 3070 Micro",
      summary: "24/7 server · EVE, coding, and services.",
      facts: [
        ["CPU", "Intel Core i5-9500T · 6 cores / 6 threads"],
        ["Memory", "16 GB DDR4 · 8 GiB zram"],
        ["Graphics", "Intel UHD 630"],
        ["Storage", "232.9 GiB NVMe + 298 GiB NTFS drive · 530.9 GiB total"],
        ["OS", "Fedora Silverblue 44 · Btrfs"],
        ["Containers", "Podman 5.8.9 · Podman Compose 1.6.0"],
      ],
    },
    {
      id: "laptop",
      title: "Laptop",
      icon: "monitor",
      name: "Razer Blade 14 (RZ09-0530)",
      summary: "Primary workstation.",
      facts: [
        ["CPU", "AMD Ryzen AI 9 365 · 10 cores / 20 threads"],
        ["Memory", "14.7 GiB usable RAM"],
        ["Graphics", "Radeon 880M + GeForce RTX 5060 Laptop GPU · 8 GiB VRAM"],
        ["Storage", "953.9 GiB NVMe"],
        ["OS", "NixOS 27.05 (Axolotl) · Linux 7.3.7"],
      ],
    },
    {
      id: "other",
      title: "Android",
      icon: "users",
      name: "Android phone",
      summary: "Mobile client.",
      facts: [["Potential uses", "Check coding sessions and talk to EVE."]],
    },
  ],
  projects: [
    {
      title: "Coding & development",
      icon: "code",
      status: "Focus",
      description: "Personal coding on the laptop and Dell, with optional Android access.",
    },
    {
      title: "EVE · Personal assistant",
      icon: "orbit",
      status: "Focus · Long term",
      description:
        "Personal assistant on Hermes: voice, memory, and control of its own NixOS desktop. Build and test skills with local models.",
    },
    {
      title: "Household services",
      icon: "house",
      status: "Later",
      description: "Photos with Immich, media with Nahhasio, and a password manager.",
    },
    {
      title: "My study & research",
      icon: "book",
      status: "Later",
      description:
        "University work and research. Evaluate private search across PDFs, lectures, and notes.",
    },
    {
      title: "Father's research & work",
      icon: "users",
      status: "Later",
      description:
        "Organize and search Arabic and English PDFs and work files. Keep originals and cite sources.",
    },
  ],
  notes: [
    [
      "Data ownership",
      "Keep repositories, skills, agent state, and backups under local control. Paid providers are optional and replaceable. Check whether a tool can still work or export data without its vendor account.",
    ],
    [
      "App preferences",
      "Prefer native Linux and Wayland apps, including GPUI and Rune. Avoid Electron and Tauri by default; make exceptions for a concrete benefit.",
    ],
    [
      "Project quality",
      "Check release and maintainer activity, issue handling, security, and export before adopting. A solo maintainer, few stars (roughly under 50–100), or AI-generated code is a reason to look closer, not an automatic rejection. Test small projects before relying on them.",
    ],
    [
      "Coding extensions & standards",
      "Revisit extensions only after choosing the harness. Prefer portable repository instructions and skills; use ACP for agent clients and MCP for external tools.",
      [
        ["AGENTS.md", "https://agents.md/"],
        ["Agent Skills", "https://agentskills.io/"],
        ["ACP", "https://agentclientprotocol.com/"],
        ["MCP", "https://modelcontextprotocol.io/"],
        ["Pi Extensions", "https://pi.dev/packages/pi-extensions"],
        ["Oh My OpenAgent", "https://omo.dev/"],
        ["Superpowers", "https://github.com/obra/superpowers"],
        ["Plannotator", "https://github.com/backnotprop/plannotator"],
        ["Prismor", "https://github.com/prismorsec/prismor"],
        ["oh-my-codex", "https://github.com/yeachan-heo/oh-my-codex"],
      ],
    ],
    [
      "Future hardware",
      "Framework Desktop or another AMD or Arm system with 64 GB+ RAM. Storage target: 4–5 TB plus a separate backup.",
    ],
  ],
  // Move tasks by changing status. Add only the next useful planning task.
  checklistGroups: { next: "Next", later: "Later", done: "Done" },
  next: [
    {
      id: "pick-coding-workflow",
      status: "done",
      title: "Choose Oh My Pi as the initial coding harness.",
    },
    {
      id: "benchmark-coding-harnesses",
      status: "next",
      title:
        "Compare Oh My Pi, Pi, and OpenCode on the same coding tasks: context use, plan consumption, and session handoff.",
    },
    {
      id: "compare-coding-clients",
      status: "next",
      title: "Decide whether Android needs live terminal access or full chat and diff review.",
    },
    {
      id: "choose-dell-os",
      status: "next",
      title:
        "Decide whether EVE needs administrator access in its own OS or only control of its desktop.",
    },
    {
      id: "pick-eve-workflow",
      status: "next",
      title: "Define one Hermes workflow and how to tell it worked.",
    },
    {
      id: "scope-study-search",
      status: "next",
      title:
        "Plan a local Hindsight Knowledge Bank trial with one course sample and known answers.",
    },
    {
      id: "define-recovery",
      status: "later",
      title: "Plan private access, credential separation, and recovery.",
    },
    {
      id: "test-dell-backup",
      status: "later",
      title: "Verify an external backup and restore before reformatting.",
    },
    {
      id: "revise-tools",
      status: "later",
      title: "Review more tools when a project has a concrete need.",
    },
    { id: "record-devices", status: "done", title: "Record the Dell and laptop specs." },
    { id: "pick-eve-host", status: "done", title: "Use the Dell for EVE, coding, and services." },
    { id: "select-eve-runtime", status: "done", title: "Choose Hermes as EVE's starting runtime." },
    {
      id: "map-current-stacks",
      status: "done",
      title: "Review the coding tools and December subscriptions.",
    },
    {
      id: "screen-coding-orchestrators",
      status: "done",
      title: "Screen the Popular directory and compare native desktop and Android options.",
    },
    {
      id: "record-coding-shortlist",
      status: "done",
      title: "Record the harness and app shortlists separately.",
    },
    {
      id: "record-coding-tool-decisions",
      status: "done",
      title: "Record shortlisted, undecided, and declined coding options in the catalog.",
    },
    {
      id: "focus-catalog",
      status: "done",
      title: "Prune retired tools and organize the catalog around current projects.",
    },
    {
      id: "catalog-december-models",
      status: "done",
      title: "Record the public December model catalogs and limits.",
    },
    {
      id: "review-hindsight",
      status: "done",
      title: "Separate Hermes memory from Hindsight document search.",
    },
  ],
};
