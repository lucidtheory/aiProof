# Intended Use Statement — Delete Collection Confirmation

**Document id:** IU-DELETE-CONFIRM v1.0 — controlled document, effective 2026-12-22

## What this feature is for

The ConfirmDialog component exists to intercept every permanent deletion of a
photo collection in Bible Album and force an explicit, informed confirmation before
the irreversible operation begins. Its purpose is harm prevention: no deletion may
complete through accidental activation, misreading, or dismissal confusion.

## What it is explicitly not for

- It is not a general-purpose modal. Other dialogs use the design-system `Modal`
  primitive directly.
- It does not perform the deletion. It invokes a caller-supplied operation and
  reports progress and failure; the server owns the actual data removal.
- It does not provide undo. Product decision: there is no undo for this action
  (SPEC-DELETE-CONFIRM v1.2, out-of-scope section).
- It is not a confirmation mechanism for reversible actions. Using it for
  low-stakes confirmations degrades the signal of permanence.
- It does not replace server-side validation, authorisation, or idempotency.
  A client dialog can be bypassed; the server must independently refuse duplicate
  or unauthorised deletes.

## Users and context of use

End users of Bible Album on desktop and mobile browsers, including keyboard-only
and screen reader users. The dialog appears in exactly one context: activation of
a destructive delete affordance on a collection.

## Change control

Any change to what this component effectively does — for example adding undo
support, or extending it to bulk deletion — is a change to intended use and
requires re-approval of this document, not just a code review.
