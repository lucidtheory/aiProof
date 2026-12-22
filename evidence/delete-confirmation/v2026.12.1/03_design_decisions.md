# Design Decisions — Delete Collection Confirmation

## Composition over creation

The component composes the existing design-system primitives `Modal` and `Button`
rather than building a new dialog. Decision rationale: dialog semantics (focus trap,
Escape handling, focus restoration, `aria-modal`) already existed in `Modal` and had
their own test coverage. The reuse decision table mapping every spec requirement to
existing components is in the agentWorkflow repository at `workflow/reuse_table.md`
(full/partial/none verdicts, compose/extend/wrap/create strategies). Verdict for the
dialog shell: **compose**. No new dependencies were added.

## Initial focus on Cancel

Focus opens on the Cancel button, never the destructive control, per the W3C APG
dialog pattern guidance for destructive actions and the in-house pattern doc. An
attempt to pin this with `autoFocus` was made during implementation and **reverted**
because it broke focus restoration (it focused before Modal's effect captured the
restore target). The final mechanism is DOM order: Cancel is the first focusable
element, pinned by test AC6. Recorded because it demonstrates a real correction loop,
not a clean fiction.

## `aria-disabled` rather than `disabled` during flight

The self-review (finding R3) exposed that disabling both buttons during the busy
state left zero enabled focusable elements inside the dialog, allowing keyboard focus
to escape to the page behind it — a real defect the original test plan had
rationalised away as a "justified omission". Resolution required two coordinated
changes: the design-system `Modal` focus-trap selector now excludes `:disabled`
elements (a shared-code change outside the task's declared scope — stop condition S4
fired, escalated to the human, approved as decision E1), and the component uses
`aria-disabled` with inert handlers so buttons stay focusable but non-operational.
Both halves were necessary; either alone was insufficient. This is the strongest
evidence in the pack that the oversight process functions.

## Oversight level: human in the loop

The build workflow operated at **human in the loop**: agents proposed (plan,
implementation, fixes), a named human approved before effect (plan approval gate,
escalation decisions, merge). The runtime feature itself is deterministic UI with no
model in the loop — no runtime AI oversight level applies. Rationale for not using
human-on-the-loop for the build: first implementation of a destructive-action surface,
no prior benchmark data on agent reliability for this codebase. Reassessment after
five comparable changes is an open item.

## Fallback design

If the component fails to operate (script error, unsupported environment), deletion
must not silently proceed. Fallbacks, in order: (1) the destructive affordance is
inert when the dialog fails to mount — no accidental path to deletion; (2) a typed
confirmation interstitial (user types the collection name) is the designated
degraded-experience fallback, not yet built — open item OI-04; (3) server-side
idempotency on the delete endpoint is a caller obligation documented in the
component contract. Fallbacks (1) and (3) exist today; (2) is honestly open.

## Model and tool choices

| Role | Tool/model | Rationale |
|------|-----------|-----------|
| Implementer | Devin (SWE-2.1) | Full-context agent for the bounded implementation task |
| Accessibility critic | claude-haiku-4-5 | Deliberately a *different model family weight* and separate role — cheap, fast, sufficient for critique against explicit criteria; cost ~$0.05 total for two critic passes plus self-review |
| Fresh-context self-reviewer | claude-haiku-4-5, separate session | Saw only the diff and checklist, never the implementation conversation — the point is independence of context |
| Human gate | Esdras | Plan approval, escalations E1/E2, merge decision |

Version pinning note: build-time models are recorded per-change in the build record.
There is no runtime model dependency to pin.
