# Incident Readiness Note — Delete Collection Confirmation

## Scenario: silent requirement drift ships to production

The most plausible AI-shaped failure for this feature: a future agent refactoring
"cleans up" what looks like redundant code — the second dismissal-protection layer
(the in-component busy guard, or the Modal gate). Because the two layers are
redundant for the user-visible contract, **the test suite passes** (this exact
behaviour is documented: mutations M3 and M6 survive). The defect reaches
production invisible to every automated gate. Weeks later a browser or dependency
update subtly changes event ordering, the remaining single layer no longer covers
the gap, and users can dismiss the dialog mid-deletion. Users believe collections
were not deleted while the server completes the deletion.

This scenario is chosen because the mutation experiment already proved the
mechanism is real — it is not hypothetical.

## Detection source

Primary: metric 3 from the operations spec — duplicate/dismissal telemetry anomaly
(dismissal-attempt events during flight suddenly followed by dialog-closed events,
which the design says should be impossible). Secondary: user reports through
support ("my collection disappeared after I pressed Escape"). Tertiary: the drill
— this scenario is a game-day candidate precisely because real detection is weak
until telemetry exists (OI-03).

## Containment

1. Disable the deletion path behind the feature flag: the destructive affordance
   becomes inert product-wide within minutes. Users cannot delete collections
   until the fix ships — acceptable because deletion is a rare, non-urgent action.
2. No hot-fix before evidence preservation: snapshot the component version,
   interaction logs for the exposure window, and the diff that introduced the
   single-layer state.

## Blast radius assessment

Run the runtime blast radius query (09_operations/monitoring.md) for the window
between the refactoring merge and containment, filtering `outcome IN
('dismissed_attempt_during_flight', 'confirmed')`. Every affected user receives
a correction-of-record review: server logs determine whether the deletion
completed for each case.

## Correction of record

Deletion is irreversible by design, so correction means restoration, not
annotation. Procedure: for each affected user, restore the collection from the
most recent backup snapshot; where backup restoration is partial, a named human
(product owner) decides the user communication; the incident record lists every
restored and every unrestorable collection with the decision and the decider.
No silent fixes.

## Regression test added afterwards

A test that removes the refactoring camouflage: mutation testing becomes part of
CI for this component with the explicit rule that single-layer survival of M3/M6
must be *re-affirmed by a named human on every dependency upgrade of Modal or the
browser-support matrix*, converting an invisible latent defect into a scheduled
human decision. Plus a direct test asserting both protective layers exist
(structural test — normally an anti-pattern, justified here precisely because the
behavioural suite provably cannot distinguish single-layer states).

## Preserved evidence requirement

Traces/logs for the exposure window, the refactoring diff and its agent session
(which model, which prompt version — exactly why the build record carries
tool_and_version), the review record of whoever approved the refactoring, and the
restore decisions. The review record matters because this incident type is an
oversight failure as much as a code failure: the diff looked like safe cleanup and
a fluent agent rationale would encourage rubber-stamping.
