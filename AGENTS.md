# Keycaps Design System

Keycaps is the visual and interaction design system (`@jflamb/keycaps-tokens`, `@jflamb/keycaps-react`, `@jflamb/keycaps-storybook`) for React projects under `jflamb.com`, including the generated email-theme projection (`@jflamb/keycaps-tokens/email-theme.json`).

This repository is enrolled in the [Multi-AI Operating Charter](https://jflamb.github.io/assistant-workbench/multi-ai-charter/). Read [CONTEXT.md](CONTEXT.md), [DESIGN.md](DESIGN.md), and [PRODUCT.md](PRODUCT.md) before changing tokens, component semantics, or copy.

## Repository map

- `packages/`: Workspace packages (`tokens`, `react`, `storybook`, and consumer test packages).
- `apps/`: Demo/consumer apps used to verify packaging and integration.
- `scripts/`: Icon vendoring/verification, font license inventory, citation checks, release verification, and Storybook Pages checks.
- `tests/`: Playwright E2E and visual/accessibility verification suites.
- `docs/` & `design-qa.md`: Design guidance and QA records.

## Local workflow & verification

Node `22` (`>=22`, see `.node-version`) with `pnpm`.

```sh
pnpm run check:fast    # icons:verify + typecheck + unit tests (fast loop)
pnpm build             # build tokens, react, and storybook
pnpm test:e2e          # Playwright browser & accessibility checks
pnpm check             # full CI gate (icons, citations, typecheck, licenses, tests, build, pages, consumer, e2e, audit)
```

## Design & release invariants

- **Single source of truth:** Keycaps owns tokens, fonts, and component contracts; consuming repos are consumers, never second sources of truth.
- **Generated assets & licenses:** Keep vendored icons (`pnpm icons:verify`) and font license inventory (`pnpm licenses:verify`) in sync whenever adding icons or font files.
- **Package publication:** Publishing to npm (`publish-packages.yml`) requires explicit approval and `pnpm release:verify`.

<!-- repo-minder:shared-review-rules:start -->

## When to stop and ask Jaime

Stop and ask only when a mistake would be hard to undo or would reach beyond Jaime's own projects:

- **Reaches other people:** email or messages to anyone but Jaime, public posts or comments, publishing a package, or putting Janine's unpublished work or contact details anywhere new.
- **Could lock Jaime out:** nameserver or DNSSEC changes, mail records (MX, SPF, DKIM, DMARC), 2FA, and anything in Enter's (`app-auth`) sign-in, sessions, signing keys or client registration.
- **Loses data for good:** deleting data that has no verified backup, force-pushing or rewriting `main`, and deleting originals (like Janine's photos in R2).
- **Spends money:** purchases, new paid plans or subscriptions, and financial accounts.

Everything else is yours to do without asking, including:

- Creating, rotating and storing secrets and tokens for Jaime's projects. Never print them. Keep them in Bitwarden, Keychain or the platform's secret store, and note what you did in the PR or `docs/operations.md`.
- Cloudflare resources: Workers, D1, R2, KV, custom domains, Access apps and policies, and DNS records other than the ones listed above.
- GitHub settings: rulesets, branch settings, variables, Actions secrets and runners.
- Database migrations, including destructive ones, once you've exported and checked a backup and run the migration on a preview first.
- Merging your own PRs once CI and a cross-model review pass, including `app-auth` changes outside sign-in.

When you do need Jaime, ask once: batch your questions, give your recommendation, and keep working on everything that doesn't depend on his answer. This repository's own instructions can add stops that protect other people, but not ones this list already lifts.

## Shared code review rules

These rules draw on [Alibaba Open Code Review](https://github.com/alibaba/open-code-review). Apply them alongside this repository’s own review instructions.

- Review the changed behavior. Read the callers and related configuration, migrations or tests before reporting a defect that depends on them.
- Report a concrete failure you can trace. Point to the changed line, explain what triggers the problem and say who or what it affects.
- Look for missing companion changes across files. Check what happens to existing data, on a retry, and when one step fails if the change affects those paths.
- Prioritize security issues, data loss, broken behavior and material performance problems. Skip style preferences and findings already covered by this repository’s automated checks.
<!-- repo-minder:shared-review-rules:end -->
