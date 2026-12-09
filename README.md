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

Stack and Lab use the same named fields. Put a short role, tradeoff, or decision
reason in `description`. Stack entries need `website` or `github`; for a declined
entry without a recorded reason, omit `description`. Omit optional fields rather
than leaving empty placeholders.

```js
{
  name: "Example tool",
  description: "Candidate for a local coding workflow.",
  website: "https://example.org/",
  status: "Trial",
  technology: "Rust",
  notes: "Compare local session export and offline use before adopting.",
  checked: "2026-12-08",
  sources: [{ label: "Export documentation", url: "https://example.org/export" }],
},
```

`notes`, `checked`, and `sources` appear under **Research details** when present.
Notes are searchable. Use `checked` only for an actual check, and add dated
primary sources for product claims that can change. Omit `status` for undecided
entries. `Trial` displays as **Candidate**, and `Watch` and `Deferred` as **Later**.

Run `node scripts/check.cjs` to check the data and page assets, then open
`index.html` directly in a browser to exercise the changed view.
