# HomeLab

One workspace for my PC server, laptop, household services, and EVE experiments.

**Open [`index.html`](index.html) directly in a browser**. No install, build,
backend, or live machine connection. Use **Devices** for inventory, **Projects**
for priorities, **Stack** for coding and its tool catalog, **Lab** for EVE, the
Dell, study, and infrastructure references, and **Subscriptions** for models
and limits. **Next steps** is the discussion and
action agenda. The theme and desktop sidebar preference are saved in the browser.

## Edit

- [`data/project.js`](data/project.js) — devices, projects, agent notes, and tasks.
- [`data/tools.js`](data/tools.js) — Stack tabs and tool records. Set `shortlist: true`
  on a tab to feature its `Trial`, `Blocked`, and `Selected` entries in catalog order.
- [`data/lab.js`](data/lab.js) — EVE, Dell, and Memory & study plans and sources.
- [`data/infrastructure.js`](data/infrastructure.js) — Home and Systems lists, searchable only in Lab.
- [`data/subscriptions.js`](data/subscriptions.js) — public model and usage snapshots.
- [Reference notes](docs/README.md) — prior rationale and sources, not a second plan.

### Tool records

Stack and Lab share the [schema and allowed values](data/catalog-schema.js).
Give each record a unique `id` and keep it stable: tool names link to that
record, and `compatibleHarnesses` references IDs of tools with the `runtime` role.
`description` says what it is; `decisionReason` says why it is selected,
blocked, or declined. Do not invent a reason. Stack entries need `website` or
`github`. Use `status: "Open"` for undecided entries.

```js
{
  id: "example-tool",
  name: "Example tool",
  description: "Local coding workspace.",
  website: "https://example.org/",
  status: "Trial",
  decisionReason: "Compare session export before adopting.",
  roles: ["interface"],
  technology: ["Rust", "GPUI"],
  platforms: { linux: { status: "beta", client: "native" } },
  compatibleHarnesses: ["oh-my-pi"],
  providers: { chatgpt: "via-harness" },
  lastVerified: "2026-12-09",
  sources: ["https://example.org/export"],
},
```

Omit unknown fields rather than assuming `false`. A platform filter includes
available and beta clients, not alpha or planned ones. Subscription filters include
account sign-in (`direct`), a key covered by the plan (`subscription-key`), and
access through a compatible runtime (`via-harness`), but not separately billed
`api-only` access. These are catalog records, not account entitlements or proof
that a combination ran locally. Use `lastVerified` for an actual check of
linked public sources; use `notes` to explain the scope and anything still
untested. `Trial` displays as **Candidate** and `Watch` as **Later**.

Run `node scripts/check.cjs` to check the data and page assets, then open
`index.html` directly in a browser to exercise the changed view. The catalog
also has editor type checking; if TypeScript is already available, run
`tsc -p data/jsconfig.json`. Neither the browser nor the Node check needs it.
