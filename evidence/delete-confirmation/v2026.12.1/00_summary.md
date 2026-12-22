# Delete Collection Confirmation — Evidence Pack Summary

**Audience:** non-engineer reviewer. One page. Pack version v2026.12.1, compiled 2026-12-22.

## What the feature does

Bible Album lets users organise photos into collections. Deleting a collection is
permanent — there is no undo. This feature is the confirmation dialog that stands
between the user and that irreversible action. It names the collection being deleted,
states clearly that the action is permanent, offers a safe Cancel, and while the
deletion is in progress it cannot be dismissed by any means. If the deletion fails,
the dialog explains the failure and lets the user retry or cancel.

## Who uses it

Every Bible Album user who deletes a collection. The users most exposed to harm are
keyboard-only and screen reader users, because a badly built dialog can trap them,
fail to announce itself, or let focus escape to the page behind it while a deletion
is running.

## What could go wrong, and what stops it

The main harms are: a user deletes something by accident because the warning was
unclear or the dangerous button was pre-selected; a user dismisses the dialog
mid-deletion and believes nothing happened while their data is actually being removed;
a keyboard or screen reader user cannot operate or escape the dialog; and a failure
of the deletion itself is invisible. The controls are: the dialog opens with focus on
Cancel rather than Delete, the permanence warning is programmatically attached to the
dialog so screen readers announce it, dismissal is impossible during the operation,
errors are announced through a live alert region, and all of these behaviours are
pinned by automated tests that fail if any of them are removed.

## How AI was used, and where humans decide

AI agents wrote the component, its tests, and most of this verification evidence
(the coding agent Devin, model SWE-2.1; a separate reviewer role using the model
claude-haiku-4-5). Humans decided at three points, all recorded: Esdras approved the
implementation plan before any code was written; Esdras ruled on two escalations the
agents could not resolve themselves, including one that required editing shared
design-system code outside the declared scope; and Esdras performed final review
before merge. Nothing was merged without a named human approval.

## What was tested

Twelve automated tests covering every acceptance criterion pass (machine-readable
results in `07_verification/unit_integration.xml`). Automated accessibility scanning
shows zero violations across all three dialog states. The keyboard behaviour was
additionally verified in a real browser by driving the component with key presses
only: focus stays trapped inside the dialog, Escape is inert while a deletion is in
progress, and focus returns to the trigger afterwards (transcript in
`07_verification/keyboard_test_transcript.json`). Test quality was measured by
deliberately introducing seven defects into the implementation: the suite caught
five outright, and the two survivors were diagnosed as masked by redundant protective
layers rather than test blindness — the combined defect, once reachable by users, is
caught (`07_verification/mutation_report.md`).

## How it is monitored

The feature is not yet deployed to production, so the monitoring design in
`09_operations/` is specified but not yet exercised — this is declared openly in
`10_open_items.md`. The design monitors deletion-failure rate, dismissal-during-flight
attempts, accessibility regressions per release, and the quality of the AI build
process itself (review rejection rates, evaluation scores).

## What remains open

Five honest limitations are recorded in `10_open_items.md`, including: there is no
independent human reviewer because this is a one-person team; the runtime monitoring
is unexercised because nothing is deployed; and colour-contrast scanning is partially
limited by the test environment. Each has a compensating control, an owner, and a date.
