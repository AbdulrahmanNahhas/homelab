# HomeLab

One workspace for my PC server, laptop, household services, and EVE experiments.

**Open [`index.html`](index.html) directly in a browser**. No install, build,
backend, or live machine connection. Use **Devices** for inventory, **Projects**
for decisions, **Stack review** for the current shortlist and sources, **Tools**
for the full catalog, and **Next steps** for the checklist. Theme and checkmarks
are local to the browser if it allows storage.

## Edit

- [`data/project.js`](data/project.js) — devices, projects, and next steps.
- [`data/review.js`](data/review.js) — dated evidence, comparisons, and plan limits.
- [`data/tools.js`](data/tools.js) — searchable catalog. **Baseline** = prior
  planning choice or current working setup; **Trial** = evaluate next;
  **Watch** = track with a reason; **Open** = undecided;
  **Idea** = capability or reference; **Deferred** = not needed now.
- [Reference notes](docs/README.md) — prior rationale and sources, not a second plan.

Run `node scripts/check.cjs` to check the data and page assets, then open
`index.html` directly in a browser to exercise the changed view.
