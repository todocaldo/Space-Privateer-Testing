# Space Privateer v0.5.14 — Mobile Fullscreen & Landscape Launch

## Scope
- Verified v0.5.13 baseline SHA-256: `5e65a0499cb7626d64b954c1e9a93e87ba19218d77c7a5d7333f9c0da92d350f`.
- v0.5.14 SHA-256: `6372df10fc9a0dc989ef004ae66d23c32af125d5d961016402f5b8ad9c4e3f15`. Versioned HTML and index.html byte-identical.
- Mobile browser launch console in Frontier Industrial styling, with fullscreen request on direct user tap, landscape orientation request where available, manual rotate instructions, and always-accessible browser fallback. Desktop and already-installed landscape app bypass the startup console. Portrait browser play remains possible by explicit choice. Console accessible from port settings and paused flight settings.
- Screen wake lock is optional and enabled by default where supported; held only during active visible flight, released during pause, docking, backgrounding, display settings and other inactive states. Permission denial is nonfatal; late promise results released when no longer needed. Preference stored separately from career data.
- Display transitions pause flight, clear held input and require manual resume. Native layout coordinates retained; no CSS rotation. Existing visual viewport and safe-area handlers retained. In true fullscreen, top reserve becomes max(8px, safe-area top + 8px) instead of max(24px, safe-area top + 8px). Browser and standalone retain prior conservative top reserve. Camera formula unchanged; actual visible area can change with fullscreen viewport.
- Flight surface suppresses touch gestures and callouts; menu scrolling and zoom accessibility outside flight retained. Home-screen installation help and native install prompt when exposed by browser. Existing manifest already requests landscape. Cache version updated to 0.5.14.
- No changes to flight physics, ship art, equipment, balance, mission generation, tutorial, campaign, career namespace or lab.

## QA — 189/189 automated checks
- 49 display checks: simulated capabilities, native request permissions, portrait/landscape transitions, unsupported/rejected APIs, installed and desktop behavior, 6 viewport layouts, 44px primary/fallback buttons, station and pause-menu access, wake-lock lifecycle/rejection/race, actual Chromium fullscreen entry and exit from a touch gesture, simultaneous steering and Fire in actual fullscreen, and cleared controls on fullscreen exit.
- 45 onboarding/tutorial checks, including actual six exercises and isolated practice save.
- 26 randomized market/persistence checks.
- 17 contract settlement and previous Advanced checkpoint checks.
- 11 event/compatibility checks, including matched flight simulation and opening campaign.
- 32 touch/layout checks at four landscape sizes (browser mode), all five wedge actions and joystick.
- 9 isolated service-worker cache checks.

## Limitations
- Real fullscreen exercised in headless Chromium with mobile touch emulation via set_content. Orientation-lock and wake-lock success/denial branches use mocked APIs. Actual Android phone and iPhone Safari behavior, physical safe areas, PWA installation and offline relaunch are not certified; file navigation was blocked by the test environment. No new complete campaign replay or beginner usability study.
- iPhone Safari may not support fullscreen or orientation locking. Manual rotation and optional home-screen install remain the fallback. No forced CSS landscape rotation: intentionally deferred because it would require remapping all input and layout and validating phone-specific clipping/gestures. Native fullscreen requests cannot override all browser/OS restrictions.
- A downloaded HTML is self-contained; hosted offline relaunch through service worker is for the deployed index/folder URL. Service worker tests simulate caching rather than verifying a live hosted installation. Install assets remain in deployment ZIP. No external gameplay services or runtime AI.

## Reproduce
`python patch514.py` using baseline514.html, display514.js and display514.css. `tests/` contains the final browser and service worker tests; run from this directory using Chromium/Playwright and Node. Regression scripts explicitly dismiss the new startup panel. `qa/*514.log` records results. Screenshots are browser captures, not physical devices.
