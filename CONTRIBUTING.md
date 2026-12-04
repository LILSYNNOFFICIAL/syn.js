# Contributing to SYN.js

Thank you for your interest in SYN.js. The project is in its architecture and prototype-planning phase, so early contributions should favor careful research, small experiments, documentation, and reproducible tests.

## Before starting

1. Read [README.md](README.md), [AGENTS.md](AGENTS.md), [SECURITY.md](SECURITY.md), and the relevant architecture/ADR documents.
2. Search existing issues and pull requests before starting overlapping work.
3. For a substantial feature or architecture change, open an issue or discussion first so the design can be reviewed.
4. Do not introduce a dependency, paid service, telemetry, external integration, or license-sensitive asset without documenting the reason and getting maintainer approval.

## Development workflow

- Fork the repository or create a focused branch from the latest `main`.
- Keep pull requests narrowly scoped and avoid unrelated refactors.
- Add or update tests with behavior changes.
- Run all relevant checks and include the exact commands and results in the pull request.
- Update documentation and ADRs when public behavior or architecture changes.
- Never commit secrets, credentials, generated build output, or personal environment files.

## Engineering expectations

- Prefer TypeScript for engine code and explicit types at public boundaries.
- Verify APIs against the exact versions in the project.
- Benchmark performance changes using reproducible scenes and device/browser details.
- Include error handling, disposal, resize behavior, and low-end-device considerations.
- Treat imported assets and AI-generated content as untrusted.
- Keep AI functionality optional and keep generated code under explicit permission and sandbox boundaries.

## Pull requests

A useful pull request includes:

- The problem being solved and why it matters.
- The design and important trade-offs.
- Files or public APIs affected.
- Tests, build checks, and browser/device validation actually performed.
- Performance measurements where relevant.
- Known limitations and follow-up work.

A maintainer may request changes or close work that conflicts with the project direction, security requirements, or license policy.

## License

By intentionally submitting a contribution for inclusion, you agree that it is submitted under the Apache License 2.0, unless a separate written agreement with the project owner says otherwise.
