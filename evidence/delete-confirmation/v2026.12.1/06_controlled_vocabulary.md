# AI Authorship Controlled Vocabulary

The `ai_involvement` column of `06_build_record.csv` uses only labels from this
controlled vocabulary. Free-text descriptions of AI involvement are not auditable;
enumerated labels make questions like "how many Class B changes were agent generated
last quarter" answerable in one query.

| Label | Definition | Review implication |
|-------|-----------|--------------------|
| `human_authored` | No model output in the final artefact | Normal path |
| `ai_assisted_completion` | Inline autocomplete accepted; human typed the structure | Normal path |
| `ai_drafted_human_revised` | Model produced a first draft; human materially changed it | Standard review |
| `agent_generated_then_edited` | An autonomous or semi-autonomous agent produced the change set; human reviewed and edited | Structured review protocol, evidence bundle required |
| `agent_generated_unmodified` | Merged exactly as produced | **Stricter path mandatory** — unmodified merges are where automation complacency concentrates |

## Usage in this pack

- `agent_generated_then_edited` — 3 of 4 rows: the implementation, the S4 fix, and
  the merge. Human edits and gate decisions are recorded per row.
- `ai_drafted_human_revised` — 1 row: the documentation audit pass, where the human
  redirected corrections (cost figure, reuse-table completeness) before accepting.
- `agent_generated_unmodified` — zero rows, deliberately. Nothing in this delivery
  was merged without human review and edit. If a future change carries this label,
  the stricter review path applies and this file is the reference for why.
