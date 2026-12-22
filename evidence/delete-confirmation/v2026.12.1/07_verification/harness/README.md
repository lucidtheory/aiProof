# Reproducing the live keyboard verification pass

This harness drove the real ConfirmDialog component in real Chromium with
keyboard-only input on 2026-12-22. The transcript of that run is
`../keyboard_test_transcript.json`.

## What you need

1. A checkout of the source repository: `github.com/lucidtheory/agentWorkflow`
   (the component under test lives there; this harness deliberately mounts the
   real component rather than a copy, so results cannot drift from shipped code).
2. Node 18+, and the playwright-core npm package with a Chromium build.

## Steps

```bash
# 1. in the agentWorkflow checkout
mkdir -p kbtest && cp /path/to/this/harness/index.html /path/to/this/harness/main.tsx kbtest/
npm install   # if not already done — vite is available transitively via the repo's vitest dependency
npx vite kbtest --port 5199 --strictPort &
# 2. run the driver
node kbtest.mjs   # writes transcript.json; compare against ../keyboard_test_transcript.json
```

`main.tsx` imports `../src/components/ConfirmDialog` — a relative path into the
agentWorkflow checkout, which is why the harness directory must sit at the root of
that checkout (as `kbtest/`). `kbtest.mjs` launches Chromium, performs the keyboard
sequence (Tab/Enter/Escape across idle, busy, and post-resolution states), records
focus and dialog state after every key press, and writes the JSON transcript.

Note on environment: the original run used the machine-local Chromium build at the
playwright cache path passed via `executablePath`; adjust that line for your own
Chromium location or remove it if playwright manages your browsers.
