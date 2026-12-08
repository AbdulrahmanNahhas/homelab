# Access, authority and privacy

Owns identity, credentials, agent authority, private reachability, DNS/TLS and
external data flows. These are proposals to discuss, not a deployed policy.
The desired AI experience lives in [companion](../design/companion.md).

## Identity and authority

### People and identities

Distinguish a person, device, application account, agent identity, and server
administrator. A person can use several bots; a shared bot can receive requests
from several people. Neither automatically gives everyone the same data access.

The selected family concept gives each person private server-side bots and
multiple authenticated clients. Its endpoint/profile mapping and acceptance
requirements are owned by [family access](../design/experience.md#family-access-the-missing-connection).
Each device sign-in reaches that owner's environment; private network access
does not grant another owner's identity. Device/session revocation should not
delete the owner's server history. Recovery, administrative access and relatives'
invitations need explicit rules rather than a shared administrator password.

| Identity question                                         | Why it matters                                                                       |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| What is personal versus shared for each household member? | Chat history, research sources, photos, files and calendar may have different owners |
| Which account does a service action use?                  | Playing media and editing another person's private files need different authority    |
| Is a specialist bot private or family-visible?            | Legal/business research and teaching material may have separate access needs         |
| What can relatives access later?                          | Household-network membership alone is not a content-sharing policy                   |
| Who can recover accounts if Ash is unavailable?           | Avoid an unusable system when the primary operator is absent                         |

Per-app accounts and central SSO are alternatives. Compare actual mobile/API
client support before choosing an identity layer. A proxy login can have
different behavior from application-native authorization. MFA and recovery
should be assessed for the actual accounts, especially administration.

### Authority and isolation

Broad access can mean several things. Discuss each explicitly rather than
treating “its own computer” as either automatic root or no server control.

| Capability             | Practical scope to define                                                |
| ---------------------- | ------------------------------------------------------------------------ |
| Agent-owned account    | Browser sessions, downloads, working files and apps                      |
| Family service actions | Which user's photos/files, calendar entries or playback sessions?        |
| Development execution  | Project repositories, dependencies, credentials and background processes |
| Service management     | Start/stop/update which services and modify which configuration?         |
| OS administration      | Root, storage, network policy, other accounts, credentials and backups   |

Ash wants extensive authority. Root access would also give extensive access to
the host's data and credentials, and host admin credentials reduce the value
of putting the agent in a VM. Possible designs include a privileged personal
machine, scoped service adapters with a separate admin path, or broad reviewed
administration. No precise permissions or approval policy is selected.

Keep a human stop, recovery and direct-administration path in the design.
Proposal: test the intended boundaries with noncritical accounts/data before
entrusting valuable state. Approval, if used, should correspond to the actual
action and have defined retry/expiry behavior.

Packaging is not the whole boundary: read-only mounts still disclose data,
network access can reach other services, and tools/plugins inherit effective
permissions. Persistent personal agents and disposable experiments may need
different treatment. See [architecture](../design/platform-and-layout.md#isolation-is-separate-from-packaging).

### Credentials

Separate application/service credentials, browser sessions, agent-owned logins,
and infrastructure recovery keys. Discuss where each lives, who can use it,
how it expires, and how it is restored or revoked.

SOPS/age integrations, password managers and the agent's vault are options for
different roles, not interchangeable products. No secret tool is selected.
Nix-based deployments need plaintext secrets kept out of the Nix store;
other deployments also need safe runtime delivery and restrictive access.

In this repository, store only credential identifiers and design decisions.
Do not store values, browser profiles, private keys, or signed-in sessions.

### Privacy and external inference

Track the whole data path: user → interface/channel → agent/tools → model →
logs/history → storage/backups. Local service hosting does not establish local
inference, and encrypted messaging transport does not settle bot/model privacy.

For each workload, decide whether originals, screenshots, extracted text,
queries, embeddings and generated outputs may reach external services. Local
models are a possible future route, not a guarantee of accuracy, isolation or
offline operation for every tool.

Research indexes, traces and chat history can contain sensitive information.
Define retention, deletion/access-change propagation and source-level
permissions. Retrieved documents and web pages are untrusted input; action
authority should come from tools and identity, not instructions found in them.

### Failure cases worth designing for

Accidental destructive action; compromised app/plugin; lost device; leaked
session; broken migration; shared-screen exposure; ransomware; unavailable
administrator; and a bot acting for the wrong household member. Responses
depend on the chosen scope. Recovery copies beyond an agent's deletion authority
are an option even when that agent has broad control of the live machine.

## Connectivity and private services

### Experience to design

Family members should be able to reach useful services conveniently, with
possible access for relatives later. Whether this starts LAN-only, includes
remote devices, or needs public sharing remains open. No VPN, domain, DNS
server, certificate method or exposed port has been selected.

### Access options

| Approach                                   | Useful when                                                | Questions                                                               |
| ------------------------------------------ | ---------------------------------------------------------- | ----------------------------------------------------------------------- |
| LAN-only first                             | Most early use is at home                                  | How are guests and IoT devices separated?                               |
| Plain WireGuard                            | Endpoint reachability and device enrollment are manageable | Public IPv4/IPv6, CGNAT, router access, roaming and DNS?                |
| Tailscale or another overlay               | Easier enrollment/connectivity is valuable                 | Acceptable coordination/relay dependencies, users and policy?           |
| Self-hosted coordination such as Headscale | Control of coordination is important                       | Supported features, upgrades, client compatibility and operator effort? |
| Reachable relay/hub                        | Home cannot receive needed connections                     | Cost, trust, routing and maintenance?                                   |

These are comparison directions, not freshly verified service feature matrices.
Check upstream support before selecting. CGNAT alone does not settle the route;
usable IPv6, ISP options and overlays may change it. Persistent keepalives keep
NAT mappings alive; they do not create arbitrary public reachability.

### Facts to collect later

Router control and local DNS support; public addressing/CGNAT/IPv6; upload
bandwidth; client networks; overlapping subnets; guest/IoT separation; an owned
domain if any; and device enrollment/revocation requirements. No private
network inventory or credentials belong in this public-facing design text.

### Names and HTTPS

| Choice                              | Benefit                                              | Cost                                                               |
| ----------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------ |
| Internal names under `home.arpa`    | No owned domain required                             | Local DNS and certificate trust setup                              |
| Private names under an owned domain | Public trust can be available through DNS validation | Domain renewal, DNS provider and certificate metadata              |
| Internal CA                         | Certificate issuance under local control             | Every relevant client must trust it; actual native apps need tests |
| Public CA with DNS-01               | Certificate validation need not expose the apps      | DNS API integration and credentials                                |

Proxy candidates include Caddy and Traefik. Decide trust and clients alongside
the proxy; automatic issuance does not solve every trust problem. `.local`
is associated with multicast DNS, so choose ordinary service naming deliberately.
DNS validation and certificate issuance do not enforce firewall policy.

Router DNS may be sufficient. Technitium or another resolver is an option if a
real need appears. Account for encrypted client DNS and outage fallback before
making the experimental host essential to the household's internet access.

### Network policy to discuss

Distinguish family app access, administrator access, database/backend traffic,
agent egress and optional workers. A private VPN is not universal permission.
One device identity per enrolled device can support independent revocation.
WireGuard routing/AllowedIPs is not a destination-port authorization policy.

VMs and containers do not automatically block an agent from other networked
services. Inspect published ports and IPv4/IPv6 listeners when implementing.
Remote-control or browser debugging endpoints also need deliberate exposure.

### Future evidence

Real device onboarding; allowed and denied connections; private DNS/TLS on
phones; lost-device revocation; external-network use if needed; internet-outage
behavior; and reboot without depending on the TV's interactive login.
No network tests have been run by this project.
