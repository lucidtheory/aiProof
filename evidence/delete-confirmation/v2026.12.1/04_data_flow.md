# Data Flow Map — Delete Collection Confirmation

Two distinct flows exist: the **runtime flow** (end users, real data) and the
**build-time flow** (AI agents, source material). Both are mapped because the AI
build pipeline is itself a processing chain whose provenance this pack evidences.

## Runtime flow

```
USER INPUT (click / keypress — collection id, collection name on screen)
  -> [1] BROWSER: React dialog render        data: collection name (user content metadata)
  -> [2] CONFIRM HANDLER -> delete API call  data: collection id + auth token
  -> [3] APPLICATION SERVER                  data: collection row + photo assignments
         permanent deletion — the point of the feature
  -> [4] RESPONSE -> dialog state            data: success/failure status only
  -> [5] TELEMETRY (designed, not deployed)  data: event type + outcome, NO user content
```

## Runtime flow — hop detail

| Hop | What data | Category | Retention | Who can read |
|-----|-----------|----------|-----------|--------------|
| 1. Browser render | Collection name, dialog copy | User-generated content metadata (non-sensitive) | Session only, no persistence | The user themselves |
| 2. Confirm handler → delete API call | Collection id, auth token | User id / operational | Not stored client-side beyond the request | User's own session |
| 3. Application server deletion | Collection row, photo assignments | User content | Permanent deletion — the point of the feature; backups per infra policy | Service account, server operators |
| 4. Response → dialog state | Success/failure status | Operational | Session only | The user |
| 5. Telemetry (DESIGNED, not yet deployed — see OI-03) | Event type, timestamps, outcome. **No collection names, no user content** | Operational metrics | 13 months design target | Engineering |

Data protection notes: the runtime flow processes no special-category data. The most
sensitive item is the collection name (user-generated, displayed back to its owner
only). The telemetry design deliberately excludes user content — event types and
outcomes only — which is a minimisation decision recorded here.

## Build-time flow (AI pipeline)

```
SOURCE MATERIAL (spec, pattern doc, design-system code — no personal data)
  -> [1] IMPLEMENTER AGENT (Devin / SWE-2.1)        context: task brief + repo files
  -> [2] CRITIC + SELF-REVIEW (Anthropic API,        context: component source,
         claude-haiku-4-5)                                   rendered markup, contract
  -> [3] OUTPUTS -> repository (git, permanent)      code, tests, evidence docs
  -> [4] HUMAN GATES (Esdras)                        plan approval, escalations, merge
```

| Hop | What data | Category | Retention | Who can read |
|-----|-----------|----------|-----------|--------------|
| 1. Source material: spec, pattern doc, design-system source | Product specifications and code. No personal data | Internal confidential | Version controlled, indefinite | Engineering |
| 2. Implementer agent context (Devin / SWE-2.1) | Task brief, spec excerpts, repo files | Internal confidential | Per vendor terms below | Vendor per contract, engineering |
| 3. Critic/self-review calls (Anthropic API, claude-haiku-4-5) | Component source, rendered markup snapshots, contract text | Internal confidential | Per vendor terms below | Vendor per contract, engineering |
| 4. Outputs → repository | Code, tests, evidence docs | Internal confidential | Permanent (git history) | Engineering, reviewers |
| 5. Session logs | Prompts, diffs, approvals | Internal confidential | Project session history | Engineering |

**No personal data enters the build-time flow.** The corpus is specifications and
source code only. This is verified by inspection — the input files are enumerated in
the build record context sources and contain no user data of any kind.

## Vendor controls relied upon — model providers

| Control | Anthropic (claude-haiku-4-5, critic/self-review) | Devin/Cognition (SWE-2.1, implementer) |
|---------|--------------------------------------------------|------------------------------------------|
| No training on submitted data | Commercial API terms: API inputs not used for training | Per Cognition commercial terms |
| Retention of prompts/completions | Limited retention for trust & safety per API terms | Per Cognition commercial terms |
| Processing region | Vendor-managed, per API terms | Vendor-managed |
| Evidence retained | Build record rows cite tool and model version per change; total spend ~$0.05 | Session metadata in run records |

**Honesty note (cross-referenced in README):** these vendor postures are stated at
the level of published commercial terms as understood at the time of writing. No
contract documents were re-verified for this exercise; in a real Class A/B engagement
the signed agreements would be attached to this file or referenced by document id.
That gap is open item OI-06.
