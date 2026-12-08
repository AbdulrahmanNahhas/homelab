// Current machine records, project notes and next steps for index.html.
window.HOMELAB = {
  intro: "My PC server, laptop, and five projects. Coding and EVE come first; household services stay on the map.",
  sections: [
    { id: "devices", title: "Devices", icon: "monitor", subtitle: "What we know about each machine and what still needs checking." },
    { id: "projects", title: "Projects", icon: "layers", subtitle: "Five tracks, with a different starting point for each." },
    { id: "review", title: "Stack review", icon: "book", subtitle: "What to use, try, watch, or skip for coding and EVE, with sources and plan limits." },
    { id: "tools", title: "Tools", icon: "search", subtitle: "Search the combined HomeLab and EVE catalog. Planning status is not installation status." },
    { id: "next", title: "Next steps", icon: "flag", subtitle: "A short, revisable checklist. Checkmarks stay in this browser when storage is available." },
  ],
  devices: [
    {
      id: "server", title: "PC Server", icon: "cpu", name: "Dell OptiPlex 3070 Micro",
      summary: "The 24/7 host for EVE, remote coding and household services.",
      facts: [
        ["Snapshot", "From the December 3, 2026 system report Ash shared; not independently inspected here."],
        ["Compute", "Intel Core i5-9500T (x86-64, 6 cores / 6 threads, VT-x), 16 GB DDR4, Intel UHD 630, and 8 GiB zram swap."],
        ["Detected disks", "232.9 GiB NVMe (Fedora) + 298 GiB secondary disk (NTFS) = 530.9 GiB (~570 GB) total capacity, not free space."],
        ["OS & containers", "Fedora Silverblue 44 (build 44.20261024.0, Btrfs); Podman 5.8.9 and Podman Compose 1.6.0; Docker not installed in the report."],
        ["Desired OS", "Ash does not want to keep Fedora. Replacement OS and migration timing are open; NixOS is the stated direction for EVE's device, not yet a Dell host decision."],
        ["Confirmed layout", "The Dell hosts EVE, remote coding and household services. The monitor is just an attached display. The first rollout doesn't have to launch everything at once."],
        ["Storage plan", "Earlier target: 4–5 TB of working storage plus a separate backup. Ash is open to an external copy and reformat; verify the copy and test a restore before any wipe."],
        ["Future hardware", "Considering a Framework Desktop or another AMD/Arm machine with 64 GB+ RAM. No model, architecture, or purchase chosen."],
      ],
    },
    {
      id: "laptop", title: "Laptop", icon: "monitor", name: "Razer Blade 14 (RZ09-0530)",
      summary: "Ash's NixOS laptop is the primary coding and personal work device.",
      facts: [
        ["Snapshot", "Read-only local inspection on December 8, 2026."],
        ["CPU & memory", "AMD Ryzen AI 9 365 (x86-64, 10 cores / 20 threads); Linux reports 14.7 GiB usable RAM."],
        ["Graphics", "AMD Radeon 880M integrated graphics and NVIDIA GeForce RTX 5060 Laptop GPU (~8 GiB VRAM, 8151 MiB reported by nvidia-smi)."],
        ["Storage", "One detected 1.02 TB (953.9 GiB) NVMe drive; total capacity, not free space."],
        ["OS", "NixOS 27.05 (Axolotl), build 27.05.20261201.c555305; Linux 7.3.7."],
      ],
    },
    {
      id: "other", title: "Other", icon: "house", name: "Household devices",
      summary: "Add individual records when we know what each device does and who uses it.",
      facts: [
        ["Reported", "Five household members; three have laptops. Computers include macOS and Linux; phones are mostly Android, with one iPhone."],
        ["Ash's Android phone", "Optional coding client and a possible secondary way to reach EVE; the first useful phone action is open."],
        ["Ideas only", "Cameras, sensors, ESP32 boards, dedicated AI compute and extra storage are not confirmed inventory or purchases."],
      ],
    },
  ],
  projects: [
    {
      title: "Coding & development", icon: "code", status: "Focus",
      description: "Ash only: work from the NixOS laptop and the server, with Android if useful. First decide what needs to continue when the laptop sleeps: a terminal session, builds, or a full coding workspace.",
    },
    {
      title: "EVE · Personal assistant", icon: "orbit", status: "Focus · Long term",
      description: "Start with Hermes on the Dell and build EVE on top: a personal JARVIS with voice, lasting memory and broad control of its own declarative NixOS desktop. Add clear skills for Linux, Hyprland, Noctalia and Home Assistant. Keep household credentials and recovery outside EVE's desktop authority.",
    },
    {
      title: "Household services", icon: "house", status: "In scope · Not first",
      description: "Immich, Nahhasio (Ash's Stremio + Jellyfin-style media project), a password manager and other household services. Keep service data, access and backups separate from EVE's working environment. No deployment assumed.",
    },
    {
      title: "My study & research", icon: "book", status: "Later",
      description: "Ash's university work, personal research, notes and organization. Keep this track separate from coding and the family library.",
    },
    {
      title: "Father's research & work", icon: "users", status: "Later",
      description: "His own workspace for a large collection of PDFs, research and work files. When this track starts, use representative Arabic and English documents to test organization, OCR, search and cited AI answers without losing the originals.",
    },
  ],
  next: [
    { id: "foundation", title: "Decisions to discuss", tasks: [
      { id: "pick-coding-workflow", title: "Choose what the server should keep running for coding when the laptop is asleep." },
      { id: "choose-dell-os", title: "Compare direct NixOS with a separate EVE guest on the Dell; decide what authority EVE needs outside its desktop." },
      { id: "compare-coding-clients", title: "Review the coding shortlist and choose one Dell-hosted trial with laptop and Android access." },
    ] },
    { id: "trial", title: "Before changing machines", tasks: [
      { id: "pick-eve-workflow", title: "Pick one desktop action for EVE and define how to verify it worked." },
      { id: "define-recovery", title: "Define private access, allowed actions, and a restore test before using real data." },
      { id: "test-dell-backup", title: "Verify the Dell's external backup and test restoring files before any reformat." },
    ] },
    { id: "later", title: "Later", tasks: [
      { id: "revise-tools", title: "Review the remaining Tools catalog as household and research workflows become concrete." },
    ] },
  ],
};
