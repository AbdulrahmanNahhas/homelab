// Shared vocabulary and editor types. This is a classic script, not a build input.
const toolStatuses = /** @type {const} */ ({
  Selected: ["Selected", "green"],
  Trial: ["Candidate", "blue"],
  Blocked: ["Blocked", "amber"],
  Open: ["Undecided", "neutral"],
  Watch: ["Later", "violet"],
  Deferred: ["Deferred", "violet"],
  Reference: ["Reference", "violet"],
  Declined: ["Declined", "red"],
});

const toolRoles = /** @type {const} */ (["runtime", "interface", "orchestrator", "editor", "service", "extension"]);
const toolPlatforms = /** @type {const} */ ({
  linux: "Linux", macos: "macOS", windows: "Windows", ios: "iOS",
  android: "Android", web: "Web", headless: "Headless",
});
const toolAvailability = /** @type {const} */ (["available", "beta", "alpha", "planned", "unsupported", "unknown"]);
const toolClients = /** @type {const} */ (["native", "electron", "webview", "web", "terminal", "headless"]);
const toolAuth = /** @type {const} */ ({
  direct: "Account sign-in",
  "subscription-key": "Plan API key",
  "via-harness": "Via harness",
  "api-only": "Separate API billing",
  unsupported: "Unsupported",
  unknown: "Unknown",
});
const toolProviders = /** @type {const} */ ({
  chatgpt: "ChatGPT", opencodeGo: "OpenCode Go", claude: "Claude", grok: "Grok",
});
const toolHosting = /** @type {const} */ ({
  local: "Local use", runtime: "Self-hosted runtime", frontend: "Self-hosted frontend",
  sync: "Self-hosted sync", managedCloud: "Managed cloud",
});
const toolConnectivity = /** @type {const} */ ({
  ssh: "SSH", direct: "Direct connection", selfHostedRelay: "Self-hosted relay", vendorRelay: "Vendor relay",
});

/** @typedef {keyof typeof toolStatuses} ToolStatus */
/** @typedef {typeof toolRoles[number]} ToolRole */
/** @typedef {keyof typeof toolPlatforms} ToolPlatform */
/** @typedef {{status: typeof toolAvailability[number], client?: typeof toolClients[number]}} ToolPlatformSupport */
/** @typedef {keyof typeof toolAuth} ToolAuthentication */
/**
 * @typedef {object} CatalogTool
 * @property {string} id
 * @property {string} name
 * @property {string} [description]
 * @property {string} [website]
 * @property {string} [github]
 * @property {ToolStatus} status
 * @property {string} [decisionReason]
 * @property {ToolRole[]} [roles]
 * @property {string[]} [technology]
 * @property {string[]} [protocols]
 * @property {string} [license]
 * @property {Partial<Record<keyof typeof toolHosting, boolean>>} [hosting]
 * @property {Partial<Record<ToolPlatform, ToolPlatformSupport>>} [platforms]
 * @property {string[]} [compatibleHarnesses]
 * @property {Partial<Record<keyof typeof toolProviders, ToolAuthentication>>} [providers]
 * @property {boolean} [localModels]
 * @property {Partial<Record<keyof typeof toolConnectivity, boolean>>} [connectivity]
 * @property {string} [notes]
 * @property {string[]} [sources]
 * @property {string} [lastVerified]
 */
/**
 * @typedef {object} ToolCategory
 * @property {string} id
 * @property {string} title
 * @property {string} icon
 * @property {string} [tab] Short title used by Lab.
 * @property {boolean} [shortlist]
 * @property {CatalogTool[]} items
 */

Object.assign(window, {
  HOMELAB_CATALOG: {
    statuses: toolStatuses,
    roles: toolRoles,
    platforms: toolPlatforms,
    availability: toolAvailability,
    clients: toolClients,
    auth: toolAuth,
    providers: toolProviders,
    hosting: toolHosting,
    connectivity: toolConnectivity,
  },
});
