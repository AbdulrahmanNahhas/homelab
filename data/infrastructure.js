// Lab-only tool lists. Entries use the same fields as tools.js.
window.HOMELAB_INFRASTRUCTURE = [
  {
    id: "home",
    tab: "Home",
    title: "Home & interfaces",
    icon: "house",
    items: [
      {
        name: "Jellyfin",
        description: "Media and TV playback example, not confirmed installed.",
      },
      {
        name: "Immich",
        description: "Family photo service example, not confirmed installed.",
        website: "https://github.com/immich-app/immich",
      },
      {
        name: "Nextcloud",
        description: "Define family drive, sync and sharing first.",
        website: "https://github.com/nextcloud/server",
      },
      {
        name: "Radicale",
        description: "Calendar/contact option; requires clients and an authorized adapter.",
        website: "https://github.com/kozea/radicale",
      },
      {
        name: "Syncthing",
        description: "Device-to-device sync, distinct from a family drive.",
        website: "https://github.com/syncthing/syncthing",
      },
      {
        name: "Nahhasio",
        description: "Personal media project combining ideas from Stremio and Jellyfin.",
      },
      {
        name: "BookOrbit",
        description: "Identify the intended reading project and workflow.",
      },
      {
        name: "OpenCloud",
        description: "Drive and sharing alternative.",
      },
      {
        name: "Seafile",
        description: "Drive and sharing alternative; don't start both.",
      },
      {
        name: "Karakeep",
        description: "Saved content; check export and enrichment.",
      },
      {
        name: "Stirling-PDF",
        description: "Occasional processing, not the research library.",
      },
      {
        name: "Telegram",
        description: "Optional family channel; check the full data flow.",
      },
      {
        name: "WhatsApp",
        description: "Potential channel; verify integration and privacy.",
      },
      {
        name: "Signal",
        description: "Transport encryption alone doesn't settle agent/model privacy.",
      },
      {
        name: "Home Assistant",
        description:
          "Virtual smart-home trial candidate; no devices or services are assumed installed.",
        website: "https://www.home-assistant.io/",
      },
      {
        name: "Home Assistant MCP",
        description: "Candidate tool integration with separately defined permissions.",
        website: "https://www.home-assistant.io/integrations/mcp_server/",
      },
      {
        name: "Home Assistant Assist",
        description: "Compare local home voice when there is a voice task.",
        website: "https://www.home-assistant.io/voice_control/",
      },
      {
        name: "Home Assistant Companion",
        description: "Candidate mobile controls and notifications.",
        website: "https://companion.home-assistant.io/",
      },
      {
        name: "Mosquitto MQTT",
        description: "Candidate local device event broker.",
        website: "https://mosquitto.org/",
      },
      {
        name: "Zigbee / Matter / Thread",
        description: "Choose connectivity after identifying a device need.",
      },
      {
        name: "Frigate",
        description: "Local camera/NVR candidate; face recognition needs consent and evaluation.",
        website: "https://frigate.video/",
      },
      {
        name: "OpenCV",
        description: "Webcam and image processing experiments.",
        website: "https://opencv.org/",
      },
      {
        name: "FFmpeg",
        description: "Video decoding and test streams.",
        website: "https://ffmpeg.org/",
      },
      {
        name: "OpenVINO",
        description: "Accelerated inference candidate; check actual hardware.",
        website: "https://github.com/openvinotoolkit/openvino",
      },
      {
        name: "go2rtc",
        description: "Live streams if the camera workflow needs them.",
        website: "https://github.com/AlexxIT/go2rtc",
      },
      {
        name: "MediaMTX",
        description: "Candidate for simulated camera streams.",
        website: "https://github.com/bluenviron/mediamtx",
      },
      {
        name: "Qt Quick / QML / Qt Multimedia",
        description: "Native EVE UI candidate; optional Rust interop through CXX-Qt.",
        website: "https://doc.qt.io/qt-6/qtquick-index.html",
      },
      {
        name: "A2UI",
        description: "Generated UI reference; no custom UI required for the first trial.",
        website: "https://a2ui.org/",
      },
      {
        name: "AG-UI",
        description: "Agent-to-interface event protocol candidate.",
        website: "https://ag-ui.com/",
      },
      {
        name: "Compose Multiplatform",
        description: "Future native mobile UI option, not a family-client dependency.",
        website: "https://www.jetbrains.com/compose-multiplatform/",
      },
      {
        name: "Labwc",
        description: "TV compositor idea; check actual input and playback.",
      },
      {
        name: "Quickshell",
        description: "Optional shell/widgets; compare maintenance with an existing launcher.",
        website: "https://quickshell.org/",
      },
      {
        name: "GPUI",
        description: "Native interface toolkit reference, not a requirement.",
      },
      {
        name: "Hyprland",
        description: "Candidate desktop control for EVE via hyprctl.",
        website: "https://hypr.land/",
      },
      {
        name: "Noctalia",
        description: "Candidate desktop integration for EVE.",
      },
      {
        name: "Wayland / PipeWire portals",
        description: "Candidate authorized display and capture path.",
      },
      {
        name: "whisper.cpp",
        description: "Compare Arabic/English speech recognition on real samples.",
        website: "https://github.com/ggml-org/whisper.cpp",
      },
      {
        name: "Piper",
        description: "Try only if suitable target-language voices are available.",
        website: "https://github.com/OHF-Voice/piper1-gpl",
      },
      {
        name: "Chatterbox Multilingual",
        description: "Candidate expressive speech synthesis.",
        website: "https://github.com/resemble-ai/chatterbox",
      },
      {
        name: "PipeWire",
        description: "Audio capture, playback and echo-control candidate.",
        website: "https://pipewire.org/",
      },
      {
        name: "Silero VAD",
        description: "Voice activity detection candidate.",
        website: "https://github.com/snakers4/silero-vad",
      },
      {
        name: "openWakeWord",
        description: "Wake-word candidate; test mute and accidental activation.",
        website: "https://github.com/dscripka/openWakeWord",
      },
      {
        name: "OmniVoice / Qwen3-TTS",
        description: "Speech quality and resources need comparison.",
        website: "https://github.com/k2-fsa/OmniVoice",
      },
      {
        name: "Pipecat / LiveKit",
        description: "Real-time voice orchestration options.",
        website: "https://github.com/pipecat-ai/pipecat",
      },
      {
        name: "ESP32-C6 / ESPHome",
        description: "Board and firmware candidates for low-voltage learning.",
        website: "https://esphome.io/",
      },
      {
        name: "esp-hal",
        description: "Candidate for bare-metal Rust experiments.",
        website: "https://github.com/esp-rs/esp-hal",
      },
      {
        name: "Embassy",
        description: "Embedded async tooling candidate.",
        website: "https://embassy.dev/",
      },
      {
        name: "espflash",
        description: "Flashing and serial monitor candidate.",
        website: "https://github.com/esp-rs/espflash",
      },
      {
        name: "embedded-hal",
        description: "Portable hardware interfaces for experiments.",
        website: "https://github.com/rust-embedded/embedded-hal",
      },
      {
        name: "BME280 / LD2410 / reed switch",
        description: "Climate, presence and door sensor examples; not a shopping list.",
        status: "Idea",
      },
    ],
  },
  {
    id: "systems",
    tab: "Systems",
    title: "Systems & operations",
    icon: "shield",
    items: [
      {
        name: "Debian Stable",
        description: "Compare direct host versus guests.",
        website: "https://www.debian.org",
      },
      {
        name: "Ubuntu Server",
        description: "Compare with Debian for agent and service dependencies.",
        website: "https://ubuntu.com/server",
      },
      {
        name: "Proxmox VE",
        description: "Compare virtualization with direct Linux; TV/HDMI and hardware decide fit.",
        website: "https://www.proxmox.com",
      },
      {
        name: "Fedora bootc",
        description: "Image builds versus simpler host or guest maintenance.",
        website: "https://github.com/bootc-dev/bootc",
      },
      {
        name: "Fedora CoreOS",
        description: "Container host role versus local desktop duties.",
        website: "https://fedoraproject.org/coreos/",
      },
      {
        name: "Omarchy",
        description: "Check the intended desktop role and actual version.",
        website: "https://github.com/omacom/omarchy",
      },
      {
        name: "Talos Linux",
        description: "No Kubernetes requirement established.",
      },
      {
        name: "Incus",
        description: "VM/container manager if independent environments are needed.",
      },
      {
        name: "Docker",
        description: "Evaluate on supported applications and deployment ownership.",
        website: "https://www.docker.com",
      },
      {
        name: "Podman / Quadlet",
        description: "Evaluate packaging, permissions and lifecycle on actual services.",
        website: "https://github.com/containers/podman",
      },
      {
        name: "systemd / D-Bus",
        description: "Service and desktop integration depends on host and runtime.",
        website: "https://systemd.io",
      },
      {
        name: "Home Manager",
        description: "User-environment candidate; not a server prerequisite.",
        website: "https://github.com/nix-community/home-manager",
      },
      {
        name: "microvm.nix",
        description: "Verify guest and hardware requirements.",
      },
      {
        name: "virt-manager",
        description: "VM administration; distinct from declarative microVM tooling.",
      },
      {
        name: "WireGuard",
        description: "Private remote connectivity; check reachability and enrollment.",
        website: "https://www.wireguard.com",
      },
      {
        name: "Tailscale",
        description: "Ease of use versus coordination dependencies.",
        website: "https://tailscale.com",
      },
      {
        name: "Headscale",
        description: "Self-hosted coordination with additional maintenance.",
        website: "https://github.com/juanfont/headscale",
      },
      {
        name: "Caddy",
        description: "Decide service names and certificate trust first.",
        website: "https://github.com/caddyserver/caddy",
      },
      {
        name: "Traefik",
        description: "Does dynamic discovery justify a different proxy?",
        website: "https://github.com/traefik/traefik",
      },
      {
        name: "Technitium",
        description: "DNS candidate if the current setup cannot meet a real need.",
      },
      {
        name: "nftables",
        description: "Network policy candidate, not an installed firewall configuration.",
        website: "https://netfilter.org/projects/nftables/",
      },
      {
        name: "Authentik",
        description: "Check supported login flows and clients.",
        website: "https://github.com/goauthentik/authentik",
      },
      {
        name: "Authelia",
        description: "Check access-layer role and native-client compatibility.",
        website: "https://github.com/authelia/authelia",
      },
      {
        name: "sops-nix",
        description: "Nix runtime secret delivery if needed.",
        website: "https://github.com/Mic92/sops-nix",
      },
      {
        name: "agenix",
        description: "Alternative if the platform needs Nix secret delivery.",
        website: "https://github.com/ryantm/agenix",
      },
      {
        name: "SOPS / age",
        description: "Define custody and independent key recovery.",
      },
      {
        name: "Vaultwarden",
        description: "Check family sharing and separate agent accounts.",
        website: "https://github.com/dani-garcia/vaultwarden",
      },
      {
        name: "Bitwarden",
        description: "Compare hosted/self-hosted and human/agent roles.",
        website: "https://bitwarden.com",
      },
      {
        name: "1Password",
        description: "Distinguish user workflow from service integration.",
        website: "https://1password.com",
      },
      {
        name: "KeePassXC / KDBX",
        description: "Offline password-client option; no household use confirmed.",
      },
      {
        name: "Permission broker",
        description: "Consider independent approval and bounded tool access before real actions.",
        status: "Idea",
      },
      {
        name: "LUKS2",
        description: "Disk encryption candidate; plan unattended restart and recovery separately.",
      },
      {
        name: "Disko",
        description: "Optional declarative disk tooling, not authorization to partition.",
      },
      {
        name: "ext4",
        description: "Compare on actual disks and recovery needs.",
      },
      {
        name: "Btrfs",
        description: "Assess snapshots, expansion and recovery experience.",
      },
      {
        name: "ZFS",
        description: "Compare topology, expansion, OS support and cost.",
      },
      {
        name: "bcachefs",
        description: "Support and important-data suitability unreviewed.",
      },
      {
        name: "Restic",
        description: "Backup candidate; test a restore to an independent destination.",
        website: "https://github.com/restic/restic",
      },
      {
        name: "BorgBackup",
        description: "Compare against the same recovery requirements.",
        website: "https://github.com/borgbackup/borg",
      },
      {
        name: "Prometheus",
        description: "Only if simpler health checks aren't enough.",
        website: "https://github.com/prometheus/prometheus",
      },
      {
        name: "Grafana",
        description: "Which decisions would a dashboard support?",
        website: "https://github.com/grafana/grafana",
      },
      {
        name: "Uptime Kuma",
        description: "Define checks, alert routes and independent outage detection.",
        website: "https://github.com/louislam/uptime-kuma",
      },
      {
        name: "tracing / journald",
        description: "Start with useful local logs if a custom service is needed.",
        website: "https://github.com/tokio-rs/tracing",
      },
      {
        name: "OpenTelemetry",
        description: "Consider only for clear observability gaps.",
        website: "https://opentelemetry.io/",
      },
    ],
  },
];
