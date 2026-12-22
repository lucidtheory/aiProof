# Dashboard Snapshot — 2026-12-22

Snapshot of current health values for the feature, combining exercised and
designed-but-unexercised metrics. In continuous operation this page is generated
from live telemetry; here it is honestly hand-compiled once and marked as such.

| Metric | Current value | Source | Status |
|--------|--------------|--------|--------|
| Automated test pass rate | 12/12, 0 failures | unit_integration.xml 2026-12-22 | exercised, green |
| axe violations (serious/critical) | 0 across 3 states | axe_scan.json | exercised, green |
| Mutation detection at user-reachable boundary | 7/7 | mutation_report.md | exercised, green |
| Live keyboard pass | 9/9 behaviours correct in real Chromium | keyboard_test_transcript.json | exercised, green |
| Delete failure rate | n/a — not deployed | — | unexercised |
| Dismissal-attempt rate during flight | n/a — not deployed | — | unexercised |
| Open incidents | 0 | incidents/ contains readiness note only | — |
| Last drift review | never — no drift watcher exists yet (OI-02) | — | gap declared |
| Last evaluation run | 2026-12-22, PASS | 07_verification/evaluation_report.md | exercised |
