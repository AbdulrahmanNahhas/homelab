// Current machine records, project notes and next steps for index.html.
window.HOMELAB = {
  intro: "One place for my PC server, laptop, household services, and EVE experiments.",
  sections: [
    { id: "devices", title: "Devices", icon: "monitor", subtitle: "What we know about each machine and what still needs checking." },
    { id: "projects", title: "Projects", icon: "layers", subtitle: "What the machines are for, from the living-room TV to personal AI." },
    { id: "tools", title: "Tools", icon: "search", subtitle: "Search the combined HomeLab and EVE catalog. Planning status is not installation status." },
    { id: "next", title: "Next steps", icon: "flag", subtitle: "A short, revisable checklist. Checkmarks stay in this browser when storage is available." },
  ],
  devices: [
    {
      id: "server", title: "PC Server", icon: "cpu", name: "Dell Micro PC",
      summary: "Reported as connected to the living-room TV. Early HomeLab testing can use the existing machine.",
      facts: [
        ["Reported", "Fedora Atomic with GNOME; drives a non-smart TV. Exact model and OS variant are unknown."],
        ["Confirm", "CPU, GPU, RAM, disks, and whether this Dell is the intended always-on PC Server. The draft's 16 GB / 1 TB is unconfirmed."],
        ["Plan", "Keep Fedora for an initial trial. Choose the long-term host OS and service layout after testing TV input, playback and audio."],
        ["Storage", "Reported collection under 500 GB; planning target roughly 4–5 TB of working storage plus a separate backup. Disk layout and backup destination are open."],
        ["Services & access", "No live service list has been verified. Record each service's host, access method and backup owner when known."],
      ],
    },
    {
      id: "laptop", title: "Laptop", icon: "monitor", name: "Personal laptop",
      summary: "Proposed for daily work, development and optional local AI experiments; not required for always-on household services.",
      facts: [
        ["Imported, unconfirmed", "The EVE plan lists NixOS, an RTX 5060 with 8 GB VRAM and 16 GB RAM. Verify that those specs belong to this laptop."],
        ["Confirm", "Exact model, CPU, OS, RAM, GPU and usable storage. No coding tool, subscription or installed AI stack is assumed."],
        ["Plan", "Keep coding and experiments separate from household data. Compare one small local AI workload at a time if the hardware matches."],
      ],
    },
    {
      id: "other", title: "Other", icon: "house", name: "Household devices",
      summary: "Add individual records when we know what each device does and who uses it.",
      facts: [
        ["Reported", "Five household members; three have laptops. Computers include macOS and Linux; phones are mostly Android, with one iPhone."],
        ["Living-room TV", "Connected to the Dell. Input, audio, startup and the handoff between a person and an assistant are still open."],
        ["Ideas only", "Cameras, sensors, ESP32 boards, dedicated AI compute and extra storage are not confirmed inventory or purchases."],
      ],
    },
  ],
  projects: [
    {
      title: "Server & TV", icon: "monitor", status: "Open",
      description: "Start with one reliable TV or household workflow. Media, photos, files and calendar are candidates, not installed services. Decide how to back up unique data before trusting the server with it.",
    },
    {
      title: "EVE · Personal AI", icon: "orbit", status: "Planning baseline",
      description: "Hermes with its own memory and skills, using cloud/API inference initially, was selected for the first trial. EVE's lasting personality, Arabic/English support, offline use and a native UI are directions to explore, not requirements for that trial. OpenClaw is the fallback.",
    },
    {
      title: "Family access", icon: "users", status: "Planning baseline",
      description: "Private server environments per person, multiple bots when useful, server-held history and a reviewed shared skill library. Try browser access across phone and laptop before custom clients. Test two identities, correct access, and one real request outcome.",
    },
    {
      title: "Research & teaching", icon: "book", status: "Open",
      description: "Start with a small Arabic/English sample for the family research library: original files, OCR, search and cited answers. Define one teaching workflow separately.",
    },
    {
      title: "Development & local AI", icon: "code", status: "Open",
      description: "Keep coding, study and home control separate. Compare familiar coding tools and one small local model on the laptop, with measured latency and memory rather than draft model lists or prices.",
    },
    {
      title: "Smart home & embedded", icon: "house", status: "Idea",
      description: "Try a virtual room before devices. Voice, local camera events with consent, ESP32 sensors and water-level monitoring are separate experiments. No AI or hobby firmware owns real pump safety or other interlocks.",
    },
  ],
  next: [
    { id: "foundation", title: "Confirm the basics", tasks: [
      { id: "identify-server", title: "Confirm the PC server and record its model, OS, CPU, RAM, GPU and disks." },
      { id: "identify-laptop", title: "Confirm the laptop's hardware and OS rather than copying the draft specs." },
      { id: "pick-workflow", title: "Choose the first useful workflow: TV/media, a family bot, or research." },
    ] },
    { id: "trial", title: "Plan one small trial", tasks: [
      { id: "define-real-task", title: "Write down who uses it, on which device, and what success looks like." },
      { id: "define-recovery", title: "Define private access, allowed actions, and a restore test before using real data." },
      { id: "split-load", title: "Measure the chosen workload before planning a new OS, hardware, or extra services." },
    ] },
  ],
};
