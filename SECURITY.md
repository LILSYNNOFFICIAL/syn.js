# Security Policy

SYN.js is in pre-development. Security is considered part of the engine architecture, asset pipeline, editor, and AI tooling from the beginning.

## Supported versions

There are no published stable releases yet. Once releases begin, this section will identify supported versions.

Until then, please report vulnerabilities that affect the current default branch.

## Reporting a vulnerability

**Please do not publish exploitable vulnerability details in a public GitHub issue.**

Use GitHub's private vulnerability reporting / Security Advisories feature for this repository if it is enabled. If private reporting is unavailable, contact the repository maintainers through the private contact options shown on the GitHub organization or repository profile and request a confidential reporting channel.

Please include, where possible:

- Affected commit, file, feature, browser, and operating system.
- A concise description of the security impact.
- Reproduction steps or a proof of concept that does not expose real user data.
- Any suggested mitigation.

Do not include passwords, API keys, access tokens, or other secrets in a report.

## Response expectations

The maintainers will make a best effort to acknowledge reports, validate the issue, assess impact, coordinate a fix, and communicate remediation. No fixed response-time SLA is currently promised.

## Security priorities

Areas of particular interest include:

- GLB/glTF parsing, image decoding, archive handling, and resource exhaustion.
- Project import/export paths and path traversal.
- Browser editor file access and origin boundaries.
- AI-generated scripts, sandbox escapes, and tool permission boundaries.
- Cross-site scripting, injection, unsafe HTML, and untrusted remote content.
- Dependency compromise and exposed credentials.
- Web Workers, WebAssembly modules, and message validation.
