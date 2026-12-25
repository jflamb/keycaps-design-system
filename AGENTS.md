# Keycaps Design System

Keycaps is the visual and interaction design system (`@jflamb/keycaps-tokens`, `@jflamb/keycaps-react`, `@jflamb/keycaps-storybook`) for React projects under `jflamb.com`, including the generated email-theme projection (`@jflamb/keycaps-tokens/email-theme.json`).

This repository is enrolled in the [Multi-AI Operating Charter](https://jflamb.github.io/assistant-workbench/multi-ai-charter/). Read [CONTEXT.md](CONTEXT.md), [DESIGN.md](DESIGN.md), and [PRODUCT.md](PRODUCT.md) before changing tokens, component semantics, or copy.

## Repository map

- `packages/`: Publishable workspace packages (`tokens` and `react`).
- `apps/`: Storybook documentation and review app (`storybook`, `@jflamb/keycaps-storybook`).
- `scripts/`: Icon vendoring/verification, font license inventory, citation checks, release verification, and Storybook Pages checks.
- `tests/`: Consumer packaging/compile fixtures (`tests/consumer/`) and Playwright E2E/visual/accessibility suites (`tests/e2e/`).
- `docs/` & `design-qa.md`: Design guidance, component status (`docs/component-status.md`), and QA records.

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
- **Package publication:** Publishing a GitHub Release publishes to npm (`publish-packages.yml`), so get explicit approval first and run `pnpm release:verify`.
