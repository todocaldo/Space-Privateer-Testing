https://todocaldo.github.io/Space-Privateer-Testing/

# Space Privateer v0.4.6 — Mobile Landscape / PWA

## Update your GitHub Pages game
1. In the old game, export a **career save JSON** (not just a diagnostic) before updating.
2. Upload these five deployment files **together, in the same folder** of the existing Pages site: `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`. The deployment ZIP also includes the identical versioned HTML for archival/local use. You may upload it too, but the installed app launches `index.html`.
3. Open the existing Pages URL in Safari or Chrome over HTTPS. In combat, rotate your device (disable orientation lock), then resume. Use the Screen button where native fullscreen is available. In the station, Install / mobile help provides guidance or invokes the browser install prompt when supported.
4. iPhone/iPad: Safari Share > Add to Home Screen (enable Open as Web App when offered). Android Chrome: menu > Install app or Add to Home screen. Launch from the home screen. Landscape orientation is requested by the manifest, not enforced by the simulation. Export/import if the installed app uses different storage.
5. First online launch lets the service worker cache the app. Test offline after the installation/initial load completes: close the app, enable airplane mode, reopen, and resume a saved mission. This test is especially important on iOS. Allow the old installed window to close before reopening after an update; the service worker does not force updates during flight.

## Standalone HTML
Both HTML executables are identical and self-contained. Open in a compatible browser without installing. PWA registration is attempted only on HTTPS or secure localhost; standalone local file has no dependencies. Uploading index.html alone fixes responsive combat but does not provide the complete PWA/offline-installation package. On a single-file hosted deployment the optional same-origin PWA requests may return 404; gameplay remains self-contained.

## Changes
- Landscape compact full-viewport momentum interface at viewport height <=650px; no 340px minimum. Dynamic viewport height with safe-area insets; shorter browser-chrome layout at <=300px.
- HUD, minimap, aim, fire, brake, joystick, tracking lock, aux and all recovery/extraction actions stay within the tested viewports. Portrait/desktop retain prior interface plus Screen button. Station and hangar continue to use responsive layout.
- Height-sensitive camera scale in landscape; rendering and targeting use the same scale. No change to physical world units, velocity, damage, equipment, career progression, rewards, or storage keys. Portrait camera scale unchanged.
- Rotation pauses the encounter, clears held input, and checkpoints. Resume manually.
- Browser-specific fullscreen/install capability is optional. Manifest requests standalone display and landscape orientation. Service worker caches only the app's scoped resources, updates without forced mid-flight reload; offline first launch cannot work before the app has been cached.
- No runtime LLM, AI service, third-party scripts or other external dependency.

## Reproduce the build
Run `python patch46.py` from the development archive root. It reads the exact v0.4.5 executable, mobile46.css and install46.js, and generates identical versioned and index HTMLs. The PWA files are separate from the self-contained executable.

## Verification
See QA report. Run `python tests/test_mobile46.py` for mobile layouts and, on an unrestricted development browser, real hosted offline reload. `node tests/test_sw46.cjs` exercises the service worker contract with mocked Cache Storage and fetch. Inherited regression, career, and salvage suites are included with current-build logs. Physical device verification remains necessary.
