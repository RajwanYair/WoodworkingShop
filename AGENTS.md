# WoodworkingShop - Agent Context

> **v5.37.0**; React 19; TypeScript 7.0; Vite 8; Vitest 5; Playwright 1; i18next 26; Zustand 5; Tailwind CSS v4; Node >= 24.

## Release Status

- v5.37.0 (Phase 82: architecture refactor) is released. Next: v5.38.0, Phase 83 (Sprints 435-438).
- Phases 81-85 cover toolchain modernization, architecture, UX, documentation and optional on-device intelligence; see [ROADMAP.md](ROADMAP.md) for contracts and release order.
- Completed sprint evidence: [docs/SPRINT-HISTORY.md](docs/SPRINT-HISTORY.md). Release notes: [CHANGELOG.md](CHANGELOG.md).

## Source of Truth

- [.github/copilot-instructions.md](.github/copilot-instructions.md): shared architecture, conventions and quality commands.
- [.github/instructions/](.github/instructions/): path-scoped rules; follow those matching changed files.
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/API-BOUNDARIES.md](docs/API-BOUNDARIES.md) and [docs/PLUGIN-API.md](docs/PLUGIN-API.md): architecture and API boundaries.
- Current layout: `src/app/`, `src/features/`, `src/ui/`, `src/platform/`, and `src/i18n/{locale}/{namespace}.json`. Do not recreate `src/components/` or monolithic locale JSON.
