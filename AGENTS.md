# Working in HomeLab

## Edit the workspace

- Start with Git status. Preserve unrelated work. Use the
  [README's file map](README.md#edit) to find the owning data file. Update it
  instead of maintaining parallel plans in `docs/`.
- Keep `index.html` runnable over `file://`. Use plain JS data and keep rendering
  in `assets/`; no package install, build, fetch-on-open, or backend. Preserve
  IDs used by links and saved checkmarks unless their meaning changes.
- Run `node scripts/check.cjs` and `git diff --check`. Open `index.html`
  directly in a browser to exercise changed views.

## Plan with Ash

- Separate reported inventory, direct checks, proposals, and choices. For
  changing product claims, cite dated primary sources. Don't infer account
  access, installations, or hardware from old plans.
- Lead with the next decision and its tradeoff. Ask one or two questions and
  record confirmed answers. Don't re-open settled questions without new evidence.
- EVE needs broad control of its own desktop. Keep household credentials,
  coding credentials, and host recovery separate from that authority.

## Boundaries and checks

- This is a planning workspace, not a deployment repo. Read-only machine
  inventory is fine when asked. Installs, configuration changes, live account
  access, migrations, purchases, and disk changes need separate authorization.
- Keep secrets, family files, private network details, and raw reports out of
  Git. Commit only when authorized; permission to commit is not permission to push.
