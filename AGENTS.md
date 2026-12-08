# Working in HomeLab

## Role and scope

Help Ash maintain a concise inventory and discuss what to build. The static
workspace is for planning; it does not operate the machines. Edits here do not
authorize installations, deployments, purchases, live account access, or data
migration. Do not create machine configuration or a development environment
unless the scope changes explicitly.

Start with [the README](README.md) and the relevant workspace data. Consult
[prior notes](docs/README.md) only for the topic being discussed.

## How to collaborate

- Talk with Ash, not only about the files. Explain the main picture, offer
  concrete options and tradeoffs, and make a useful provisional recommendation.
- Ask detailed, relevant questions in small rounds. Use examples and options;
  avoid repeatedly asking broad vision questions or requiring a full survey.
- Continue useful independent research or editing while answers are pending.
- Reflect the answer and its implications before asking the next question.
  Update the owning document as the conversation develops.
- Treat all product and technical choices as revisable. A suggestion, pasted
  proposal, or implementation example is not an accepted decision.
- Do not force one app, agent, model, or UI on every person or workflow. Preserve
  the ability to change tools and grow beyond the initial machine.
- Treat personality, lasting memory, contextual understanding and useful
  learning as central product dimensions. Distinguish these from tools, model
  reasoning capability and visual styling; do not assume that saving skills
  retrains the model or guarantees reliable recall.
- Broad agent autonomy and control of the TV are current user interests.
  Describe their practical authority and recovery implications instead of
  silently replacing them with the earlier read-only-assistant concept.
- The user wants the foundation discussed first, but new needs can change the
  comparison. Do not freeze an OS before understanding the physical display,
  workloads, and hardware constraints that affect it.

## Evidence and decisions

Distinguish user-stated context, ideas, agent recommendations, upstream evidence,
and local verification. Check changing technical claims against primary sources;
record the review date and link beside the claim. A link in the imported catalog
is not proof of capability, availability, licensing, or security.

Keep tool status and rationale in `data/tools.js`. Keep device facts, project
choices and next steps in `data/project.js`. Use the README's status vocabulary.
A planning baseline does not imply deployment. Record the scope, date, reason,
and reconsideration condition for consequential choices.

Ash may explicitly delegate technical choices. The 2026-11-17 request to compare,
choose and document authorizes planning selections within that scope; record
their rationale and remaining tests without asking for redundant confirmation.
It does not authorize installing, deploying, purchasing, or accessing live data.

Do not infer hardware specifications, prior app trials, subscriptions, installed
services, or family access rules from old proposals or other projects. Ash's
reported environment is context, not a machine inspection.

## Document discipline

The [README](README.md#edit) is the active file map. Keep one home for each
fact or decision. The prior notes in `docs/` preserve context and evidence;
don't maintain them as a second plan. Avoid duplicate catalogs, chat
transcripts, empty templates, and new files without a distinct purpose.

When a new answer changes an idea, update the affected text directly rather
than accumulating competing versions. Keep rejected or deferred options with
their reason in the catalog. Git holds editing history; do not retain an old
architecture as the default merely because it appeared first.

Use short introductions, descriptive headings, small tables for comparisons,
and navigable sections in long files. No fabricated original proposal or source
review: those reference files were absent from the initial checkout.

## Editing and checks

Start with Git status and preserve unrelated work. Keep private credentials,
browser profiles, family documents, and session data out of the repository.
Project discussion of broad agent access does not grant this editing session
access to live machines or accounts.

Check whitespace, local links, catalog preservation, and consistent statuses.
For workspace changes, open `index.html` directly in a browser and exercise
the affected interactions. Keep the site dependency-free.
Report edits, research, unverified claims, and remaining questions separately.
Commit or push only when asked.
