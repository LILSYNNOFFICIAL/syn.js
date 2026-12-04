# ADR-0001: Rendering Architecture

- **Status:** PROPOSED
- **Date:** 2026-12-04
- **Decision owners:** SYNOVA Media maintainers

## Context

SYN.js is intended to be a high-quality browser-first 3D engine. It must balance modern rendering capability with browser compatibility, mobile constraints, bundle size, maintainability, and a realistic development schedule.

WebGPU is the preferred modern browser graphics API, but it is not available on every browser/device combination and its feature support varies. A fallback path is desirable, but identical feature parity cannot be assumed.

## Options to evaluate

1. **Native WebGPU renderer**
   - Maximum control over rendering architecture and WGSL shaders.
   - Highest responsibility for implementing and maintaining renderer features.
2. **Three.js**
   - Mature ecosystem and useful scene, asset, and rendering infrastructure.
   - Must verify current WebGPU renderer maturity, feature coverage, performance, and the extent to which it permits the desired engine architecture.
3. **Babylon.js**
   - Broad engine functionality and WebGPU/WebGL support.
   - Evaluate API fit, runtime size, customization, and whether it is a foundation or a dependency.
4. **Hybrid/custom approach**
   - Use established libraries for selected subsystems while owning the public API and selected renderer components.
   - Requires careful boundary and licensing review.

## Proposed direction

Design SYN.js around a renderer/backend boundary and prioritize a WebGPU-capable prototype. Do not commit to a fully custom renderer or a specific third-party engine until the comparison is complete.

A compatibility path for browsers without WebGPU is a requirement to investigate. WebGL2 fallback capability and feature differences must be demonstrated in a prototype before being promised publicly.

## Evaluation criteria

- Visual quality and extensibility.
- Real-device frame time and memory use.
- Startup time and shipped bundle size.
- WebGPU and WebGL2 support across target browsers.
- Mobile GPU behavior and thermal stability.
- GLB loading and PBR material support.
- Shader and post-processing control.
- Accessibility of APIs for the future editor and AI tools.
- Ecosystem maturity, documentation, maintenance cost, and licensing.
- Ability to build a credible prototype quickly.

## Evidence required before acceptance

- A minimal scene prototype for the strongest candidate approaches.
- A documented feature and compatibility comparison.
- Bundle-size measurements.
- Reproducible desktop and mobile performance measurements.
- A written explanation of fallback limitations.
- A dependency and license review.

## Consequences

Until this ADR is accepted, architecture and dependency choices should remain reversible. New code should avoid coupling public APIs directly to an unselected backend. Update this ADR when evidence supports a final decision.
