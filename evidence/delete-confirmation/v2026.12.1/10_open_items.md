# Open Items — Honest Limitations

Five limitations in the four-part format: limitation, consequence, current
compensating control, plan with owner and date. A pack with no open items would
be less credible, not more.

## OI-01 — No independent human reviewer

- **Limitation:** both attestations in this pack are from the same person. This is
  a one-person team; the independence control (producer ≠ approver) is nominal.
- **Consequence:** automation complacency can pass undetected — the same person who
  directed the agents reviews their output, and fluency bias applies to everyone.
- **Compensating control now:** the fresh-context self-review is structurally
  independent (separate model session seeing only diff + checklist), escalation
  decisions were made explicitly in writing rather than absorbed, and review
  happened on a different day than generation for parts of the work.
- **Plan:** for any production deployment with real users, a second human reviews
  Class B changes, or a seeded-defect program calibrates the single reviewer.
  Owner: Esdras. Date: before first production release (target 2026-Q1).

## OI-02 — No citation drift watcher

- **Limitation:** if SPEC-DELETE-CONFIRM moves to v1.3, nothing alerts the
  dependents. The implementation pins v1.2 wording in tests.
- **Consequence:** the spec can change while the product continues enforcing the
  old behaviour — silently wrong, with all tests green.
- **Compensating control now:** the spec digest is recorded in 05_grounding.md
  with verification instructions, so drift is detectable manually.
- **Plan:** CI check comparing the recorded digest against the repository digest,
  failing the build on divergence. Owner: Esdras. Date: 2026-01-31.

## OI-03 — Runtime monitoring unexercised

- **Limitation:** the metrics, thresholds, fallback cadence, and blast radius
  query in 09_operations are designed but have never run against production data.
  The feature is not deployed.
- **Consequence:** thresholds are educated guesses; the first real incident would
  be the first test of the detection design.
- **Compensating control now:** the query and metrics are written down and
  reviewed, so deployment starts from a design rather than a blank page; the
  schema requirements (per-interaction version storage) are specified before the
  telemetry exists, which is the correct order.
- **Plan:** instrument telemetry events at deployment; review thresholds after
  two weeks of real traffic; run one game day on the readiness scenario within
  a month of launch. Owner: Esdras. Date: deployment + 30 days, or 2026-03-31 if undeployed by then, whichever comes first.

## OI-04 — Degraded fallback not built

- **Limitation:** the typed-confirmation interstitial (fallback tier 2) does not
  exist. Only the inert-affordance backstop and server idempotency exist today.
- **Consequence:** if the dialog component fails in a user's environment, deletion
  is simply unavailable — safe but a dead end, with no degraded path.
- **Compensating control now:** failure fails safe (no deletion possible), which
  is the correct failure direction for an irreversible action.
- **Plan:** build the typed-confirmation interstitial as a separate small change
  with the same workflow discipline. Owner: Esdras. Date: 2026-Q1, before
  production release.

## OI-05 — Test environment and verification residuals

- **Limitation:** three residuals in the verification evidence itself. (a) The
  junit output contains React `act()` warnings — state updates in tests are not
  all wrapped, meaning render-order assertions could theoretically miss timing
  issues. (b) axe cannot evaluate color-contrast in jsdom, so that rule is
  `incomplete`, not passed. (c) No live screen reader pass (VoiceOver/NVDA) has
  been performed; announcement correctness is inferred from accessibility-tree
  wiring, not heard.
- **Consequence:** small but real probability of a defect class invisible to the
  current evidence: timing-sensitive render bugs, contrast failures, or
  announcement behaviour that correct wiring does not guarantee in a real screen
  reader.
- **Compensating control now:** contrast is constrained by design tokens (single
  source, inspected); announcements are verified against the rendered tree; test
  assertions await settled DOM.
- **Plan:** clean the act() warnings; add a browser-based axe run covering
  color-contrast (the harness in 07_verification/harness already exists for this);
  one VoiceOver pass on the harness before production release. Owner: Esdras.
  Date: 2026-01-31.
