// Stack tabs and tool records. See README.md for available fields.
// Open is undecided. Omit the description on a Declined entry if no reason was recorded.

window.HOMELAB_TOOL_STATUSES = {
  Selected: ["Selected", "green"],
  Trial: ["Candidate", "blue"],
  Blocked: ["Blocked", "amber"],
  Open: ["Undecided", "neutral"],
  Idea: ["Undecided", "neutral"],
  Watch: ["Later", "violet"],
  Deferred: ["Later", "violet"],
  Reference: ["Reference", "violet"],
  Declined: ["Declined", "red"],
};

window.HOMELAB_TOOLS = [
  {
    id: "harnesses",
    shortlist: true,
    title: "Coding harnesses",
    icon: "code",
    items: [
      {
        name: "OpenCode 2",
        description:
          "Complete coding harness with a self-hostable server, provider choice, skills, MCP, LSP and first-party clients.",
        website: "https://opencode.ai/docs/providers/",
        status: "Trial",
        technology: "TypeScript · Effect",
        github: "https://github.com/anomalyco/opencode",
      },
      {
        name: "Pi",
        description:
          "Minimal, extensible coding harness with local sessions, customizable tools and a growing package ecosystem.",
        website: "https://pi.dev/",
        status: "Trial",
        technology: "TypeScript",
        github: "https://github.com/earendil-works/pi",
      },
      {
        name: "Oh My Pi (OMP)",
        description:
          "Feature-rich Pi derivative with advanced coding tools, LSP, debugging and subagent workflows.",
        website: "https://omp.sh/",
        status: "Trial",
        technology: "TypeScript · Rust",
        github: "https://github.com/can1357/oh-my-pi",
      },
      {
        name: "Delta",
        description:
          "Integrated coding harness with shared context, collaborative development and repository-aware workflows.",
        website: "https://delta.dev/",
        status: "Trial",
        technology: "Rust",
      },
      {
        name: "Pax",
        description:
          "Modular coding harness built on Pydantic AI Harness, with pluggable tools and sandboxed execution. Python-based and still early.",
        website: "https://pydantic.dev/docs/ai/pax/",
        status: "Trial",
        technology: "Python",
        github: "https://github.com/pydantic/pydantic-ai/tree/main/src/pydantic_ai_pax",
      },
      {
        name: "Codex",
        description:
          "Reference for coding quality, context management, sandboxing and OpenAI model integration.",
        website: "https://developers.openai.com/codex/",
        status: "Reference",
        technology: "Rust",
        github: "https://github.com/openai/codex",
      },
      {
        name: "Claude Code",
        description: "Reference for context engineering, skills, hooks and agent orchestration.",
        website: "https://code.claude.com/docs/",
        status: "Reference",
        github: "https://github.com/anthropics/claude-code",
      },
      {
        name: "fx",
        description:
          "Experimental native harness. Reference for lightweight, embeddable agent architecture.",
        website: "https://fx.sh/",
        status: "Reference",
        technology: "Zig",
        github: "https://github.com/vercel-labs/fx",
      },
      {
        name: "Grok Build",
        description:
          "Vendor-backed coding harness. Reconsider if adopting the Grok subscription ecosystem.",
        website: "https://docs.grok.com/build/overview",
        status: "Reference",
        technology: "Rust",
        github: "https://github.com/xai-org/grok-build",
      },
      {
        name: "DeepSeek Harness",
        website: "https://www.deepseek.com/en/harness/",
        status: "Declined",
        github: "https://github.com/deepseek-ai/deepseek-harness",
      },
      {
        name: "Crush",
        website: "https://crush.charm.land/",
        status: "Declined",
        technology: "Go",
        github: "https://github.com/charmbracelet/crush",
      },
      {
        name: "Cline",
        website: "https://cline.bot/",
        status: "Declined",
        technology: "TypeScript",
        github: "https://github.com/cline/cline",
      },
      {
        name: "Kilo",
        website: "https://kilo.ai/",
        status: "Declined",
        technology: "TypeScript",
        github: "https://github.com/Kilo-Org/kilocode",
      },
      {
        name: "OpenHands",
        website: "https://openhands.dev/",
        status: "Declined",
        technology: "Python",
        github: "https://github.com/OpenHands/OpenHands",
      },
      {
        name: "Aider",
        website: "https://aider.chat/",
        status: "Declined",
        technology: "Python",
        github: "https://github.com/Aider-AI/aider",
      },
      {
        name: "Antigravity CLI",
        description: "Outside the selected subscription stack.",
        website: "https://antigravity.google/product/antigravity-cli/",
        status: "Declined",
        technology: "Go",
        github: "https://github.com/google-antigravity/antigravity-cli",
      },
      {
        name: "Qwen Code",
        website: "https://qwenlm.github.io/qwen-code-docs/en/users/overview",
        status: "Declined",
        technology: "TypeScript",
        github: "https://github.com/QwenLM/qwen-code",
      },
      {
        name: "Kimi Code",
        website: "https://www.kimi.com/code/docs/",
        status: "Declined",
        github: "https://github.com/moonshotai/kimi-code",
      },
    ],
  },
  {
    id: "apps",
    shortlist: true,
    title: "Coding apps",
    icon: "monitor",
    items: [
      {
        name: "OpenCode Rune + Mobile",
        description:
          "First-party native desktop and mobile clients with modern UI, remote server support and deep OpenCode integration. OpenCode only.",
        website: "https://opencode.ai/mobile",
        status: "Trial",
        technology: "Rust · Rune (desktop)",
        github: "https://github.com/anomalyco/opencode-rune",
      },
      {
        name: "Herdr Desktop + Mobile",
        description:
          "Native multi-harness workspace with persistent sessions and direct SSH to herdr-core. Mobile source code remains unverified.",
        website: "https://herdr.dev/mobile/",
        status: "Trial",
        technology: "Rust · GPUI (desktop)",
        github: "https://github.com/herdrdev/herdr-app",
      },
      {
        name: "T3 Code Desktop + Mobile",
        description:
          "Actively developed multi-harness workspace with modern conversations and remote sessions. Headless backend can run on Dell without Electron.",
        website: "https://t3.codes/",
        status: "Trial",
        technology: "Electron · React Native",
        github: "https://github.com/pingdotgg/t3code",
      },
      {
        name: "Zed",
        description:
          "Native editor with integrated AI, SSH development and external agents through ACP. No mobile client.",
        website: "https://zed.dev/docs/ai/external-agents",
        status: "Trial",
        technology: "Rust · GPUI",
        github: "https://github.com/zed-industries/zed",
      },
      {
        name: "Delta",
        description:
          "Integrated coding harness and collaborative workspace. Synced threads and remote dispatch depend on Delta's servers.",
        website: "https://delta.dev/docs/privacy-and-security/data-storage",
        status: "Trial",
        technology: "Rust · GPUI",
      },
      {
        name: "Rex",
        description:
          "Native terminal and agent orchestration environment. Linux server available; Linux desktop and first-party Android pending.",
        website: "https://www.superlogical.com/rex/download",
        status: "Blocked",
        technology: "Native · libghostty",
      },
      {
        name: "Ghostex",
        description:
          "Native desktop and mobile agent interface. Remote session handoff with Dell remains unverified.",
        website: "https://ghostex.dev/docs/",
        status: "Open",
        technology: "Rust · GPUI (desktop)",
        github: "https://github.com/maddada/Ghostex",
      },
      {
        name: "Orbit Pi",
        description: "Native local Pi workbench. Cross-device handoff remains unverified.",
        website: "https://orbitpi.app/",
        status: "Open",
        technology: "Rust · GPUI",
        github: "https://github.com/imrj05/orbit",
      },
      {
        name: "Pi GPUI",
        description:
          "Native desktop interface for Pi. Smaller ecosystem and no verified mobile handoff.",
        website: "https://pi-gpui.dev/linux/",
        status: "Reference",
        technology: "Rust · GPUI",
        github: "https://github.com/bytesbay/pi-gpui",
      },
      {
        name: "Heeler",
        description:
          "Native iPhone and iPad SSH companion for Herdr, Rex and tmux. No Android client.",
        website: "https://heelerapp.com/",
        status: "Reference",
        technology: "Swift",
        github: "https://github.com/ZingerLittleBee/Heeler",
      },
      {
        name: "Moshi",
        description: "Third-party mobile terminal with agent-aware workflows and Rex integration.",
        website: "https://getmoshi.app/docs/rex",
        status: "Reference",
      },
      {
        name: "Herdr TUI",
        description:
          "Terminal multiplexer with a separate runtime from Herdr Desktop and its official mobile application.",
        website: "https://herdr.dev/tui/docs/",
        status: "Reference",
        technology: "Rust",
        github: "https://github.com/herdrdev/herdr",
      },
      {
        name: "ConnectBot",
        description:
          "Android SSH terminal for direct server access without a dedicated agent interface.",
        website: "https://connectbot.org/",
        status: "Reference",
        technology: "Kotlin",
        github: "https://github.com/connectbot/connectbot",
      },
      {
        name: "Paseo",
        description:
          "Self-hostable multi-harness workspace. Electron desktop and considerable overlap with T3 Code.",
        website: "https://paseo.sh/",
        status: "Declined",
        technology: "TypeScript · Electron · Expo",
        github: "https://github.com/getpaseo/paseo",
      },
      {
        name: "Orca",
        description:
          "Electron desktop and substantial overlap with Zed and personal assistant infrastructure.",
        website: "https://orca.dev/",
        status: "Declined",
        technology: "TypeScript · Electron",
        github: "https://github.com/stablyai/orca",
      },
      {
        name: "Paradev",
        description: "Electron desktop, experimental Linux support and paid mobile access.",
        website: "https://paradev.com/",
        status: "Declined",
        technology: "TypeScript · Electron",
        github: "https://github.com/ParadevAI/Paradev",
      },
      {
        name: "Happier",
        description: "Insufficient differentiation from T3 Code for the current workflow.",
        website: "https://happier.dev/",
        status: "Declined",
        github: "https://github.com/happier-dev/happier",
      },
      {
        name: "Padu",
        description:
          "Native GPUI agent workspace. Small contributor base and early development stage.",
        website: "https://padu.dev/",
        status: "Declined",
        technology: "Rust · GPUI",
        github: "https://github.com/wisnuwiry/padu",
      },
      {
        name: "Waku (Coding)",
        description: "Native coding interface with limited development activity and maturity.",
        website: "https://github.com/egoist/waku",
        status: "Declined",
        technology: "Rust · GPUI",
        github: "https://github.com/egoist/waku",
      },
      {
        name: "Agent Orchestrator",
        description:
          "Commercial restrictions and fleet orchestration beyond the solo workflow requirements.",
        website: "https://orchestrator.inc/",
        status: "Declined",
        github: "https://github.com/OrchestratorInc/agent-orchestrator",
      },
    ],
  },
  {
    id: "assistants",
    title: "Assistants",
    icon: "orbit",
    items: [
      // Selected
      {
        name: "Hermes Agent",
        description:
          "Primary runtime for EVE. Persistent memory, self-improving skills, MCP, scheduled tasks, voice, computer use and messaging. Desktop and mobile experience remain areas for improvement.",
        website: "https://hermesagent.com/",
        status: "Selected",
        technology: "Python · TypeScript · React · Electron",
        github: "https://github.com/NousResearch/hermes-agent",
      },

      // Candidates: independent personal agents
      {
        name: "OpenClaw",
        description:
          "Primary independent alternative to Hermes. Extensive skills, memory, automation, messaging integrations and cross-platform companion applications. Compare capabilities, security and resource usage.",
        website: "https://openclaw.ai/",
        status: "Trial",
        technology: "TypeScript · Node.js · Swift · Kotlin",
        github: "https://github.com/openclaw/openclaw",
      },
      {
        name: "OpenHuman",
        description:
          "Rust-based personal agent with context compression, memory, skills, research and connected applications. Attractive desktop interface. Investigate hosted memory dependencies, subscription authentication and mobile availability.",
        website: "https://tinyhumans.ai/openhuman",
        status: "Trial",
        technology: "Rust · Tauri · TypeScript · React",
        github: "https://github.com/tinyhumansai/openhuman",
      },
      {
        name: "OpenMausBot",
        description:
          "Self-hostable multi-engine personal assistant workspace with independent bots, computers, memory, routines and remote access. Supports Hermes and OpenCode through ACP. External agents retain their own permissions. Open-core licensing.",
        website: "https://www.mausbot.com/",
        status: "Trial",
        technology: "TypeScript · Node.js · React · Electron · ACP",
        github: "https://github.com/milind-soni/OpenMausBot",
      },
      {
        name: "Rakazo",
        description:
          "Self-hostable personal assistant platform with persistent bots, independent memory, routines, sandboxed computers and desktop, web and mobile clients. Compare resource requirements, isolation and hosted dependencies.",
        website: "https://rakazo.com/",
        status: "Trial",
        technology: "TypeScript · React · Electron · React Native · Expo",
        github: "https://github.com/elie222/rakazo",
      },

      // Candidates: conversational workspaces
      {
        name: "LobeHub",
        description:
          "Modern conversational and multi-agent workspace with projects, memory, skills, knowledge bases, MCP and cross-platform clients. Official external Hermes integration, but Hermes retains its own memory and workspace. Verify subscription access and self-hosted licensing.",
        website: "https://lobehub.com/",
        status: "Trial",
        technology: "TypeScript · Next.js · React · PostgreSQL · Electron",
        github: "https://github.com/lobehub/lobehub",
      },
      {
        name: "Open WebUI",
        description:
          "Mature self-hosted conversational platform with project folders, folder-scoped memory, skills, web research, knowledge bases, MCP and multi-user permissions. Strong candidate for household AI access.",
        website: "https://openwebui.com/",
        status: "Trial",
        technology: "Python · FastAPI · TypeScript · Svelte",
        github: "https://github.com/open-webui/open-webui",
      },
      {
        name: "LibreChat",
        description:
          "Self-hosted ChatGPT alternative with projects, user memory, agents, skills, MCP, artifacts, web research and scheduled chats. Compare project-memory isolation, authentication and mobile experience.",
        website: "https://librechat.ai/",
        status: "Trial",
        technology: "JavaScript · TypeScript · Node.js · React · MongoDB",
        github: "https://github.com/LibreChat-AI/LibreChat",
      },

      // Candidates: general-purpose work
      {
        name: "OpenWork",
        description:
          "OpenCode-powered general-purpose workspace with local file execution, reusable skills, MCP and folder-based projects. Potentially shares infrastructure and providers with the coding workflow. Compare suitability for everyday conversations and research.",
        website: "https://openworklabs.com/",
        status: "Trial",
        technology: "TypeScript · React · Electron · OpenCode",
        github: "https://github.com/different-ai/openwork",
      },

      // Later
      {
        name: "Buzz",
        description:
          "Block's self-hostable human-agent collaboration platform. Rust relay, Nostr identities and signed events, channels, workflows, canvases and ACP agent integration. Interesting long-term communication infrastructure rather than an immediate personal assistant replacement.",
        website: "https://github.com/block/buzz",
        status: "Watch",
        technology: "Rust · Nostr · Tauri · React · Flutter · ACP",
        github: "https://github.com/block/buzz",
      },
      {
        name: "Nod",
        description:
          "Personal agent from n8n Labs, powered by Pi, with dedicated computers, browser automation, memory, skills, connected applications and approval-based execution. Revisit for advanced personal automation.",
        website: "https://nod.n8n.io/",
        status: "Watch",
        technology: "TypeScript · Node.js · Fastify · React · PostgreSQL · Electron · Pi",
        github: "https://github.com/n8n-io/nod",
      },

      // Deferred
      {
        name: "Rowboats",
        description:
          "Collaborative AI workspace with persistent agents, personal knowledge, shared conversations, documents and whiteboards. Mobile client currently focuses on collaborative Spaces. Revisit if shared agent workspaces become necessary.",
        website: "https://www.rowboatlabs.com/",
        status: "Deferred",
        technology: "TypeScript · React · Electron",
        github: "https://github.com/rowboatlabs/rowboat",
      },
      {
        name: "AnythingLLM",
        description:
          "Local-first AI workspace with document retrieval, workspace-scoped memory, agent tools and desktop and mobile clients. Revisit for university research or personal knowledge management if the selected assistant is insufficient.",
        website: "https://anythingllm.com/",
        status: "Deferred",
        technology: "JavaScript · TypeScript · Node.js · React · Electron",
        github: "https://github.com/Mintplex-Labs/anything-llm",
      },

      // Reference
      {
        name: "ChatGPT",
        description:
          "Reference for general-purpose AI, conversational UX, projects, research, persistent memory, interactive responses, voice and cross-platform applications.",
        website: "https://chatgpt.com/",
        status: "Reference",
        technology: "Proprietary",
      },

      // Declined
      {
        name: "Oh My Hermes (OMH)",
        description:
          "Hermes extension with advanced orchestration, scoped memory, model routing and a Tauri desktop client. Attractive interface, but insufficient added value to justify another layer over Hermes.",
        website: "https://omher.app/",
        status: "Declined",
        technology: "Python · Rust · Tauri",
        github: "https://github.com/rlaope/oh-my-hermes",
      },
      {
        name: "Ekko Studio",
        description:
          "Multi-runtime workspace integrating Hermes, Ekko Agent, external agents and visual workflows. Attractive interface, but additional complexity is not justified.",
        website: "https://ekkostudio.xyz/",
        status: "Declined",
        technology: "TypeScript · Vue · Koa · Electron",
        github: "https://github.com/EKKOLearnAI/ekko-studio",
      },
      {
        name: "Cherry Studio",
        description:
          "Comprehensive conversational AI workspace with agents, knowledge bases, skills, MCP and research. Substantial overlap with LobeHub, LibreChat and Open WebUI.",
        website: "https://cherryai.com/",
        status: "Declined",
        technology: "TypeScript · React · Electron · React Native",
        github: "https://github.com/CherryHQ/cherry-studio",
      },
    ],
  },
  {
    id: "research",
    title: "Search & memory",
    icon: "book",
    items: [
      {
        name: "Hindsight Knowledge Banks",
        description:
          "Trial with university material, including PDF pages and lecture timestamps. Preserve original documents locally.",
        website: "https://hindsight.ai/oss/developer/knowledge-banks",
        status: "Trial",
        github: "https://github.com/hindsightai/hindsight",
      },
      {
        name: "Khoj",
        description:
          "Personal knowledge assistant for document retrieval, semantic search and question answering.",
        website: "https://khoj.dev/",
        status: "Open",
        technology: "Python",
        github: "https://github.com/khoj-ai/khoj",
      },
      {
        name: "Onyx",
        description:
          "Search and retrieval across shared documents and connected applications. Verify access controls.",
        website: "https://www.onyx.app/",
        status: "Open",
        technology: "Python · TypeScript",
        github: "https://github.com/onyx-dot-app/onyx",
      },
      {
        name: "RAGFlow",
        description:
          "Document understanding and advanced retrieval. Consider if simpler retrieval systems are insufficient.",
        website: "https://ragflow.io/",
        status: "Open",
        technology: "Python",
        github: "https://github.com/infiniflow/ragflow",
      },
      {
        name: "Open Notebook",
        description:
          "Self-hosted study and research workspace. Evaluate document handling and export capabilities.",
        website: "https://www.open-notebook.ai/",
        status: "Open",
        github: "https://github.com/lfnovo/open-notebook",
      },
      {
        name: "NotebookLM",
        description:
          "Hosted reference for document-grounded research and interactive study experiences.",
        website: "https://notebooklm.google.com/",
        status: "Reference",
      },
      {
        name: "Mem0",
        description:
          "Persistent AI memory infrastructure. Add only if the selected assistant has a measurable memory limitation.",
        website: "https://mem0.ai/",
        status: "Open",
        technology: "Python",
        github: "https://github.com/mem0ai/mem0",
      },
      {
        name: "Letta",
        description:
          "Persistent agent runtime with explicit memory management and long-running agent state.",
        website: "https://www.letta.com/",
        status: "Open",
        technology: "Python",
        github: "https://github.com/letta-ai/letta",
      },
      {
        name: "Graphiti",
        description:
          "Temporal knowledge graphs for relationships, historical context and evolving personal information.",
        website: "https://help.getzep.com/graphiti",
        status: "Open",
        technology: "Python",
        github: "https://github.com/getzep/graphiti",
      },
      {
        name: "Zep",
        description:
          "Managed context and memory platform. Compare with Graphiti and evaluate hosting and data ownership.",
        website: "https://www.getzep.com/",
        status: "Open",
      },
      {
        name: "MemOS",
        description:
          "Memory infrastructure for AI agents. Evaluate integration, ownership, portability and export.",
        website: "https://memos.openmem.net/",
        status: "Open",
        technology: "Python",
        github: "https://github.com/MemTensor/MemOS",
      },
      {
        name: "HippoRAG",
        description:
          "Research reference for knowledge-graph-assisted retrieval and associative memory.",
        website: "https://arxiv.org/abs/2405.14831",
        status: "Reference",
        technology: "Python",
        github: "https://github.com/OSU-NLP-Group/HippoRAG",
      },
      {
        name: "LightRAG",
        description:
          "Graph-enhanced retrieval. Benchmark against representative Arabic and English library material.",
        website: "https://arxiv.org/abs/2410.05779",
        status: "Open",
        technology: "Python",
        github: "https://github.com/HKUDS/LightRAG",
      },
      {
        name: "multilingual-e5-small",
        description:
          "Compact multilingual embedding model. Evaluate Arabic retrieval quality and local inference requirements.",
        website: "https://huggingface.co/intfloat/multilingual-e5-small",
        status: "Reference",
        technology: "Embedding model",
      },
      {
        name: "Qdrant",
        description:
          "Dedicated vector database. Deploy only if the selected application requires independent vector storage.",
        website: "https://qdrant.tech/",
        status: "Open",
        technology: "Rust",
        github: "https://github.com/qdrant/qdrant",
      },
      {
        name: "PostgreSQL + pgvector",
        description:
          "Vector search within PostgreSQL. Prefer when the existing database and workload justify it.",
        website: "https://github.com/pgvector/pgvector",
        status: "Open",
        technology: "SQL · C",
        github: "https://github.com/pgvector/pgvector",
      },
      {
        name: "sqlite-vec",
        description:
          "Embedded vector search for lightweight, local-first memory and retrieval systems.",
        website: "https://github.com/asg017/sqlite-vec",
        status: "Open",
        technology: "C",
        github: "https://github.com/asg017/sqlite-vec",
      },
      {
        name: "SearXNG",
        description:
          "Self-hostable metasearch engine. Evaluate coverage, reliability, Arabic results and maintenance.",
        website: "https://docs.searxng.org/",
        status: "Open",
        technology: "Python",
        github: "https://github.com/searxng/searxng",
      },
      {
        name: "Tavily",
        description:
          "Managed search and extraction API. Compare research quality, cost and external data exposure.",
        website: "https://tavily.com/",
        status: "Open",
      },
      {
        name: "Exa",
        description:
          "Semantic web search and content retrieval. Evaluate research quality and pricing.",
        website: "https://exa.ai/",
        status: "Open",
      },
      {
        name: "Brave Search API",
        description:
          "Independent web search API. Evaluate Arabic coverage, result quality and cost.",
        website: "https://brave.com/search/api/",
        status: "Open",
      },
      {
        name: "Crawl4AI",
        description:
          "Open-source web crawling and extraction infrastructure for agent research workflows.",
        website: "https://docs.crawl4ai.com/",
        status: "Open",
        technology: "Python",
        github: "https://github.com/unclecode/crawl4ai",
      },
      {
        name: "Firecrawl",
        description:
          "Structured web extraction and crawling. Compare hosted and self-hosted deployment options.",
        website: "https://firecrawl.dev/",
        status: "Open",
        technology: "TypeScript",
        github: "https://github.com/firecrawl/firecrawl",
      },
      {
        name: "Docling",
        description:
          "Structured document conversion. Test Arabic and English PDFs, tables and complex layouts.",
        website: "https://docling-project.github.io/docling/",
        status: "Open",
        technology: "Python",
        github: "https://github.com/docling-project/docling",
      },
      {
        name: "Marker",
        description:
          "PDF conversion and document extraction. Evaluate output quality, compute requirements and licensing.",
        website: "https://www.datalab.to/",
        status: "Open",
        technology: "Python",
        github: "https://github.com/datalab-to/marker",
      },
      {
        name: "OCRmyPDF",
        description:
          "Create searchable PDF archives while retaining original document appearance. Evaluate Arabic OCR.",
        website: "https://ocrmypdf.readthedocs.io/",
        status: "Open",
        technology: "Python",
        github: "https://github.com/ocrmypdf/OCRmyPDF",
      },
      {
        name: "Tesseract OCR",
        description: "Baseline OCR engine for scanned documents and multilingual text extraction.",
        website: "https://tesseract-ocr.github.io/",
        status: "Open",
        technology: "C++",
        github: "https://github.com/tesseract-ocr/tesseract",
      },
      {
        name: "PaddleOCR",
        description:
          "Advanced OCR and document understanding. Benchmark against the same Arabic and English scans.",
        website: "https://www.paddleocr.com/",
        status: "Open",
        technology: "Python",
        github: "https://github.com/PaddlePaddle/PaddleOCR",
      },
      {
        name: "Paperless-ngx",
        description:
          "Self-hosted document archive with indexing, OCR, organization and permissions.",
        website: "https://docs.paperless-ngx.com/",
        status: "Open",
        technology: "Python · TypeScript",
        github: "https://github.com/paperless-ngx/paperless-ngx",
      },
    ],
  },
];
