# SYN.js Architecture Overview

**Status:** Initial proposal. This document describes intended boundaries, not an implemented system.

## Product layers

### SYN.js Core

The engine core should expose a stable JavaScript/TypeScript API for scenes, entities/objects, transforms, resources, materials, animation, input, audio, and lifecycle management.

Rendering-specific details should be isolated behind a backend boundary where practical. The abstraction must not erase important backend capabilities or force inefficient lowest-common-denominator behavior.

### Rendering backends

WebGPU is the preferred modern direction. A fallback strategy is required for environments without WebGPU, but exact support and feature parity must be established through prototypes and a browser/device matrix.

The project must compare:
- Native WebGPU implementation.
- Three.js and its WebGPU renderer capabilities.
- Babylon.js.
- A custom renderer.

Evaluate visual capability, API control, performance, bundle size, ecosystem maturity, browser compatibility, maintenance burden, licensing, and time to a working prototype. Do not select a custom renderer by default simply to claim ownership of every subsystem.

### Asset pipeline

glTF 2.0 and GLB are the first-class 3D interchange formats. The pipeline should separate source assets from runtime-optimized assets and eventually support validation, texture compression, mesh optimization, LOD generation, and streaming.

### SYN Runtime

The runtime should load and execute exported game projects with minimal editor overhead. It should have a clear lifecycle, deterministic project configuration, asset loading, error handling, and a small deployable footprint.

### SYN Studio

SYN Studio is the planned browser-based editor. Its initial product surface may include a scene viewport, hierarchy, inspector, asset browser, transform tools, and code editor. It should consume the same public project/runtime APIs available to developers.

### AI development layer

AI is an optional layer that works through explicit, provider-neutral interfaces. AI tools should propose structured changes, validate them, show diffs, and request permission for actions outside their granted capabilities. Generated code must be treated as untrusted.

## Cross-cutting requirements

- Performance budgets and profiling from the first prototype.
- Clear resource ownership and deterministic disposal.
- Device/browser capability detection and progressive enhancement.
- Accessible editor interaction and keyboard navigation.
- Import validation and defensive handling of untrusted assets.
- Reproducible builds and automated tests.
- Versioned project files and migration strategy.
- No hidden dependency on a hosted proprietary AI service.

## Open architecture questions

1. Which rendering implementation provides the best balance of control, quality, performance, and development cost?
2. What is the minimum browser/device support policy?
3. Which physics and audio integrations should be adopted?
4. What project serialization format best supports versioning and diffs?
5. Which asset processing steps belong in browser tooling versus optional local tooling?
6. What is the smallest viable editor scope after the runtime API stabilizes?

Resolve these questions through ADRs and runnable experiments, not assumptions.
