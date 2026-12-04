# SYN.js Agent Instructions

These instructions apply to the entire repository and are intended for Codex and other AI coding agents. Follow them together with the user's latest instructions and any more specific nested `AGENTS.md` files.

## 1. Project mission

SYN.js is a SYNOVA Media project intended to become a lightweight, high-quality, browser-first 3D game engine. The long-term product goals include:

- JavaScript/TypeScript developer APIs.
- Modern browser rendering, with WebGPU as the preferred direction and a researched compatibility strategy for unsupported environments.
- Strong visual quality without sacrificing frame time, memory, stability, or mobile thermals.
- First-class glTF 2.0 / GLB assets.
- A browser-based visual editor and a complete code-first workflow.
- Optional, provider-agnostic AI-assisted game creation and debugging.
- Browser video cutscenes and scriptable real-time cinematics.

**Current status:** pre-development. Do not claim that engine features, editor tools, performance, compatibility, or release artifacts exist until code and tests prove them.

## 2. Source of truth

- GitHub source code, tests, configuration, and merged history are authoritative for implementation state.
- Repository documentation records architecture, requirements, decisions, and verified handoffs.
- Notion may be used as the project planning and continuity layer, but it must not contradict repository evidence.
- If sources conflict, report the discrepancy and prefer verified code/test evidence for implementation status.
- Never invent repository files, completed work, benchmarks, test results, supported devices, or release dates.

## 3. Required workflow

1. Read this file and the relevant README, architecture documents, ADRs, and package-specific instructions before editing.
2. Inspect the existing code and exact dependency versions before choosing APIs or changing architecture.
3. Identify the smallest change that meets the requested outcome.
4. Create a focused branch from the current `main` for non-trivial work. Do not force-push or rewrite shared history.
5. Implement in small, reviewable units. Avoid unrelated formatting churn and speculative abstractions.
6. Run relevant tests, type checks, linting, builds, and browser checks that actually exist. If a command cannot run, state why.
7. Review the complete diff for correctness, security, accessibility, performance, and unintended files.
8. Update docs and tests alongside behavior changes.
9. Open a pull request with purpose, design notes, test evidence, risks, and screenshots/video where relevant. Do not merge or release unless explicitly authorized.

For a small documentation-only correction, a direct commit may be appropriate if the user explicitly requests it. Keep `main` stable.

## 4. Architecture principles

- Prefer TypeScript for engine implementation and public APIs unless a measured reason supports another choice.
- Keep the developer-facing API independent of any one rendering backend where practical.
- Treat WebGPU as the preferred modern backend direction, not as universally available.
- Investigate WebGL2 or other fallback approaches honestly. Do not promise parity where APIs or capabilities differ.
- Evaluate native WebGPU, Three.js, Babylon.js, and custom-renderer approaches using a written comparison and a runnable prototype before locking in a large dependency or bespoke renderer.
- Keep renderer, scene/runtime, asset pipeline, editor, and AI integration boundaries explicit.
- Avoid premature microservices, excessive packages, and abstractions without demonstrated value.
- Use Rust/WebAssembly only when profiling demonstrates a worthwhile benefit and the maintenance/toolchain cost is justified.
- Keep the core runtime small. Editor-only functionality must not inflate exported game bundles unnecessarily.
- Prefer established, actively maintained standards and formats over proprietary formats where practical.

## 5. Performance and visual quality

Performance is a product requirement, not a final cleanup phase.

- Measure CPU and GPU frame time separately where tooling allows.
- Track draw calls, triangles, texture memory, render-target memory, shader compilation, load time, and bundle size.
- Establish reproducible scenes, devices, browser versions, quality tiers, and measurement intervals before comparing results.
- Design adaptive quality, LOD, texture/mesh optimization, streaming, and sensible defaults around evidence.
- Consider low-end GPUs, integrated graphics, mobile fill rate, thermal throttling, battery use, and memory pressure.
- Handle resize, device-pixel ratio, hidden tabs, context/device loss, restoration where supported, disposal, and listener cleanup.
- Never advertise FPS or performance superiority without repeatable benchmark evidence.

## 6. Asset and cinematic requirements

- Prioritize glTF 2.0 and GLB as first-class 3D interchange formats.
- Validate malformed files, unsupported extensions, large textures, memory use, and loading failures.
- Keep source assets distinct from optimized runtime assets.
- Support browser-native video formats such as WebM and MP4 where possible. MOV is not universally playable in browsers and may need transcoding.
- Design real-time cinematics around deterministic timelines/events, cameras, animation, dialogue, and runtime triggers.
- Do not bundle codecs or large media dependencies without researching licensing, compatibility, and bundle impact.

## 7. AI safety and user control

- AI integration is optional and must not be required to run or build a game.
- Keep provider-specific APIs behind an adapter layer.
- Treat model output, generated scripts, imported project files, and remote content as untrusted input.
- Validate schemas and permissions. Never give generated code unrestricted filesystem, shell, network, credential, or account access.
- Use explicit capability grants and sandboxing for any code execution feature.
- Never put API keys or user secrets in browser bundles, source control, logs, prompts, or generated artifacts.
- Make generated changes inspectable, reversible, and attributable. Prefer previews or diffs before destructive edits.
- Ask before introducing paid services, external integrations, telemetry, or usage-based APIs.

## 8. Security and privacy

- Validate file paths, archive extraction, asset metadata, URLs, and user-supplied content.
- Prevent path traversal, injection, unsafe deserialization, arbitrary code execution, and resource exhaustion.
- Keep dependency versions and security advisories under review.
- Do not commit secrets, private user data, machine-specific configuration, or credentials.
- Do not add analytics, tracking, cloud storage, accounts, or telemetry without a documented need and user approval.
- Follow SECURITY.md for vulnerability reporting.

## 9. Code quality

- Use strict TypeScript settings where applicable.
- Prefer explicit types at public boundaries and stable documented APIs.
- Keep render-loop code allocation-conscious.
- Dispose GPU resources, geometries, materials, textures, event listeners, workers, and object URLs when no longer needed.
- Avoid hidden global state and import-time browser side effects.
- Make initialization and teardown symmetrical and testable.
- Add tests for public behavior, error paths, and regressions.
- Keep comments focused on intent, invariants, and non-obvious constraints.

## 10. Documentation and decisions

- Record consequential technical choices in `docs/decisions/ADR-NNNN-*.md`.
- ADRs must include context, options considered, decision/status, consequences, and evidence still required.
- Mark proposals as PROPOSED, accepted decisions as ACCEPTED, and replaced decisions as SUPERSEDED.
- Update README and roadmap when project status materially changes.
- Distinguish implemented, tested, partially supported, planned, and experimental features.

## 11. Completion report

Every substantial task report must state:

- What changed.
- Files or systems affected.
- Tests and commands actually run, including results.
- Browser/device/viewport details for visual checks.
- What remains unverified or blocked.
- The next smallest useful action.

A successful commit is not proof of a successful build, runtime, browser test, or deployment. Never claim to have tested on physical hardware unless that test actually occurred.
