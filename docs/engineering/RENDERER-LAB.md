# SYN.js Phase 0 Renderer Lab

**Status:** Experimental comparison harness. Not a production engine, benchmark suite, or architecture decision.

## Purpose

This repository-root Vite app provides a repeatable starting scene for comparing two mature framework candidates:

- Three.js `WebGPURenderer`, which can select WebGPU and fall back to WebGL2.
- Babylon.js, which is initialized with WebGPU when available and falls back to its WebGL engine if initialization fails.

A separate capability snapshot reports whether the browser exposes `navigator.gpu` and whether a WebGL2 context can be created. The capability snapshot is not a guarantee that a GPU adapter/device can be acquired or that a selected renderer will initialize.

## Run locally

Requirements: Node.js `^20.19.0 || >=22.12.0`.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. Use the renderer selector to switch implementations. The app rebuilds the scene on each selection.

Production build:

```bash
npm run build
npm run preview
```

## Scene

Both framework adapters construct a similar scene:
- Perspective/orbit camera.
- Ground plane.
- PBR sphere, metallic box, and pink torus knot.
- Pedestal and directional/hemispheric lighting.
- Continuous low-complexity animation.
- Resize handling and interactive camera control.

The implementations are intentionally comparable, not pixel-identical. Differences in lighting models, tone mapping, shadows, defaults, and renderer internals mean the displayed frame and counters must not be treated as an apples-to-apples performance result.

## Diagnostics

The UI reports a smoothed frame-interval estimate and rough scene counters. These are development indicators only:
- The displayed FPS is derived from JavaScript frame callback intervals, not a GPU timer.
- Three.js reports the per-frame draw-call count from `renderer.info.render.drawCalls`; its active mesh counter is the scene child count, not a GPU-visible active draw count.
- Babylon's active-mesh count and mesh count are framework scene counters, not directly equivalent to Three.js draw calls.
- Browser scheduling, tab visibility, thermal state, GPU load, and device pixel ratio affect readings.
- No memory or GPU frame-time measurements are currently collected.

Do not compare numbers across framework adapters as though they were the same metric.

## Current implementation and scope limits

- Both adapters load the same local GLB fixture through their respective loaders. The app now fails visibly if a loader returns no renderable mesh.
- The renderer selector exercises Three.js `WebGPURenderer` and Babylon.js. Babylon attempts WebGPU when exposed and falls back to its WebGL engine if initialization fails.
- Native WebGPU is capability-probed but does not yet render the shared scene. A custom native WebGPU renderer would be a separate implementation with a substantial shader, buffer, camera, and resource-management workload.
- The implementations are similar but not pixel-identical. Their counters are not directly comparable.
- No physical mobile/older-device tests, GPU timer measurements, memory profiles, or controlled performance benchmarks have been completed.
- This app is not a distributable SYN.js runtime and does not define the final public engine API.

## Automated browser smoke test

The Playwright test runs against the production Vite preview in Chromium with WebGPU deliberately hidden and SwiftShader-backed WebGL2 enabled. It verifies that:
- WebGL2 is available in the test browser.
- Three.js initializes through its WebGL2 fallback and loads a renderable mesh from the shared GLB fixture.
- Babylon.js initializes its WebGL2 engine and loads a renderable mesh from the same fixture.
- Switching between adapters and back does not produce uncaught page errors.

This is a headless Chromium compatibility smoke test, not physical-device validation or a performance benchmark. It does not establish WebGPU operation.

Run locally after building:

```bash
npm run build
npx playwright install chromium
npm run test:browser
```

CI installs Chromium with its system dependencies and runs the same test after the production build.

## Next validation work

1. Run the lab in a current desktop browser with WebGPU enabled and record the actual backend selected by each adapter.
2. Repeat on a desktop with WebGPU disabled to verify fallback behavior outside headless CI.
3. Test a physical mobile device and record exact device, OS, browser, GPU, viewport, and outcomes.
4. Build a standardized benchmark protocol and record CPU/GPU frame time, startup, bundle, and memory independently.
5. Implement a native WebGPU baseline only if it can be scoped to a comparable scene and maintained fairly.
6. Update ADR-0001 only when the evidence is sufficient.

## Current dependency pins

- `three@0.187.0` (MIT)
- `@babylonjs/core@9.38.1` (Apache-2.0)
- `vite@8.4.1` (MIT)

These versions are pinned to make this experiment reproducible. Re-evaluate versions before production use.


## Verification log — 2026-12-04

- The first recorded GitHub Actions run for the lab failed during the `actions/checkout@v4` step. Node setup, dependency installation, and the Vite build were skipped. This is an infrastructure/checkout-stage failure, not evidence that the application build passed or failed.
- No local browser execution, mobile-device run, or production build has been completed in this environment.
- A lifecycle fix now disposes Three.js scene resources if renderer initialization fails, ignores stale asynchronous renderer initializations after a backend switch, and removes an invalid undeclared assignment in the unload handler that previously prevented cleanup.
- Re-run CI on the updated renderer-lab branch. Treat the build as unverified until the dependency-install and build steps complete successfully.


### CI checkout diagnosis and mitigation — 2026-12-04

The GitHub Actions job log identified the earlier checkout failure precisely: `actions/checkout@v4` attempted to fetch the event commit SHA as a remote ref, and GitHub returned `fatal: couldn't find remote ref <sha>`. The dependency install and Vite build therefore never started. The workflow now explicitly checks out the event's branch ref (or the pull request head branch) rather than passing the event SHA as the fetch ref. A new CI run was queued for commit `d3c2a955`; its final result must be checked before declaring the build verified.


### Root cause of GitHub Actions checkout failures — 2026-12-04

A subsequent job log showed the underlying incompatibility: `fatal: mismatched algorithms: client sha1; server sha256`. The repository uses Git's SHA-256 object format, while the hosted checkout action initialized a SHA-1 worktree. Changing the checkout ref to a branch name exposed this object-format mismatch; it did not solve it.

The workflow now avoids Git checkout entirely. It downloads the exact source archive for the push commit or pull-request head SHA through the GitHub REST API, unpacks it into the workspace, then runs the Node setup, dependency installation, and Vite build. This is sufficient for the current build workflow, which does not need Git history. A new CI run must confirm that archive download, install, and build all succeed.


## Shared GLB fixture — 2026-12-04

The lab now loads one shared glTF 2.0 binary fixture in both adapters. The fixture is a small metallic-blue cube with embedded geometry and PBR material data. It is stored in the repository as base64 text at `public/assets/synjs-sample.glb.b64` because the available repository file-writing interface accepts UTF-8 text; the browser decodes those exact bytes before passing them to the loaders.

- Three.js uses `GLTFLoader.parseAsync(ArrayBuffer, basePath)`.
- Babylon.js uses its glTF loader plugin and `AppendSceneAsync(blobUrl, scene, { pluginExtension: '.glb' })`.
- The decoded fixture header was checked: GLB magic `0x46546c67`, container version 2, declared file length 1,572 bytes, matching the decoded byte count.
- This validates the fixture's outer GLB header and ensures both adapters receive the same bytes. It does not prove either loader successfully rendered the model until the browser test is run.

The fixture is a loader smoke-test asset, not a representative production benchmark model. CI build results for the commits adding the fixture and loaders are pending at the time of this note.


## Lazy-loading and build-size observation — 2026-12-04

The first combined static-import build produced a 3,580,631-byte main JavaScript entry (907,833 bytes gzip). The adapters were then changed to dynamic imports so only the selected renderer is loaded after the page shell starts.

On the resulting GitHub Actions build artifact for commit `814ac3f8`:

- Initial JavaScript entry: 16,088 bytes (6,542 bytes gzip).
- Initial stylesheet: 4,142 bytes (1,583 bytes gzip).
- Total emitted `dist/` assets: 5,871,523 bytes across 319 files.
- Largest lazy chunks include the Babylon glTF loader (932,966 bytes) and Three.js WebGPU renderer (733,631 bytes). These are loaded only when their corresponding renderer is selected; the total distribution still contains both adapters and is not the final engine runtime size.
- The initial JavaScript entry gzip size is approximately 99.28% smaller than the earlier combined entry. This is a static build-size comparison, not a runtime speed or frame-rate benchmark.

CI completed successfully, including source archive download, dependency installation, production build, and artifact upload: [run 47429066890](https://github.com/LILSYNNOFFICIAL/syn.js/actions/runs/47429066890). The artifact includes `dist/` and the generated `package-lock.json` and is retained for seven days.

Next, profile selected-renderer download waterfalls and verify both loaders in a real browser before making runtime size or compatibility claims.


## Playwright browser smoke-test addition — 2026-12-04

- Added a Chromium browser test that forces the WebGL2 compatibility path for both framework adapters.
- The application records a `data-glb-loaded` state only after each loader has returned at least one renderable mesh; Babylon also disposes its scene and engine if fixture retrieval or parsing fails.
- CI now installs Playwright Chromium and runs `npm run test:browser` after the production build.
- GitHub Actions run [47435396240](https://github.com/LILSYNNOFFICIAL/syn.js/actions/runs/47435396240) passed the production build and Playwright Chromium smoke test for both adapters using the WebGL2 fallback path.
- Headless CI coverage does not replace a real desktop browser test, a physical mobile-device test, WebGPU-specific validation, or controlled performance measurement.


### Browser smoke-test findings and fix

- The first headless browser run confirmed that the Three.js GLB/fallback path initialized, then exposed a Babylon.js runtime failure: its default `LoadingScreen` side effect had not been imported before scene loading.
- Added the documented side-effect import before dynamically loading Babylon scene-loader modules.
- The passing run [47435396240](https://github.com/LILSYNNOFFICIAL/syn.js/actions/runs/47435396240) now verifies both adapters, both GLB loader paths, WebGL2 fallback selection, and adapter switching in Chromium with SwiftShader.
- This is real browser execution in headless CI, but it is not evidence for physical desktop/mobile GPUs or WebGPU operation.


## Independent review fixes — 2026-12-05

- Renderer initialization now receives a generation token. Both adapters verify ownership after asynchronous imports, fixture fetch/parse, and renderer initialization before replacing the stage canvas or writing shared status/fixture state. Superseded instances are cleaned up rather than detaching the currently selected renderer.
- Three.js initialization cleanup awaits the asynchronous renderer disposal in a guarded block, preserving the original initialization error if cleanup also fails.
- The Three.js diagnostics now read `renderer.info.render.drawCalls`, rather than the cumulative render-invocation counter.
- Normal CI runs `npm ci` against the committed lockfile directly. Automatic lockfile mutation was removed from the workflow to prevent a stale run from overwriting a newer branch lockfile. Dependency changes must update `package-lock.json` in the same reviewed commit.
