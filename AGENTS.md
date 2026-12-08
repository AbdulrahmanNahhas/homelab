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
- Commit coherent, verified workspace changes when ready; no per-commit
  confirmation is needed. Leave unrelated edits out. Don't push unless asked.

## Planning and writing

- Separate reported inventory, direct checks, proposals, and choices. For
  changing product claims, cite dated primary sources. Don't infer account
  access, installations, or hardware from old plans.
- Write the fact or decision directly, without narrating who said it. Keep
  inventories to useful specs and put preferences in Notes.
- Record durable preferences and decisions in the owning data file as they
  come up. Skip passing remarks and don't duplicate them in other pages.
- Prefer local data, export, and replaceable providers. A subscription may be
  useful without becoming part of the core workflow.
- On planning updates, mark completed items in `data/project.js` and add the
  next useful task if it isn't already there. Don't reopen settled questions
  without new evidence.
- EVE needs broad control of its own desktop. Keep household credentials,
  coding credentials, and host recovery separate from that authority.

## Boundaries and checks

- This is a planning workspace, not a deployment repo. Read-only machine
  inventory is fine when asked. Installs, configuration changes, live account
  access, migrations, purchases, and disk changes need separate authorization.
- Keep secrets, family files, private network details, and raw reports out of
  Git.
