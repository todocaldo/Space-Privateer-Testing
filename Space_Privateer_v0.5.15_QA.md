# Space Privateer v0.5.15 — Compact Mobile Launch

## Scope and source
- Baseline v0.5.14 SHA-256: `6372df10fc9a0dc989ef004ae66d23c32af125d5d961016402f5b8ad9c4e3f15`.
- Release SHA-256: `377b2d2d5a23b38e3bd7bbc5be92031e5d2c98188cdc51cbc41aafaf5015aef8`. Versioned HTML and index.html byte-identical.
- Unsupported/disabled fullscreen API: only Play, honest landscape-ready status; direct browser entry. Capability-based rather than iPhone user-agent detection. Supported browsers keep Play in fullscreen and Continue in browser. Already fullscreen: Play and Exit fullscreen (settings). Installed app: one Play action when settings opened; existing automatic installed-landscape startup bypass retained. Installed portrait shows rotate guidance and permits direct entry; no extra orientation-lock request from Play in installed mode (manifest still landscape).
- Compact landscape console responds to visualViewport height <=460 CSS px; reduced illustration, tighter spacing, side-by-side buttons where space permits, 44 CSS px minimum launch targets; installation help can expand/scroll. Safe-area padding and visual viewport offsets retained. Existing port and paused-flight settings access, wake-lock lifecycle, pause on display changes, and native flight input remain intact.
- No forced rotation; no changes to gameplay, missions, tutorial, physics, career state or lab. Same storage keys including wake-lock preference; cache version 0.5.15.

## Automated checks: 213/213
- 73 display checks (49 previous scenarios adapted for new UI + 24 targeted checks): five short landscape viewport sizes from 568x200 to 932x300, single Play action, visible focus, unsupported/disabled fullscreen detection, compact layout on short visual viewport, installed bypass, real Chromium fullscreen and simultaneous touch controls, native exit pause and input release, simulated orientation/wake permission handling.
- 45 tutorial, 26 contract market, 17 settlement, 11 tactical events, 32 touch/layout, 9 service-worker simulation checks. Logs from this run included.
- Safari-like screenshot at 844x280: `qa/safari_landscape515.png` (Chromium with unavailable fullscreen mocked, not actual iPhone). At 568x200 the collapsed console fit with 189.25 CSS px shell height; extra safe-area constraints or expanded help may require scrolling.

## Limitations
- Physical iPhone Safari and Android testing still required. Native Chromium fullscreen exercised; iPhone capabilities, installed status, orientation/wake permissions are simulated. Cannot force iPhone Safari to hide its browser chrome or change hardware orientation. Installed app offline relaunch not physically verified. No full campaign replay.
- Install guidance remains in Settings; browser/installed storage can differ, export career before switching. No new external gameplay dependencies or AI.

## Reproduction
`python patch515.py` with original v0.5.14 HTML and display514.js. Browser tests in tests/; run with Python/Playwright/Chromium, Node for service-worker simulation. Previous source CSS included. QA log files with 515 suffix are current results.
