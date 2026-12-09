# Working in HomeLab

## Edit the workspace

- Start with Git status. Preserve unrelated work. Use the
  [README's file map](README.md#edit) to find the owning data file. Update it
  instead of maintaining parallel plans in `docs/`.
- Keep `index.html` runnable over `file://`. Use plain JS data and keep rendering
  in `assets/`; no package install, build, fetch-on-open, or backend. Keep stable
  IDs for links and tasks.
- Run `node scripts/check.cjs` and `git diff --check`. Open `index.html`
  directly in a browser to exercise changed views.
- Commit verified changes when they form a useful unit. Group related work and
  use `type: subject` messages (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`).
  Leave unrelated edits out. Don't push unless asked.

## Planning and writing

- Separate reported inventory, direct checks, proposals, and choices. For
  changing product claims, cite dated primary sources. Don't infer account
  access, installations, or hardware from old plans.
- Write the fact or decision directly, without narrating who said it. Keep
  inventories to useful specs.
- Record durable preferences and decisions in the owning data file as they
  come up. Skip passing remarks and don't duplicate them in other pages.
- Prefer local data, export, and replaceable providers. A subscription may be
  useful without becoming part of the core workflow.
- At the start of planning, check `notes` and `next` in `data/project.js`.
  Maintain them as agent records: mark completed tasks and add the next useful
  one if missing. The dashboard's Up next and Next steps show only open
  discussion or action items, not the notes or completed-task log.
- Keep Stack to the shortlist and key tradeoffs. Separate harnesses, apps,
  and subscriptions. Keep researched tools in the Catalog, including undecided
  and declined entries. Record a decline reason only when one was established.
  Coding cards reference Catalog entries; keep long research discussion in the thread.
- EVE needs broad control of its own desktop. Keep household credentials,
  coding credentials, and host recovery separate from that authority.

## Boundaries and checks

- This is a planning workspace, not a deployment repo. Read-only machine
  inventory is fine when asked. Installs, configuration changes, live account
  access, migrations, purchases, and disk changes need separate authorization.
- Keep secrets, family files, private network details, and raw reports out of
  Git.
