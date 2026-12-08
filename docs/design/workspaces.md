# Coding, research and teaching workspaces

Owns specialist workflows and compute requirements. Different people may use
different applications and agents while sharing permitted infrastructure.

## Coding environments

Ash wants real coding/programming capability; it does not have to run through
Hermes. Coding agents, editors, terminals and repository hosting are separate
choices. T3 Code and other coding environments are examples to investigate,
not selected products.

| Arrangement                             | Useful when                                                      | Tradeoff                                           |
| --------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------- |
| Project tools on a trusted host account | Familiar personal work with light isolation needs                | Closely coupled to the machine and account         |
| Project containers                      | Projects need different dependencies and reproducible setup      | Shared kernel; mounts and credentials still matter |
| Persistent development VM               | Independent OS, broad development authority, many evolving tools | RAM/storage and another guest to maintain          |
| Disposable task environment             | Autonomous experiments or untrusted changes                      | Work must be exported/reviewed before cleanup      |

Provisional option: a persistent development workspace, potentially a VM, with
project environments or containers inside it and disposable spaces when useful.
This is not a selected VM count or a claim the Dell can run every workload at once.

Preserve normal Git repositories, uncommitted/unpushed work and unique outputs.
Project-owned Nix/devenv environments can be used independently of the server
OS. Separate worktrees help parallel edits but not permissions. SSH/editor
compatibility must be checked against the actual clients. Reconnectable sessions
help continuity; they do not back up work.

Self-hosted Git, CI, Forgejo, Zellij and Mosh are retained ideas. A local mirror
does not preserve unsaved or uncommitted work; untrusted CI jobs should be
evaluated as code execution, not only as background services.

## Research library

Father's need includes a large evolving Arabic/English collection of PDFs,
books and web sources, with OCR, databases, search and analysis. Specialist bots
such as legal and business are ideas. OpenClaw was a random example, not a choice.

Separate these parts before choosing the application stack:

| Part            | What it needs to preserve or provide                                                           |
| --------------- | ---------------------------------------------------------------------------------------------- |
| Source library  | Originals, ownership/access, origin, edition/date and source identifiers                       |
| Extraction/OCR  | Text, page mapping, tables/layout where needed, processing version and quality                 |
| Human work      | Notes, annotations, corrections, citations and curated conclusions                             |
| Retrieval       | Metadata/full-text search; semantic/vector search if useful on real tasks                      |
| Analysis        | Reproducible queries, notebooks/scripts, inputs and resulting reports                          |
| Specialist bots | Different instructions/tools/source scopes without fragmenting the authoritative corpus        |
| Review          | Find the underlying passage/page and distinguish source evidence from generated interpretation |

PostgreSQL/pgvector are interests to evaluate, not a selected database design.
A vector index alone does not define the library, OCR, permissions or research UX.
Arabic scanned pages, diacritics, columns and mixed-language documents need real
samples. Corpus size, existing organization, licenses and citation needs remain open.

An acquisition → originals → extraction → search → review → archive/delete flow
is a useful candidate. Preserve annotations and source provenance independently
of replaceable indexes where practical. [Portability](data-and-portability.md) owns the
replacement plan; [storage](../operations/storage-and-maintenance.md) owns recovery copies.

## Teaching

Another household member needs teaching-related support. Discover the actual
subject, learner age, source material and outputs before selecting an app.
Potential tasks include lesson preparation, worksheets, explanations and
assessment material; these are prompts for discussion, not stated requirements.
Student data and material-sharing permissions need their own consideration.

## Resource sharing and future compute

Measure representative work before choosing model sizes, GPU purchases, OCR
concurrency or the number of simultaneous VMs/bots. Keep persistent personal
state separate from large disposable build/index output.

Additional inference/storage workers can be introduced later without making the
TV or basic services depend on an absent laptop. The earlier MacBook M4 and
RTX 5060 laptop suggestions are unconfirmed resources. No device participation,
local model performance or distributed-compute platform is assumed.
