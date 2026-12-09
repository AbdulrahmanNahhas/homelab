# HomeLab

One workspace for my PC server, laptop, household services, and EVE experiments.

**Open [`index.html`](index.html) directly in a browser**. No install, build,
backend, or live machine connection. Use **Devices** for inventory, **Projects**
for priorities, **Stack** for recommendations and the tool catalog, and
**Subscriptions** for models and limits. **Next steps** is the discussion and
action agenda. The theme and desktop sidebar preference are saved in the browser.

## Edit

- [`data/project.js`](data/project.js) — devices, projects, agent notes, and tasks.
- [`data/review.js`](data/review.js) — dated evidence, comparisons, and Coding shortlist order.
- [`data/subscriptions.js`](data/subscriptions.js) — public model and usage snapshots.
- [`data/tools.js`](data/tools.js) — catalog and decision status, including tools shown
  on the Coding shortlist. `Trial` displays as **Candidate**; `Watch` and `Deferred`
  display as **Later**. For `Declined`, leave the reason empty if none was recorded.
- [Reference notes](docs/README.md) — prior rationale and sources, not a second plan.

Run `node scripts/check.cjs` to check the data and page assets, then open
`index.html` directly in a browser to exercise the changed view.
