# Build evidence — verbatim copies from the source repository

These files are byte-for-byte copies of the workflow artefacts in
`github.com/lucidtheory/agentWorkflow` at merge commit `36b0ddf` (directory
`workflow/`). They are copied here so the evidence pack is self-contained: every
verification reference in `06_build_record.csv` resolves inside this pack without
traversing to the source repository. The originals remain the controlled versions;
these copies are evidence snapshots as of the merge.

- `contract.md` — the workflow contract the agents operated under (6 stop conditions, evidence requirements)
- `plan.md` — the human-approved implementation plan (typed API, state enumeration, keyboard table)
- `escalations.md` — the E1/E2 escalation record referenced in `08_approvals.md`
- `reuse_table.md` — requirement-to-component reuse mapping R1-R6
- `context_brief.md` — grounding brief with per-item source citations
- `test_plan.md` — the approved test plan with the state-by-action matrix
