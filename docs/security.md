# Security and identity

## Threat model

Protect against mistakes as well as attackers.

| Event | Main risk | Proposed response |
| --- | --- | --- |
| Accidental deletion or bad migration | Data loss | Independent versioned backup and tested restore |
| Compromised application | Exposure of its data and reachable services | Narrow identity, mounts, secrets, ports, and resource limits |
| Lost phone or laptop | Continued access through stored credentials | Per-device revocation and account/session recovery |
| Malicious package, document, or agent task | Host execution or data exfiltration | Isolation, network restrictions, scoped credentials |
| Host compromise or ransomware | All online writable state and backups at risk | Recovery copy beyond the host's deletion authority |
| Theft or physical loss | Loss/exposure of host and local backups | Encryption decision, independent offsite recovery |
| Administrator unavailable | Family lockout or unmaintained services | Minimal recovery instructions and an agreed recovery contact |

Not promised: safe hostile multi-tenancy on one host, resistance to a compromised
host administrator, or high availability.

## People, devices, and services

These are distinct identities:

- **Person:** owns content and receives application permissions.
- **Device:** holds a remote-access identity and can be revoked.
- **Service:** receives only the data and credentials required for its job.
- **Administrator:** manages infrastructure through a separate privileged path.
- **Agent task:** receives short-lived, task-specific capabilities.

Family, Research, and Developer are not authentication roles by themselves.
One person can participate in multiple domains without those domains sharing
all data or credentials.

## Initial authentication direction

Use per-person application accounts where available. Do not introduce a central
identity provider before confirming app and native-client support.

SSO can simplify onboarding, but adds a critical dependency and does not make
every app's authorization model equivalent. A generic proxy login may break
mobile clients, WebSockets, API clients, or background synchronization.

Maintain an explicit administrator recovery path. Add MFA where supported and
appropriate, especially for administrative or externally reachable accounts.

## Proposed access boundaries

| Identity | Allowed by default | Denied by default |
| --- | --- | --- |
| Family member | Their apps and explicitly shared collections | Host administration, other private libraries, research/project secrets |
| Research workload | Approved sources and its own derived outputs | Family originals, unrelated research projects, host credentials |
| Trusted developer | Their workspace and approved project resources | Broad access to family data through convenience mounts |
| Agent task | One disposable workspace and explicit tool capabilities | Host root, home directory, VPN keys, backup repositories, container-control socket |
| Backup service | Reads required state and writes designated backup destination | Unnecessary app administration and unrelated credentials |

A backup service may need broad read permissions. That makes it sensitive:
separate its role from ordinary applications and restrict deletion authority
at the destination where possible.

## Secrets

SOPS + age, likely integrated through a NixOS-compatible mechanism such as
sops-nix, is proposed. The exact integration and recovery process remain open.

- Commit only encrypted secret payloads where appropriate; never plaintext keys.
- Keep plaintext secrets out of Nix expressions, derivation inputs, generated
  world-readable configuration, command arguments, logs, and screenshots.
- Treat the Nix store as unsuitable for plaintext secret material.
- Deliver runtime secrets with restrictive ownership and permissions.
- Use separate credentials per application, database role, integration, and backup purpose.
- Define rotation and revocation, not just initial encryption.
- Keep independently recoverable age identities and backup passwords.

Encrypted Git content still needs access control, and the repository's metadata
can remain sensitive. Never document actual secret values in the service catalog.

## Workload isolation

Follow the [runtime decision rule](architecture.md#isolation-is-separate-from-packaging).
For containers, review non-root execution, capabilities, seccomp, writable paths,
network reachability, device access, and resource limits as a set.

Do not mount the host root, all of a user's home, SSH agent sockets, or a
container-control socket into ordinary workloads. Do not use privileged mode
as a routine fix for compatibility.

A read-only filesystem mount prevents writes through that mount; it does not
prevent reading and sending private data elsewhere. Outbound access needs its
own policy.

Agents should not receive long-lived GitHub, cloud, or deployment credentials.
Any dependency download, external model call, or repository push crosses an
external trust boundary and needs a deliberate policy.

## Logs, indexes, and AI

Logs and search indexes can expose filenames, photo metadata, source text,
queries, credentials, and family activity.

- Redact secrets and avoid storing complete tool inputs/outputs by default.
- Set retention and access policy for logs and assistant history.
- Enforce source permissions when indexing and querying.
- Propagate deletion and access changes to indexes and caches.
- Do not make a shared assistant a way to enumerate private documents.
- Treat retrieved text and tool results as untrusted content, never as authority.

See [the assistant permission design](dashboard-and-assistant.md#assistant-permission-model).

## Security review gate

Before accepting a service, review its exposure, identity, data mounts,
credentials, backup method, recovery path, update behavior, and outbound
connections. “Only on the LAN” is not a substitute for this review.
