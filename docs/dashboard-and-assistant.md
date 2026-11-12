# Dashboard and assistant

## Separate two products

The **dashboard** helps people use the homelab.
The **assistant** is an optional interface to a bounded set of capabilities.

Neither should be required to recover the server, use an application's own
client, or administer an incident.

## Dashboard progression

| Step | User value | Deliberately absent |
| --- | --- | --- |
| Navigation | Clear service links and simple help | Reimplemented app features, broad API tokens |
| Status | Honest availability and backup freshness summaries | Root shell, raw logs, misleading “everything green” |
| Selected integrations | A few useful cross-service workflows | A universal data copy or universal admin account |
| Personalization | User-specific services and authorized summaries | Private content leaked through shared widgets |

This is a possible progression, not the agreed first release.

Before building, decide:

- Who sees it: administrator, whole family, or different views?
- Is it a landing page, a daily workspace, a TV interface, or an operations console?
- Which one task becomes easier than opening the underlying app?
- Does Arabic/English, RTL, accessibility, or remote-control navigation matter?
- What remains usable if the dashboard backend is down?

A responsive website is the proposed baseline. GPUI, Quickshell, and native
phone applications are separate client choices that should not dictate the
server's core architecture.

## Integration rules

- Prefer documented application APIs over direct database access.
- Use the requesting person's permissions where supported.
- If an app only offers a broad administrator token, do not expose its data
  through a shared widget without an enforceable authorization design.
- Keep server-side credentials out of the browser.
- Use bounded requests, timeouts, pagination, and explicit error states.
- Show the data source and freshness; stale data is not current health.
- Pin/test adapters against supported app versions.
- Do not write directly into application-managed storage to bypass APIs.

For custom applications such as Nahhasio, a stable permission-controlled API
could be valuable. Its actual scope should be derived from user workflows
instead of building a general-purpose automation surface in advance.

## Assistant: start with one bounded use case

Do not begin by ingesting every photo, file, database, and repository.
A first experiment might answer “Which services are failing?” using a small
allowlisted status API, without content retrieval or command execution.

Only add library or research search after identity and source-level access
controls work without the model.

“Read-only” does not mean harmless: reading a private photo, unpublished paper,
or filename can still be a privacy violation.

## Assistant permission model

The model proposes a tool request. A non-model authorization layer checks it.
The tool enforces permissions. The model is never the authority.

```mermaid
sequenceDiagram
    participant User
    participant Assistant
    participant Policy as Authorization layer
    participant Tool as Scoped adapter
    participant App as Application API
    User->>Assistant: Ask a question
    Assistant->>Policy: Propose typed tool call
    Policy->>Policy: Check identity, capability, scope and limits
    Policy->>Tool: Invoke only if authorized
    Tool->>App: Request with scoped credentials
    App-->>Tool: Authorized result
    Tool-->>Assistant: Bounded structured data
    Assistant-->>User: Answer with source and freshness
```

MCP or OpenAPI can describe/invoke tools. Neither automatically supplies the
complete authorization, approval, auditing, or isolation design.

### Tool contract

Each tool needs:

- Stable name and version, typed arguments, bounded structured results.
- Explicit read/write classification and permitted data scope.
- Authentication bound to the requesting user, not a universal assistant account.
- Timeouts, result limits, rate limits, and redaction.
- Defined error behavior and source/freshness metadata.
- Audit events with identity, action, outcome, and limited non-sensitive metadata.
- For writes: an exact action preview and a server-validated approval record.

Approvals must bind the user, operation, target, parameters, and expiry.
A model saying “the user approved” is not approval. A modified operation needs
fresh approval. Retries need idempotency or another explicit duplicate-action policy.

### Proposed capability levels

| Level | Example | Gate |
| --- | --- | --- |
| Status | List approved service health summaries | Authorized user, allowlisted fields |
| Retrieval | Search a user's permitted research sources | Source permissions enforced in search and result fetching |
| Bounded write | Change an approved noncritical preference | Exact preview, approval, audit, validation |
| Administration | Restart a service or alter infrastructure | Deferred; no generic shell or root tool |

High-impact actions such as deleting originals, changing firewall rules,
rotating keys, or pruning backups are not early assistant capabilities.

## Retrieval and model behavior

- Treat documents, metadata, web pages, code, and tool output as untrusted data.
- Do not execute instructions found inside retrieved content.
- Filter by permissions before retrieval; recheck before returning source content.
- Include source links and distinguish evidence from inference.
- Support “not found,” uncertainty, and unavailable services.
- Propagate deletion and permission changes into caches, embeddings, and conversation views.
- Keep user data out of training/fine-tuning by default; retrieval is a separate design.
- Make any external inference opt-in, with explicit data-flow disclosure.

Small quantized models may be sufficient for selected tasks, but no model size,
latency, Arabic quality, or tool reliability has been established.

## Experiment acceptance

Use a small synthetic dataset and test:

1. Correct answers with source/freshness information.
2. Refusal of unauthorized requests and cross-user content access.
3. Safe handling of prompt injection inside retrieved content.
4. No fabricated success when a tool fails or data is stale.
5. No unapproved write or credential disclosure.
6. Acceptable latency and resource use while normal services are active.

The assistant stays optional if it cannot meet these criteria.
