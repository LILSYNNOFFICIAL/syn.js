<p align="center">
  <img src="img/syn_js_logo1.png" alt="SYN.js logo" width="620">
</p>

<h1 align="center">SYN.js</h1>

<p align="center">
  A next-generation, lightweight, browser-first 3D game engine built for high performance, stunning visuals, and AI-assisted game development.
</p>

<p align="center">
  <strong>A SYNOVA Media technology project</strong>
</p>

<p align="center">
  <a href="https://www.synovamedia.com/">SYNOVA Media</a> ·
  <a href="https://github.com/LILSYNNOFFICIAL/syn.js/issues">Issues</a> ·
  <a href="https://github.com/LILSYNNOFFICIAL/syn.js/discussions">Discussions</a>
</p>

---

> **Project status: Pre-development / architecture and prototype planning.**
>
> The repository is being established. The engine, editor, runtime, compatibility matrix, and performance claims are not implemented or validated yet. Roadmap items are intentions, not shipped features.

## Vision

SYN.js aims to make high-quality interactive 3D experiences easier to build and deliver through the browser. The project is being designed around four priorities:

- **Visual quality:** modern materials, lighting, animation, and cinematic capabilities.
- **Performance:** adaptive rendering and sensible quality tiers for a broad range of desktop and mobile hardware.
- **Accessibility:** a browser-based visual editor alongside a complete code-first JavaScript/TypeScript workflow.
- **AI-assisted creation:** optional tools that help developers create scenes, gameplay systems, scripts, and debug projects while keeping developers in control.

SYN.js is intended to be useful to both experienced developers and creators who prefer visual workflows. AI assistance will complement, not replace, ordinary programming.

## Intended capabilities

These are product goals. They should not be interpreted as current functionality.

| Area | Direction |
| --- | --- |
| Browser rendering | WebGPU-first architecture, with a practical compatibility strategy for browsers and devices without WebGPU |
| Development language | JavaScript and TypeScript |
| 3D assets | First-class glTF 2.0 / GLB import |
| Materials | Physically based rendering (PBR) |
| Editor | Browser-based scene editor with hierarchy, inspector, asset browser, and code workflow |
| AI tools | Provider-agnostic, optional AI assistance for creation and debugging |
| Video cutscenes | Browser-compatible video playback, primarily WebM and MP4; MOV may require conversion |
| Real-time cinematics | Scriptable cameras, animation, dialogue, events, and a future timeline workflow |
| Performance | Adaptive resolution and quality, LOD, asset optimization, and profiling |
| Runtime | Lightweight browser runtime suitable for static web hosting |

The compatibility strategy is an engineering question to validate, not a promise that every rendering feature will work identically on every browser. WebGPU availability, driver behavior, memory limits, and mobile thermals must be tested on real target devices.

## Planned architecture

The current product concept has four major layers:

1. **SYN.js Core** — renderer abstraction, scene graph, resources, materials, animation, input, audio, physics integration, and asset loading.
2. **SYN Runtime** — the small browser runtime that runs exported games.
3. **SYN Studio** — a browser-based visual editor for scenes, assets, materials, animation, scripts, and project settings.
4. **AI Development Layer** — optional provider integrations and guarded tools for generating and modifying project content.

The exact boundaries and third-party dependencies will be decided through documented architecture reviews and working prototypes. The project will not adopt a large dependency or build a custom subsystem merely because it sounds ambitious. Choices must be justified by capability, bundle size, maintainability, compatibility, and measured performance.

## Getting started

There is no installable engine package or working editor release yet. During the initial phase, follow the roadmap and architecture documents before attempting to build a game with SYN.js.

- [Experimental renderer lab](docs/engineering/RENDERER-LAB.md)
- [Development roadmap](docs/ROADMAP.md)
- [Architecture overview](docs/architecture/OVERVIEW.md)
- [Architecture decisions](docs/decisions/)
- [Contributing guide](CONTRIBUTING.md)
- [Agent instructions](AGENTS.md)
- [Codex project skill](.agents/skills/synjs-engine-development/SKILL.md)
- [Security policy](SECURITY.md)

## Development principles

- Keep the main branch stable and build changes in focused branches with reviewable pull requests.
- Prefer small, demonstrable milestones over large speculative implementations.
- Research APIs against current specifications and the exact dependency versions in use.
- Benchmark before making performance claims.
- Test browser compatibility and real devices, not only desktop emulation.
- Treat graceful failure, context loss, cleanup, memory use, and low-end quality modes as core engineering concerns.
- Keep AI features optional and secure. Never execute untrusted generated code with unrestricted host access.
- Document significant architectural decisions in Architecture Decision Records (ADRs).
- Do not commit credentials, private keys, tokens, or local environment files.

## Project governance

SYN.js is an open-source project released under the Apache License 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE). The SYN.js name, logo, and SYNOVA Media marks are not granted for unrestricted branding use by the software license; see the trademark notice in NOTICE.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting changes. Security issues should be reported using the process in [SECURITY.md](SECURITY.md).

## Current milestone

**Milestone 0: establish a verified technical foundation.**

1. Confirm repository structure, development tooling, and supported browser targets.
2. Research WebGPU and fallback constraints, then record the rendering decision.
3. Build the smallest runnable browser prototype.
4. Render a basic scene and validate camera, resize, input, and cleanup behavior.
5. Add GLB loading and a basic PBR material path.
6. Establish reproducible performance and compatibility baselines.

No feature is complete until its acceptance criteria and tests are recorded.

---

© 2026 SYNOVA Media.  
SYN.js is developed with AI-assisted tools, including Codex and ChatGPT, with human direction and review.
