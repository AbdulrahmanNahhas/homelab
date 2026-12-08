# HomeLab

One workspace for my PC server, laptop, household services, and EVE experiments.

**Open [`index.html`](index.html) directly in a browser**. No install, build,
backend, or live machine connection. Use **Devices** for inventory, **Projects**
for decisions, **Stack review** for research, **Subscriptions** for models and
limits, **Tools** for the catalog, and **Notes** for preferences.
**Next steps** tracks what’s next, later, or done
from the repo. Only the theme is saved in the browser.

## Edit

- [`data/project.js`](data/project.js) — devices, projects, notes, and checklist.
- [`data/review.js`](data/review.js) — dated evidence and comparisons.
- [`data/subscriptions.js`](data/subscriptions.js) — public model and usage snapshots.
- [`data/tools.js`](data/tools.js) — searchable catalog. **Baseline** = prior
  planning choice or current working setup; **Trial** = evaluate next;
  **Watch** = track with a reason; **Open** = undecided;
  **Idea** = capability or reference; **Deferred** = not needed now.
- [Reference notes](docs/README.md) — prior rationale and sources, not a second plan.

Run `node scripts/check.cjs` to check the data and page assets, then open
`index.html` directly in a browser to exercise the changed view.
