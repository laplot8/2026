# Dependency security policy

Run `npm run audit:dependencies` after `npm ci`. The check queries the current npm audit service and checks every high/critical finding against the committed lockfile. It fails on audit errors, unknown findings, incomplete dependency paths, a production dependency affected by an exception, or an expired exception. Lower-severity findings remain visible in its report. The ordinary `npm audit` output is not suppressed or claimed to be clean.

## Temporary development-tool exception

- Advisory: [GHSA-vfj7-8cjw-p6xm / CVE-2026-93687](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm).
- Reviewed: **4 October 2026**. Exception expires at **3 November 2026, 00:00 UTC**; the gate then fails until the dependency is fixed or explicitly reviewed again.
- Exact affected development chain: `eslint-config-next` → `@next/eslint-plugin-next` → `fast-glob` → `micromatch` → `braces`.
- Finding: excessive nested brace patterns can exhaust the Node.js stack. Installed braces is 3.0.3; the advisory lists no patched release. Registry inspection of the compatible Next.js lint patch 16.3.8 still showed fast-glob 3.3.1. npm's suggested force fix would downgrade eslint-config-next to 14.2.35, so it was not applied to this Next 16 project.
- Scope: lint tooling only, with no incoming HTTP/user-controlled patterns. The plugin's fast-glob call processes an explicitly configured `settings.next.rootDir` glob; this project does not configure that setting. The application does not import this chain. All five lockfile entries must remain development-only for the exception to apply. An additional advisory on the same packages is not exempt.
- Residual risk: the vulnerable development package is still installed. This exception does not patch it and does not establish that every possible local use is safe. Do not add untrusted glob inputs or move the chain into production. Review this exception if the ESLint configuration changes.
- Removal: update the affected tooling when a compatible fix exists, verify lint and the complete release gates, remove the exception and its supporting documentation/tests. Do not force an incompatible framework downgrade or broadly omit development dependencies from security checks.

The production-only audit on 4 October 2026 reported zero vulnerabilities. Full npm audit reported five high-severity package entries caused by this one advisory; those are not five independent vulnerabilities. These are dated results, not a future guarantee.

## Repository hygiene

Only `.env.example` is intended for version control. Environment variants, `.vercel`, build output, node_modules, logs, screenshots and browser-test artifacts are ignored. Never force-add them. Do not put credentials or private Kiran information in source, issues, traces or commit messages. Keep the minor/privacy restrictions in MEMORY.md intact.
