---
name: synjs-engine-development
description: Plan, implement, review, or debug the SYN.js browser-first 3D game engine, renderer, runtime, GLB asset pipeline, editor, AI-assisted creation, performance, or cinematics. Use for any engineering task in this repository.
---

# SYN.js Engine Development

1. Read the repository-root `AGENTS.md` before making changes. It is the governing project-specific instruction set.
2. Read the relevant README, roadmap, architecture overview, and ADRs. Treat roadmap items as plans, not implemented features.
3. Confirm the current repository state, branch, dependency versions, and existing implementation before choosing APIs or editing code.
4. For rendering architecture work, review `docs/decisions/ADR-0001-rendering-architecture.md`. Keep the decision PROPOSED until runnable prototypes and compatibility/performance evidence support acceptance.
5. For WebGPU, WebGL2, Three.js, Babylon.js, or browser API details, consult current primary documentation and reconcile it against the exact versions and target browsers in the repository.
6. Preserve the project priorities: high visual quality, measured performance, older desktop and mobile support, first-class GLB, code-first JavaScript/TypeScript, an accessible browser editor, optional AI assistance, and cinematic workflows.
7. Build the smallest testable slice first. Do not jump ahead to a full editor or autonomous AI coding workflow while core runtime APIs remain unstable.
8. Measure CPU/GPU frame time, memory, bundle size, loading, and device behavior before making performance claims. Record test conditions and limitations.
9. Treat imported assets, remote content, and model-generated code as untrusted. Keep AI optional, use explicit permissions, validate structured output, and sandbox execution.
10. Add or update tests and documentation with behavior changes. Run the relevant checks that exist and state exactly what was and was not verified.
11. Review the full diff for regressions, security issues, unnecessary dependencies, resource leaks, and unrelated changes.
12. Finish with a concise evidence-based handoff: changes, files, tests/results, unverified items, and the next useful action.

Never invent implemented features, compatibility, benchmarks, or test results. A successful commit or CI build is not proof of real-device rendering behavior.
