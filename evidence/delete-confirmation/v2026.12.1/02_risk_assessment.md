# Risk Assessment — Delete Collection Confirmation

## Risk classification statement

**Classification: Class B — regulated surface, non-decisional.**

Justification. The feature does not influence a clinical decision, a diagnosis,
a dose, a payment amount, or an eligibility determination, which would make it
Class A. It is not cosmetic or internal, which would make it Class C: it is the
control surface for an irreversible destruction of user data, a harm with data
protection implications (loss of user content is a availability/integrity concern
even where erasure rights are not in play), and it sits on an accessibility-critical
path — a destructive flow that keyboard and screen reader users must be able to
complete or safely abandon. Under the A/B/C scheme this matches Class B exactly:
non-decisional but consequential, requiring full build and verification evidence
with lighter design evidence. If the product roadmap ever applies this dialog to
regulated content categories (e.g. deletion cascades affecting shared or published
data), the classification must be revisited.

## Hazard log

| Id | Hazard | Harm | Control | Verification |
|----|--------|------|---------|--------------|
| H-01 | Accidental activation of the destructive button (mis-tap, keyboard slip) | Irreversible loss of a user's collection | Initial focus lands on Cancel, never on Delete; Delete is never the default action | AC6 family tests; keyboard transcript step 2, 5 |
| H-02 | Dialog dismissed while deletion in flight; user believes nothing happened | Data deleted while user believes it was not; confusion, support burden, loss of trust | Escape, scrim click, and control interaction all inert during flight (SPEC-DELETE-CONFIRM R4) | AC4 test; mutation M7 caught; keyboard transcript steps 7-8 |
| H-03 | Warning not perceived by screen reader users | Uninformed consent to irreversible action | `aria-describedby` wires permanence copy to dialog; dialog named by title | AC1, AC7 tests; mutation M4 caught; axe scan |
| H-04 | Failure of the delete is silent | User believes deletion succeeded when it did not | Error state with `role="alert"`, retry or cancel both available | AC5 test; mutation M2 caught |
| H-05 | Focus escapes dialog during busy state | Keyboard user stranded outside dialog mid-operation | Modal focus-trap selector excludes `:disabled`; busy buttons use `aria-disabled` so they remain focusable-but-inert | Regression test added under escalation E1; keyboard transcript step 8 |
| H-06 | Double activation fires delete twice | Race conditions, duplicate server operations | Guard: repeated activations during flight are ignored | AC3 test |
| H-07 | AI-generated implementation satisfies the letter but not the intent of the spec | Any of the above despite green-looking tests | Separate critic model review, fresh-context self-review, human approval gates, mutation testing of the suite itself | Full critic loop + self-review records in build record refs |

## Residual risk

Accepted and recorded: after a successful deletion the calling page may remove the
trigger element from the DOM, so focus restoration has no target (finding F9 in the
critic loop). Mitigated by a documented caller contract; full resolution requires a
design-system-level focus fallback — recorded as open item OI-05.

**Residual risk accepted by:** Esdras, product owner, 2026-12-21 (escalation decisions E1/E2)
