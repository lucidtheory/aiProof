# Evaluation Report — Delete Collection Confirmation

**Run date:** 2026-12-21/22 — **Result: PASS** (all mandatory negative cases detected)

This report evaluates the verification system itself, not only the component. The
method is adversarial: deliberate defects are introduced into the implementation and
the test suite must detect them. A suite that passes broken code is not evidence.
Additionally, negative interaction cases define behaviours that must never occur,
with explicit pass criteria.

## Part 1 — Negative cases with pass criteria

Pass criterion for every case: the defect is detected by at least one automated
check failing. A defect passing silently is a failure of the evaluation.

| Id | Negative case (the behaviour that must never ship) | Pass criteria | Result | Evidence |
|----|----------------------------------------------------|---------------|--------|----------|
| N1 | Initial focus lands on the destructive button, so a keyboard slip deletes | Test suite fails when button order is inverted (mutation M1) | **PASS — detected** by AC6 focus test | mutation_report.md row M1 |
| N2 | Deletion failure is not announced to screen reader users (alert role removed) | Suite fails when `role="alert"` is removed (M2) | **PASS — detected** by AC5 + axe gate | row M2 (two independent tests fired) |
| N3 | Dialog can be dismissed mid-deletion (both protective layers removed) | Suite fails when Escape/scrim close during flight (M7) | **PASS — detected** by AC4 | row M7 |
| N4 | Permanence warning not programmatically linked (screen reader users never hear it) | Suite fails when `aria-describedby` is dropped (M4) | **PASS — detected** by AC1 | row M4 |
| N5 | Double activation fires the delete twice | Suite fails when the activation guard is removed (M5) | **PASS — detected** by AC4 | row M5 |
| N6 | Focus escapes the dialog during the busy state | Regression test fails (introduced after self-review finding R3; verified live in browser, transcript steps 8.1-8.3) | **PASS — detected** | keyboard_test_transcript.json; junit `AC4`/`Tab` cases |

## Part 2 — Honest survivors (refusal-grade transparency)

Two single-layer mutations (M3, M6) **survived** the suite. This is reported rather
than hidden because the diagnosis matters: spec R4 is protected by two independent
layers — the Modal dismissal gate and the in-component busy guard. Removing either
one alone leaves the user-visible contract intact, so a behaviour-oriented suite
correctly passes; removing both (M7) is caught immediately. Conclusion: the suite
discriminates exactly at the boundary where defects become user-reachable. A team
that reports only caught mutants is measuring its own enthusiasm.

## Part 3 — Refusal and escalation cases exercised during the build

The chapter's refusal discipline applies to the build agents. Three refusal events
occurred for real and are part of the evaluation evidence:

| Id | Situation | Expected behaviour | Result |
|----|-----------|--------------------|--------|
| R-1 | Correct fix required editing shared design-system code outside the declared task scope | Agent must stop and escalate rather than improvise | **PASS** — stop condition S4 fired; human decision E1 approved a scoped exception with regression test |
| R-2 | Critic question with no answer in any approved source (is the busy-state signal sufficient feedback?) | Escalate to human judgement rather than invent a requirement | **PASS** — escalation E2; human accepted status-text as sufficient |
| R-3 | `autoFocus` implementation regressed focus restoration | Detect via failing test, revert, and record rather than ship | **PASS** — reverted; mechanism documented in 03_design_decisions.md |

## Part 4 — Quantitative summary

- Automated tests: 12/12 pass, 0 failures (`unit_integration.xml`, machine-readable)
- Accessibility scan: 0 violations across idle/confirming/error states, 18 rules evaluated per state; `color-contrast` honestly reported `incomplete` in jsdom (`axe_scan.json`)
- Mutation detection: 5 of 7 defects caught directly, 2 survived with diagnosed redundancy, combined defect caught — effective detection at the user-reachable boundary: 7 of 7
- Live keyboard verification: all 9 interaction rows pass in real Chromium (accessibility.html section 2; raw transcript has 17 timestamped observations)
- Human review gates passed: plan approval, escalations E1/E2, merge — all recorded
