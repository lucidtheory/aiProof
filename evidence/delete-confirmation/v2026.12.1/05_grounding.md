# Grounding and Citation Policy — Delete Collection Confirmation

## Policy

Every behavioural claim about what this feature must do must trace to a controlled
source. Sources are tiered:

| Tier | Examples in this project | Permitted use |
|------|--------------------------|---------------|
| Tier 1, controlled | SPEC-DELETE-CONFIRM v1.2 (product spec, owner-approved) | Any behavioural claim, including acceptance criteria |
| Tier 2, governed internal | A11Y-DIALOG-PATTERN v1.0 (in-house accessibility pattern doc), design-system source code | Implementation guidance, interaction patterns |
| Tier 3, informal | Conversation context, review comments | Orientation only — never the basis of a shipped behaviour |
| Tier 4, external | W3C ARIA Authoring Practices Guide (dialog pattern) | General technique only; must be flagged as external in any citation |

A usable citation has five parts. A bare link or file name is not a citation:

1. **Document identity** — stable id, not a path that renames
2. **Version or revision** — the approved version in force at time of use
3. **Locator** — section or line range precise enough to check in seconds
4. **Retrieval timestamp** — when the content was fetched
5. **Content digest** — sha256 of the exact chunk text used, so later edits are detectable

Rule for this feature: if a behavioural claim cannot be supported by Tier 1 or
Tier 2, the implementer must refuse and escalate rather than improvise. This rule
fired once in practice — see the S4 escalation below.

## Worked example of a fully formed regulated citation

This is a real citation, verifiable against the source repository. The claim it
supports is: *"during the delete operation the dialog must not be dismissible —
no Escape, no scrim click, no control interaction."*

```json
{
  "doc_id": "SPEC-DELETE-CONFIRM",
  "version": "1.2",
  "locator": "docs/spec-delete-confirm.md, requirement R4 (lines 14-16)",
  "retrieved_at": "2026-12-21T20:52:00-06:00",
  "chunk_sha256": "c5a0eb92f29641bea5e753bf862f64e8b1c6ee0ee4f6285508349ce2f80ccbed",
  "authority": "approved",
  "tier": 1,
  "source_repo": "github.com/lucidtheory/agentWorkflow",
  "source_commit": "14ae3eb",
  "verbatim_chunk": "- R4. The confirm action is asynchronous (a network delete). While it is in\n  flight the dialog shows progress and MUST NOT be dismissible — no Escape, no\n  scrim click, no control interaction."
}
```

Verification instructions for a reviewer: check out the source repository at commit
`14ae3eb`, take lines 14-16 of `docs/spec-delete-confirm.md` exactly as written
(three lines, UTF-8, no trailing newline — identical to `verbatim_chunk` above),
compute `sha256` of that text — the digest above must match. Alternatively, hash the
`verbatim_chunk` string embedded here directly; the same digest must result. If the spec is later
edited, the digest stops matching, which is precisely what the digest exists to
detect. The full-document digest at time of use was
`8539626feb2d54004851165cb0a8350e58097796b36644f3a89179d1093a3ea4`.

A second real citation, supporting the keyboard-interaction and focus-management
decisions: `{ "doc_id": "A11Y-DIALOG-PATTERN", "version": "1.0", "locator":
"docs/a11y-dialog-pattern.md, full document", "retrieved_at":
"2026-12-21T20:52:00-06:00", "doc_sha256":
"432d61a08673b8e1d5e23a17c7ecd6a96ae49178fb4d22c602f4099fd7b4ffe1", "tier": 2 }`.

## How citations were enforced in practice

The implementation was grounded before coding began: the context brief
(`workflow/context_brief.md` in the source repo) lists the spec excerpt, reuse
candidates, design tokens, and the accessibility pattern, each with its source. The
accessibility critic received only these approved sources plus the implementation —
never informal context — so its findings evaluate the artefact against controlled
material. Two escalation events demonstrate the boundary working:

- **S4 stop condition**: the fix for the focus-escape defect required editing
  design-system `Modal` code outside the declared scope. The agent stopped and
  escalated rather than improvising; the human approved a scoped exception (E1)
  with a regression test. This is the citation/scope discipline producing evidence,
  not just existing on paper.
- **F4 critic escalation**: the critic asked whether users get enough feedback that
  Escape is inert during the busy state — a judgement call no document answers.
  Escalated to the human (decision E2: accept the status-text signal as sufficient).
  Where the sources are silent, the correct behaviour is a recorded human decision.

## Citation drift

Known exposure: if SPEC-DELETE-CONFIRM moves to v1.3 (e.g. permanence copy changes),
the implementation and its tests pin the v1.2 wording. No automated drift watcher
exists — the reverse index from document to dependents is currently this file plus
the build record. Recorded as open item OI-02 with a lightweight design: a CI check
comparing the spec digest above against the digest in the repository, failing when
they diverge.
