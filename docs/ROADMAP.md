# SYN.js Development Roadmap

**Status:** Proposed roadmap. No milestone below is considered complete unless verified by repository code and tests.

## Phase 0: Technical foundation

- [ ] Confirm target browser/device matrix and minimum viable support policy.
- [ ] Compare native WebGPU, Three.js, Babylon.js, and custom-renderer options.
- [ ] Record the rendering architecture decision in an ADR.
- [ ] Establish TypeScript, package management, linting, tests, and build tooling.
- [ ] Define a small reproducible benchmark scene and measurement protocol.

**Exit criteria:** a documented architecture choice, reproducible development setup, and a reviewed technical prototype plan.

## Phase 1: Minimal browser renderer prototype

- [ ] Initialize the selected rendering backend in a browser.
- [ ] Render a basic scene with camera, geometry, material, and lighting.
- [ ] Handle resize, device-pixel ratio, input, teardown, and failure states.
- [ ] Add basic performance instrumentation.
- [ ] Validate at least one desktop browser and one mobile browser/device.
- [ ] Document unsupported features and fallback behavior.

**Exit criteria:** a runnable browser demo with repeatable validation steps and recorded baseline measurements.

## Phase 2: Core runtime and assets

- [ ] Establish the public scene/object lifecycle.
- [ ] Add glTF 2.0 / GLB loading.
- [ ] Add a baseline PBR material pipeline.
- [ ] Add asset validation, error reporting, and resource disposal.
- [ ] Add animation and input foundations.
- [ ] Integrate or evaluate physics and audio systems.
- [ ] Add automated tests for public runtime behavior.

**Exit criteria:** a small interactive scene can load a GLB asset, animate, receive input, and run in supported browsers.

## Phase 3: Performance and compatibility

- [ ] Establish quality tiers and adaptive quality controls.
- [ ] Evaluate LOD, texture compression, mesh optimization, and streaming.
- [ ] Measure CPU/GPU frame time, memory, draw calls, load time, and bundle size.
- [ ] Test device loss/context loss and recovery paths where supported.
- [ ] Validate low-end desktop and mobile hardware.
- [ ] Publish a compatibility matrix based on actual tests.

**Exit criteria:** documented performance baselines and stable operation across the declared support matrix.

## Phase 4: SYN Studio editor

- [ ] Create a browser editor shell and project model.
- [ ] Add scene viewport, hierarchy, inspector, and asset browser.
- [ ] Add transform gizmos and scene serialization.
- [ ] Add material and animation editing foundations.
- [ ] Add an integrated code editor and console.
- [ ] Keep editor-only code out of exported runtime bundles.

**Exit criteria:** a user can create, save, reopen, and run a basic scene through the editor.

## Phase 5: AI-assisted development

- [ ] Define a provider-agnostic AI adapter interface.
- [ ] Design explicit project capabilities and permission scopes.
- [ ] Add schema-validated scene/object generation.
- [ ] Add script generation with reviewable diffs and sandboxed execution.
- [ ] Add project-aware debugging assistance.
- [ ] Make AI optional and document data handling and provider costs.

**Exit criteria:** AI can propose and apply reversible project changes within explicit, tested permissions.

## Phase 6: Cinematics and advanced workflows

- [ ] Add WebM/MP4 cutscene playback with subtitles and skip controls.
- [ ] Define a real-time cinematic timeline/event model.
- [ ] Add camera tracks, animation tracks, dialogue, and triggers.
- [ ] Add editor timeline tooling.
- [ ] Evaluate MOV conversion workflow and document codec limitations.

**Exit criteria:** a sample project demonstrates both video cutscenes and scripted real-time cinematics.

## Phase 7: Preview release and ecosystem

- [ ] Complete security, dependency, accessibility, and compatibility reviews.
- [ ] Document installation, tutorials, API stability, and migration policy.
- [ ] Publish example projects and reproducible benchmarks.
- [ ] Establish release automation and support policy.
- [ ] Gather external developer feedback before declaring stable APIs.

**Exit criteria:** a documented preview release with known limitations and repeatable installation/build instructions.

## Scope discipline

The roadmap is directional, not a delivery-date promise. Milestones may be reordered when evidence shows a better path. Do not start the full visual editor or AI agent workflow before the core runtime and public APIs are sufficiently stable.
