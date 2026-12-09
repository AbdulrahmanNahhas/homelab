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
- [`data/tools.js`](data/tools.js) — Stack tabs and tool records. Update a tool here once
  to change its description, status, and links wherever it appears. In a tab that shows
  a shortlist, `Trial`, `Blocked`, and `Selected` tools are featured in catalog order.
- [`data/lab.js`](data/lab.js) — EVE, Dell, and Memory & study plans and sources.
- [`data/infrastructure.js`](data/infrastructure.js) — Home and Systems lists, searchable only in Lab.
- [`data/subscriptions.js`](data/subscriptions.js) — public model and usage snapshots.
- [Reference notes](docs/README.md) — prior rationale and sources, not a second plan.

For tool records, `Trial` displays as **Candidate**, and `Watch` and `Deferred`
as **Later**. Give Stack entries a website or GitHub link. Leave the reason empty
on a declined entry if none was recorded.

Run `node scripts/check.cjs` to check the data and page assets, then open
`index.html` directly in a browser to exercise the changed view.
