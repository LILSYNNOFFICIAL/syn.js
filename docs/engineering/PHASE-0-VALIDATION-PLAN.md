# Phase 0 Engineering Validation Plan

**Status:** Working plan. This document makes no renderer or browser support commitment.

## Objective

Complete Milestone 0 with enough evidence to choose a rendering foundation and establish a reproducible development workflow. Select the approach that best meets SYN.js requirements over the life of the engine, not merely the most impressive demo or feature list.

## 1. Target environments

Create a support matrix before making compatibility promises. Investigate current stable Chrome, Edge, Firefox, and Safari on desktop, plus Chrome on Android and Safari on iOS. Include discrete GPUs, integrated GPUs, mobile GPUs, WebGPU available/unavailable, WebGL2 available, and constrained/unsupported cases.

For every tested environment record OS/version, browser/version, device/GPU, API availability, feature coverage, failures, and test date. Older hardware must be represented by real devices that can be identify and retest. Never label an environment supported until relevant prototypes have actually run there.

## 2. Candidate rendering foundations

Evaluate:
1. Native WebGPU.
2. Three.js, including its current WebGPU renderer and fallback story.
3. Babylon.js.
4. A hybrid approach combining a mature framework with selected custom systems.
5. A fully custom renderer as a measured candidate, not the default.

Score browser/device reach, fallback quality, PBR/shadows/post-processing/animation/instancing, GLB support, CPU/GPU frame time, startup, compressed bundle size, memory, API control, ecosystem maturity, debugging, maintenance, licensing, security, and time to a useful prototype.

Use current primary documentation and equivalent runnable prototypes. Record where comparisons are not apples-to-apples.

## 3. Smallest useful prototype

The prototype should contain:
- Camera and resize-aware viewport.
- Lit PBR object and simple environment.
- GLB asset loading.
- Basic animation or transform update.
- One interactive input action.
- Visible failure path for unavailable APIs or failed asset load.
- Explicit teardown/disposal.
- Small instrumentation panel or captured metrics.

Use the same scene and asset across candidates as far as practical. Document unavoidable differences.

## 4. Benchmark protocol

For each candidate record exact source revision, dependency versions, build mode, browser, OS, device, and GPU. Keep viewport, device-pixel ratio, scene, asset, lighting, and quality settings consistent.

Separate cold-start from warmed steady-state measurements. Capture startup-to-first-frame, asset load time, CPU frame time, GPU frame time where available, frame-time percentiles, memory, draw calls, triangles, and bundle sizes. Run repeated trials and report median and spread rather than a single best result. Record mobile thermal and power conditions. Preserve raw data and reproduction steps.

A result without environment metadata and repeatable steps is not decision-grade evidence.

## 5. Minimal development tooling

Inspect the repository before choosing a minimal setup for TypeScript strict mode, package manager/lockfile, lint/format, unit tests, browser integration tests, production build, and CI. Avoid a monorepo or multiple packages until the architecture requires them.

## 6. Decision gate

ADR-0001 remains **PROPOSED** until the target matrix is documented, at least the strongest two candidates have comparable runnable prototypes, feature/compatibility gaps are recorded, performance and bundle measurements are reproducible, maintenance/licensing/development costs are assessed, and the recommendation with rejected alternatives is documented.

No rendering outcome is preselected.

## Deliverables

- Browser/device matrix with tested and unverified distinctions.
- Candidate comparison with evidence and confidence.
- Prototype(s) and reproduction instructions.
- Raw benchmark data and summary.
- Minimal development tooling with CI checks.
- Updated ADR-0001 and concise recommendation.

## Explicit non-goals

No full SYN Studio editor, AI coding agent, generated-code execution, full physics/audio stack, production asset optimizer, public performance claims, or renderer lock-in during Milestone 0.
