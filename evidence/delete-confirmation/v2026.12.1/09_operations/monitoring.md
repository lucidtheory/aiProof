# Operations — Monitoring, Oversight, Fallback, Blast Radius

**Status honesty note:** the feature is built and verified but not yet deployed.
Metrics below are specified with thresholds; the runtime ones are unexercised
(declared as limitation OI-03). The build-process metrics have real baselines
from the delivery that produced this pack.

## Oversight level

Build: **human in the loop** — agents propose, a named human approves before effect
(plan gate, escalation decisions, merge). Runtime: deterministic UI, no model in
the decision path; no runtime oversight level applies. Moving the build process
toward human-on-the-loop for comparable low-risk changes is a future decision
requiring evidence — see open items.

## Monitored metrics and alert thresholds

Runtime (designed):

| # | Metric | Why it degrades silently | Alert threshold |
|---|--------|--------------------------|-----------------|
| 1 | Delete-operation failure rate (dialog error state shown) | Server or network regression surfaces first as user-facing errors | >2% of confirmed deletions over 15 min |
| 2 | Dismissal-attempt rate during flight (Escape/scrim presses while busy) | UX confusion signal; spikes mean the busy state is not understood | >30% of dialogs over 1 day |
| 3 | Duplicate-activation attempts blocked by the guard | Guard hits indicate double-click behaviour; disappearance of the guard in a refactor shows here first as zero events followed by duplicate server calls | Sustained zero events for 7 days while delete volume is nonzero (investigate, not page) |
| 4 | New serious/critical axe violations on the delete flow per release | Accessibility regressions are silent in every other metric | Any violation >0 — blocks release |
| 5 | Cancel-vs-confirm ratio by input modality (keyboard vs pointer) | Keyboard-specific breakage shows as keyboard abandonment before any error fires | Keyboard cancel rate deviation >50% relative week-over-week |

Build-process (AI quality, real baselines from this delivery):

| # | Metric | Baseline | Alert threshold |
|---|--------|----------|-----------------|
| 6 | Change-request/rejection rate on agent-produced units | High for first implementation (10 critic findings + 10 self-review findings on one component) | Approaching zero across 5 consecutive changes — means review stopped functioning, not that quality perfected |
| 7 | Mutation-detection effectiveness at user-reachable boundary | 7/7 this delivery | Any user-reachable mutation surviving undiagnosed |

## Fallback path

1. Primary: the composed design-system dialog (this feature).
2. Degraded: typed-confirmation interstitial — user types the collection name to
   unlock deletion. **Not yet built — honest open item OI-04.**
3. Backstop, existing today: the destructive affordance is inert if the dialog
   fails to mount (no accidental deletion path), and server-side idempotency is a
   documented caller obligation, so a client failure cannot silently delete.
4. Exercise cadence once deployed: fallback path tested in staging each release.

## Blast radius query

For an incident affecting this feature — e.g. a defect in the dismissal guard
discovered after release — the defining question is who was exposed. Requires
per-interaction storage of component version, spec version, and outcome. Query
against the interaction store:

```sql
SELECT interaction_id, user_id, surface, created_at, outcome
FROM delete_confirm_interactions
WHERE created_at BETWEEN :defect_introduced_at AND :contained_at
  AND component_version = :affected_version
  AND outcome IN ('confirmed', 'dismissed_attempt_during_flight', 'error');
```

For the **AI-build** blast radius — the recall scenario where a defect is
discovered in a tool or model version (the reason `tool_and_version` is in the
audit schema): which changes did that configuration produce?

```sql
SELECT change_id, requirement_ref, human_reviewer, verification_refs
FROM build_record
WHERE tool_and_version LIKE '%claude-haiku-4-5%'
  AND timestamp BETWEEN :window_start AND :window_end;
```

For this pack the answer is enumerable without a database: every change in
`06_build_record.csv` — four rows — used the same toolchain, so a tool recall
invalidates exactly this feature's un-reviewed-as-unmodified portions. The
compensating fact: nothing was merged unmodified; every row passed human gates.
