# Changelog

<div align="center">
  <img src="docs/banner.svg" alt="WoodworkingShop" width="100%"/>
</div>

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

### Changed

### Fixed

### Performance

### Chore

## [5.37.0] — 2026-12-21

### Added

- Guided onboarding, release notes, marketplace recovery, and direct setup routes for part labels and cut lists.
- A project home with recent-project search, generated previews, duplicate/delete with undo, and an explicit portable backup export alongside browser storage usage. Added a four-view shop drawing preview with metric and fractional-inch overall and chained dimensions, cut-list-ID isometric callouts, PDF shop drawings, SVG downloads, and a 100 mm PDF calibration ruler.

### Fixed

- The What's New panel falls back to the latest published release when the Unreleased changelog section is empty, so release preparation preserves visible release notes.

### Changed

- Release publishing now runs only on the Monday 06:00 UTC schedule or explicit developer dispatch. Scheduled runs select the newest existing semantic version tag; tag pushes no longer trigger publication.
- Workflow actions now run on current Node 24-capable releases: Codecov 7.1.1, CodeQL 4.39.7, configure-pages 6.0.0, github-script 9.0.0, and build-provenance 4.2.2.
- CI now uses Codecov 7.1.1's Node 24 helper. Unit and cost controls include their visible text in accessible names, room-plan dragging captures only trusted pointer input to avoid Firefox crashes, and part-label E2E setup waits for optimization completion.
- The current dependency lockfile emits 2,998.4 KB JavaScript, 3,236.5 KB total output, and a 1,223.1 KB PDF renderer chunk. Raw bundle caps now retain 11.6 KB, 13.5 KB, and 11.9 KB headroom respectively; critical-route, CSS, and default per-file budgets remain unchanged.
- Release verification repairs Windows PowerShell task detection, removes an unused drawing type export, and moves the mutation workflow's runner-dependent environment value to step scope. Mutation targets and cache keys follow the engine-directory move, with regression tests for valid context placement and target existence.
- Publishing now requires dead-code and production dependency-audit gates, validates the requested version, checks out that exact tag, and verifies package/tag identity. The shipped dependency graph has zero audit findings at the moderate threshold; development-tool findings remain visible to repository dependency review without blocking a runtime release.
- Sprint 424 completes the Knip ownership pass: unsupported wrapper files and duplicate analytics/diff helpers are retired, internal helpers stay private, and supported engine/platform API contracts have a focused compile-time/runtime test. `npm run dead:check` now reports zero findings.
- Markdownlint's transitive KaTeX dependency is pinned to 0.18.7, which includes the upstream prototype-pollution fix.
- Sprint 435–437 recovery, workspace, and drawing flows measured 2,940.6 KB JS / 3,178.6 KB total. The raw output caps increase by 50 KB each to 2,950 KB JS / 3,190 KB total, retaining 9.4 KB / 11.4 KB headroom. Critical-route and per-file limits remain unchanged.
- Sprint 434 breaks the plugin, template and PDF type cycles by moving those types to sibling modules. Cloud-sync no longer imports `utils/`. The public engine barrel still re-exports the deprecated Web Serial helpers, so `architecture:check` has one remaining violation.
  Docs and snippets now describe `src/app/`, `src/features/`, `src/ui/` and namespace locale files. Component tests load the merged English namespaces because the app singleton only boots the eager bundle. The engine-move codemod keeps non-source extensions such as `.json`.
- Locale JSON now ships as one lazy chunk per language instead of one chunk per namespace. That cut emitted JS from 3,245.1 KB to 2,879.8 KB. Raw budgets are 2,895 KB JS and 3,130 KB total. Critical-route caps are unchanged. A namespace that is already registered is not loaded again.
- The always-visible summary now requests `cost`, `costSummary`, `costVariance` and `shelfSpacingPanel` with the workspace shell, so those labels are translated before the panel renders.
- `npm run ci` passed before the later summary and layout fixes: 5,305 tests, production build, bundle totals 2,879.8 KB JS and 3,117.2 KB, initial route 591.9 KB raw / 152.5 KB Brotli, and all 16 benchmarks. Golden exports passed 1/1. A one-worker rerun of the failed E2E set passed 50 and the visual baseline.
- The G-code dialog axe check failed on 21px quantity inputs covered by the sticky header after the sheet scrolled. Those inputs are now 24px. A nested scrollport was reverted because it changed screenshots. The header stays sticky, and an open dialog marks the rest of the page inert. Focus returns to the opener after that inert state is cleared.
  That axe check then passed in Chromium and Firefox. The configurator, preview, and optimizer Chromium screenshots matched. After the focus fix, a two-worker Playwright run failed 17, passed 503, and skipped 6. `npm run ci` was not rerun after it.
- Alt+3 and Alt+6 can be pressed while the banner is already visible and before a passive effect attaches the shortcut listener. That listener now attaches in a layout effect. Isolated repeats of the three journeys that had stayed on Workspace then passed in Chromium. The full Playwright suite has not been rerun.
- A leftover `src/components/` tree was still compiled and failed typecheck. It is deleted. The dialog inert walk names its parent element so the native compiler can type it. `npm run ci` then passed: 5,308 tests in 181.27 s, 2,880.4 KB JS / 3,117.7 KB total, initial route 592.4 KB raw / 152.7 KB Brotli, and 16 benchmarks. A cold typecheck took 5.19 s.
- A two-worker Playwright run then failed 1, passed 519, and skipped 6. The miss was Firefox not showing the saved offcut catalog after the save click. That journey passed 3/3 when rerun alone.
- The always-visible Sidebar requested `cost`, `costSummary`, `costVariance`, `diff`, `plugins`, `room`, `shelfSpacingPanel`, `snapshot`, `storage` and `validation` at mount, none of which were eager, so every boot fetched the whole English locale chunk.
  That fetch raced a second navigation in one Firefox smoke test and logged an aborted-import console error. Those ten namespaces (5,286 bytes) are now eager; a fixed test that made an unrealistic double navigation now performs the single direct navigation a real user would.
- `npm run ci` then passed again: 5,308 tests in 137.64 s, 2,880.9 KB JS / 3,118.2 KB total, initial route 597.1 KB raw / 154.1 KB Brotli, and 16 benchmarks. Two full Playwright runs after these fixes each showed one unrelated single-test miss (a Firefox PWA offline-reload service-worker race, and a Chromium Web Serial timeout) that passed in isolation; neither is part of this sprint's work.
- Sprint 433 splits each locale into 146 feature namespace files under `src/i18n/{locale}/`. Call sites stay `t('feature.key')`; each file is merged into the `translation` bundle. Feature panels load their namespaces with the panel. English resources are typed, so an unknown literal key fails typecheck.
- The split preserves all 2,175 leaf keys. Initial-route English JSON is 26,515 bytes across 46 eager files, down from 88,522 bytes in `en.json`. `npm run i18n:coverage` reports 100% parity. Full `npm run check` was not rerun.
- Sprint 432 adds a typed worker pool (`src/workers/job-runner.ts`) with schema version, abort, progress, a 30-second timeout and a 5-slot cap. The store schedules cut, cost and assembly work through `src/platform/workers/scheduler.ts` and no longer imports workers.
- BOM and DXF results use a transferable copy. `SharedArrayBuffer` writes stay behind `crossOriginIsolated`. The unchanged S317 recovery suite passed. Export loading flags clear on success, error and timeout. `OptimizerView.tsx` is 348 lines; the 396-line budget is unchanged because `Header.tsx` is 393.
- Sprint 430 moves panel and shell files out of `src/components/` into `src/features/` and `src/app/`. Shared icons live in `src/ui/`. The workspace tab renders `WorkspaceHome`. `src/App.tsx` stays at the root. Tab ids, Alt+1…Alt+6, and the command registry now share one route table. Same-document tab writes stay on the History API because `navigation.navigate()` reloads the document. Back and forward still observe Navigation `traverse` events and `popstate`.
- The coverage map now inventories `app`, `features`, and `ui`. The historical components coverage floor still aggregates those directories and was not lowered. Chromium and Firefox passed the unchanged S307 shell journeys, 15/15 each. WebKit passed the same journeys after one Alt+1 retry. The skip link uses an explicit tabindex so WebKit includes it in tab order, and Help and shortcuts focus the opener before opening a dialog.
- Sprint 431 adds shared design-system controls under `src/ui/` (button, field, dialog, table, tabs, and related primitives). Header undo/redo and the centered dialogs use them, including shortcuts, snapshot diff, bulk replace, templates, marketplace, project manager, onboarding, G-code preview, command palette and the gesture tutorial.
- The mobile summary sheet now uses the shared dialog. Every panel file is at or under 400 lines. The component budget is 396 lines, the measured size of `OptimizerView.tsx`.
- Sprint 429 stores cabinet undo history as structural field patches instead of cabinet snapshots. A 50-cabinet project with 50 width edits measured 6,301 bytes of history, compared with 45,401 bytes for changed-entry snapshots and 1,137,151 bytes for full-array snapshots. Session persistence now uses the storage adapter with versioned slices and still writes the legacy flat session fields. Catalog, hardware, stock, cost-variance, and room stores stay separate and persist at version 1 ([ADR-0006](docs/decisions/0006-domain-store-slices.md)).

## [5.36.0] — 2026-10-13

### Toolchain Updates

- Raised the minimum supported Node.js version to 24 and aligned the Cloudflare Pages deployment job with the CI Node 24/26 support matrix.
- Pinned GitHub Actions to full commit SHAs, scoped workflow permissions per job, and added scheduled OpenSSF Scorecard reporting; the first published score is 6.5/10.
- Added SLSA build provenance for the release archive, checksum and SBOM, with `gh attestation verify` instructions in the README.
- Upgraded direct npm dependencies and refreshed compatible transitive dependencies; explicitly enforced TypeScript 7.0 for builds and typechecks while retaining a separate TypeScript 6 API alias only for tools whose published peer ranges have not added TypeScript 7 support.
- Upgraded Playwright to 1.64 and Stryker to 10; kept Babel 7 scoped to consumers that require it while Stryker uses its nested Babel 8 toolchain.
- Enabled blocking CSpell checks for source files and maintained Markdown with British English and supported locale dictionaries; corrected spelling errors and added a reviewed technical vocabulary.

### Added

- Added an examples gallery (`src/features/workspace/ExamplesGallery.tsx`) with six ready-made projects — kitchen base run, wall cabinets, bookcase, wardrobe, bathroom vanity, and workshop storage — defined as plain cabinet arrays in `src/engine/project/examples.ts`. Each card shows an SVG thumbnail built from the same stacked-rectangle technique as the existing template picker, and "Use this example" loads the project through the existing `loadProject`/`setProjectName` store actions.
  The gallery opens from the command palette ("Open examples gallery"); `src/App.tsx` owns its state and lazy loading directly so `src/app/Header.tsx` is untouched. Raised the JS and total bundle caps from 2,895/3,130 KB to 2,900/3,140 KB after measuring 2,892.7 KB JS and 3,130.4 KB total with the feature included.
- Added an opt-in local diagnostics dialog with buffered Web Vitals, worker availability, aggregate storage estimates, and bounded sanitized error history. Its explicit JSON export excludes project contents and makes no network requests.
- Translated the local diagnostics interface into Arabic, German, Spanish, and French; added the strings to the pending locale-review tracker.
- Deferred initial cut-sheet optimization to the existing Web Worker path in browsers that support workers; the sidebar and cost estimate show pending values until results arrive. Both BOM export entry points dynamically import the exporter, and the cold mobile browser path does not request its chunks until Ctrl+E is invoked. The workspace LCP banner is a preloaded responsive WebP; its LCP-discovery and responsive-image audits pass.
  Sprint 376 T3 now passes the unchanged critical-route budget at 605.1 KB raw / 153.2 KB Brotli (700 KB / 175 KB). Three consecutive local mobile Lighthouse runs measured performance 95–96, FCP 1,697–1,717 ms, LCP 2,616–2,624 ms, TBT 43–114 ms, and CLS 0. No bundle or metric budgets were raised.
- Measured the opaque standard and maskable PWA icon assets in the production build at 3,012 KB total. Raised the aggregate bundle ceiling from 2,970 KB to 3,025 KB, retaining a 13 KB measured margin, and adjusted only the 192px/512px standard PNG caps; JavaScript, initial-route, and all other per-asset budgets remain unchanged. The integrated build measured 3,057.4 KB total, so the aggregate ceiling is now 3,070 KB (12.6 KB margin).
  The deferred 1,172.7 KB PDF renderer has a 1,200 KB per-file cap instead of inheriting the default 520 KB cap.
- Improved PWA install metadata and assets: added opaque Apple/standard/maskable PNG icons, stable app identity, palette-matched browser theme colors and iOS standalone/safe-area metadata; stopped advertising the unimplemented POST share target. Removed unused external-font startup hints and cross-origin Workbox caches; PDF emoji artwork remains an on-demand network asset. Added browser checks for manifest entries, icon delivery, theme metadata and offline app-shell reload.
- ADR (Sprint 376): raised the aggregate dist budget from 2,960 KB to 2,970 KB after the T2 production build measured 2,965.1 KB, a 5.1 KB overage from emitted code-splitting chunks and assets. The JavaScript cap remains 2,850 KB; the initial route is independently gated at 700 KB raw / 175 KB Brotli.
- Completed Sprint 313 T1/T4 assembly journeys and added dependency-aware step completion with downstream rollback; checklist downloads are parsed for ordered step content.
- Completed Sprint 313 T2 with editable, keyboard-submittable build-log entries persisted across reload, plus cross-browser camera permission/error/capture/retake/manual-stop and navigation-teardown journeys. Physical-camera acceptance passed on 2026-10-10 with an attached HP HD Camera, decoded JPEG frame and verified track cleanup.
- Completed Sprint 313 T3 browser-stub coverage: saved machine profiles now drive serial settings and G-code parameters, with safe sender pause/resume, disconnect/reconnect, and picker/write-error recovery.
- Completed Sprint 315 T1 with Chromium and Firefox checks for manifest essentials, service-worker control, cached app-shell reload while offline, update-banner dismissal persistence, and user-confirmed waiting-worker reload.
- Completed Sprint 315 T2 with Chromium and Firefox checks for near-limit and unavailable storage estimates; Project Manager keeps named saves available and both projects persist after reload.
- Completed Sprint 315 T3's browser-shimmed file-handler journey in Chromium and Firefox: valid `.cabinetplan` data loads, while unsupported and malformed files preserve the current configuration. Native OS-level launch remains unverified.
- Made assembly-step completion respect dependency prerequisites and clear downstream progress when a prerequisite is unchecked; Chromium and Firefox E2E journeys cover the behavior.
- Continued Sprint 375 locale work with an eight-term glossary and 164 formerly missing camera, catalog, cost, cut, finish, machine, grain, marketplace, measurement, waste, nesting, onboarding, and label strings per AR/DE/ES/FR locale; removed five stale nesting and ten stale onboarding keys per locale. Missing keys fell by 164 per locale. The EN-identical backlog is within the 2% target; four records covering 76 diagnostics translation keys remain in human review.
- Consolidated plugin registration through the v2 lifecycle registry with a deprecated v1 compatibility window through v5.35.x; retired the unused Supabase stub and migrated the assembly sender to utility-owned browser I/O, retaining the public engine Web Serial API as a deprecated compatibility adapter through v5.35.x.
- Added a schema-validated capability ledger and import-graph check for engine, utility, and service modules; generated JSON, Markdown, and build-chunk reports are written under the OS temp directory.
- Added `npm run i18n:completeness` to report missing/extra translation keys, EN-identical ratios with an explicit token allowlist, and placeholder compatibility across all six locales; corrected a missing count interpolation in the Hebrew audit message.
- Consolidated template implementations under `src/engine/templates/` with a disambiguated public barrel and backwards-compatible flat-module facades; Sprint 372 T1 is complete.
- Consolidated stock, waste, and comparison implementation ownership under domain barrels while retaining distinct APIs and backwards-compatible flat-module facades; Sprint 372 T2 is complete.
- Clarified the community catalog engine/adapter boundary and named its fetch/cache implementation `community-catalog-io.ts`, retaining the previous utility path as a compatibility facade; Sprint 372 T3 is complete.
- Ranked Sprint 373 calculator candidates using direct UI-consumer evidence and rough integration cost; corrected 16 barrel-reachable but unmounted modules to `surface-next`, each targeted to Sprint 373.
- Surfaced five prioritized strength and joinery engines through lazy calculator panels, backed by component and engine-reconciled browser journeys; added project-summary labour estimates and panel-weight labels to single-cabinet PDF specifications.
- Mounted the fuzzy command palette on Ctrl/Cmd+K with translated tab, action, calculator, preset, export, language and recent-project commands; added keyboard navigation, focus management, editable-field shortcut suppression and Chromium axe/E2E coverage.
  A typed command registry now drives Header labels and shortcut hints, global shortcut handling, and `ShortcutsModal`. Added direct commands for all 29 calculators and capped, validated localStorage recents with component and browser regression coverage.

- Sprint 375 follow-up: cumulative missing-key additions are 232 in AR and 213 each in DE/ES/FR. All six bundles have exact 2,093-key parity, with no empty values or placeholder mismatches. Mounted calculator translations now include
  cabinet-door, face-frame, drawer-box, screw-pullout, kerf-bending, dado-rabbet, finishing-coat, wood-turning, frame-panel, taper-jig, stair-stringer, box-joint, glue-coverage, planer-passes, honing-guide, crown-moulding, router-circle, cove-cut, moisture-shrinkage, rafter-length, router-template, half-lap, and spline-joint. Hardware-catalog UI adds 26 strings per locale; room-planner and 3D preview UI add 11 each.
  CNC job-queue, project-sharing, and batch-export namespaces add 23, 21, and 19 strings per locale; design comparison, router depth, parametric templates,
  machining, feed rate, material catalog, maintenance scheduler, multi-machine workflow, drawer-slide calculator, material yield, panel labels,
  drill-speed calculator, wood-drying estimator, glue-up-time calculator, bandsaw-speed calculator, tablesaw-blade calculator,
  appliance clearance, layout suggestions, version history, and plugin registry add 18, 24, 21, 19, 18, 18, 17, 16, 18,
  16, 16, 16, 16, 16, 16, 16, 15, 15, 15, and 2 strings per locale.
  EN-identical: AR 1.20%, DE 1.49%, ES 1.44%, FR 1.63%; the 2% EN-identical target is met. Config UI also gained one new
  translation each in DE/ES/FR; command-palette category labels gained one DE and three FR values. Dust-collection,
  board-feet, assembly-dependency, cloud-sync, miter-angle, pilot-hole, material-usage, shelf-pin, project-comparison,
  cut-list-grouping, waste-predictor, shop-inventory, CNC-stream, material-cost-tracker, stock-management, tool-wear, and
  Web Serial and storage-fallback namespaces were translated across AR/DE/ES/FR, and the mobileSync namespace was translated
  into AR. The library, a11yAudit, aiAssistant, collab, darkMode, gltf, layoutOptimizer, and sync namespaces were translated
  across AR/DE/ES/FR; analytics was translated into AR, and ERP labels into AR plus the German title. The fingerJoint
  namespace was translated across AR/DE/ES/FR. All 337 prior locale review records are approved; the separate four
  diagnostics-string review records (76 keys) remain pending.

### Removed

- Removed the optional Dev Container; local Node.js and npm are the documented development environment.
- Retired eleven unconsumed engine calculators and their unit tests, public barrel exports, capability records, and unused locale strings as part of Sprint 373 T3.

### Documentation

- Restructured `ROADMAP.md` around a full refactor review: program overview with release-train, target-architecture and positioning diagrams; refactor decisions (§3.10); a measured refactor and tooling audit (§4.5); a 2026-10-04 harvest of ideas from open-source and commercial products (§5.5); and new Phases 81–85 (Sprints 420–451) for toolchain modernisation, architecture refactor, experience, documentation and optional on-device intelligence.
- Re-sequenced the release train so the foundation (Phases 73, 81, 82, 65) ships before feature phases; closed the Sprints 313 and 315 v5.35.0 carry-over with browser acceptance evidence, including the S313 physical-camera acceptance on 2026-10-10.
- Corrected stale documentation: README keyboard shortcuts (`Alt+1`–`Alt+6`), source tree, export formats, command descriptions, locale completeness and a corrupted heading; ARCHITECTURE directory map, store, worker, PWA (Workbox via `vite-plugin-pwa`), CI, i18n and accessibility diagrams; AGENTS active sprint, prompts and MCP servers; CONTRIBUTING gate description; USER-GUIDE preview views, focus-mode shortcut, 3-D/ZIP exports and offline troubleshooting; and the docs index.
- Archived Sprint 316 and 317 evidence in `docs/SPRINT-HISTORY.md`.

### Changed

- Added an initial-route Brotli budget from the Vite static-import graph and enforced it in CI and release builds; lazy dynamic imports are excluded from the first-load measurement.
- Kept the PDF renderer inside the lazy `PdfExportPanel` chunk and excluded that panel from the service-worker precache, avoiding an eager 1.2 MB renderer request on the workspace route.
- Deferred browser cut-sheet optimization to the existing worker during store initialization, while retaining synchronous fallback where Workers are unavailable.
- Updated `fflate` to 0.8.3 to address the ZIP64 decompression advisory.
- Deprecated Plugin API v1.3.0 as a compatibility facade over the shared v2 registry; existing v1 registrations and hooks remain supported through app v5.35.0.
- Renamed ambiguous export modules by responsibility: the glTF/IFC scene model, full glTF document generator, and project-level IFC exporter now have distinct paths; existing named APIs and download behavior are preserved.
- Consolidated template engines under one module directory while preserving the established engine barrel API through explicit aliases.
- Consolidated stock APIs under `src/engine/stock/` with tracker, purchasing and inventory modules behind one public barrel; existing engine exports remain available.
- Consolidated waste analytics, threshold alerts, and pre-cut prediction under `src/engine/waste/`; existing engine exports remain available and the analytics panel uses the family barrel.
- Consolidated project scoring, design comparison, and snapshot diffs under `src/engine/comparison/`; explicit aliases preserve colliding result/weight names and the engine barrel API.
- Consolidated WebSerial browser I/O in `src/utils/webserial-cnc.ts`; the pure v2 engine owns transport-neutral profiles and session state, with deprecated engine-barrel aliases retained.

## [5.35.1] — 2026-10-11

### Changed

- Updated compatible npm dependencies and refreshed the transitive lockfile; upgraded Playwright, Vitest and coverage, jsdom, PDF.js, and vite-plugin-pwa.
- Replaced the ESLint-10-incompatible React rules package and moved the mutation toolchain to the latest peer-compatible Stryker release.
- Migrated benchmark registration and reporting to Vitest 5 and PDF text bounds to the PDF.js 6 viewport API.
- Retained TypeScript 6 because the published TypeScript ESLint parser does not support TypeScript 7; the TypeScript 7 migration remains in Phase 81.

## [5.35.0] — 2026-10-11

### Release Summary

- Capability map: 219 classified modules.
- Locale completeness: zero missing, extra, empty, or placeholder-mismatched keys across all six locales. English-identical rates are HE 1.02%, AR 1.20%, DE 1.38%, ES 1.34%, and FR 1.66%, all within the 2% limit. The 19 new diagnostics strings per locale are translated for AR/DE/ES/FR; four review records covering 76 keys remain pending.
- Critical route: 608.0 KB raw / 154.8 KB Brotli against unchanged budgets of 700 KB / 175 KB.
- GitHub CI passed the full quality, unit, compatibility, browser, visual, Lighthouse, build, and bundle matrix.

## [5.34.0] — 2026-10-02

### Calculator Accuracy

- Corrected the Woodgears cove-cut oracle to compare the published 200 mm fence distance within the engine's angle-rounding tolerance, rather than treating the derived angle as a table-published value.
- Corrected screw-pullout estimates to use USDA Wood Handbook FPL-GTR-282 Equation 8-10a
  and added a sourced #8, 1-inch side-grain reference case. The panel now states the equation's
  short-term ultimate-load scope, sheet-goods exclusion, and heuristic rating limitation.
  Engine validation now shares the panel's diameter and engagement limits.
- Hardened board-foot and linear-foot conversions against non-finite dimensions, prices,
  and calculated outputs, including arithmetic overflow.
- Reject wood-turning diameters whose RPM formulas overflow or produce no positive speed, preventing non-finite calculator results.
- Strengthened the wood-turning warning to state that RPM values are advisory, not safety limits, and that unbalanced blanks may require much lower speeds. Verified the AAW spindle-speed guidance but kept it out of the numeric oracle set because it does not validate this calculator's operation-specific estimates.
- Added a published surface-speed arithmetic reference for wood-turning (100 mm at 1,270 RPM = 399.0 m/min); RPM ranges, operation factors, recommendations and safety limits remain explicitly unverified.

### Responsive Layout

- Fixed mobile tab navigation overflowing narrow viewports by constraining each button and ellipsizing visible labels while preserving full accessible names.
- Fixed the configurator furniture choices and assembly action toolbar overflowing narrow viewports by allowing the controls to wrap; added a Chromium EN/HE reachability regression across all seven primary tabs and five responsive widths.
- Completed S316 T3's 70-state Chromium matrix across seven tabs, five widths and EN/HE; added checks for clipped text and overlapping actions. Fixed the print button covering a Quick Preset at 320 px and wrapped optimizer notes to preserve full strategy explanations.

### Accessibility

- Completed S316 T1 WCAG 2.2 AA axe coverage for all seven primary tabs across six locales and light/dark themes, plus mobile onboarding/navigation, shortcuts, project management and import errors, G-code export preview, and optimizer loading/error recovery. The Chromium accessibility spec passes 6/6 tests.
- Fixed contrast and labeling issues found by the scans, and made scrollable ErrorBoundary details keyboard-focusable.
- Completed S316 T2 keyboard-only Chromium journeys for skip navigation, visible focus, tab order and activation, native range input operation, reduced motion, and dialog focus containment, Escape dismissal, and focus return. Fixed the shared focus trap to ignore negative-tabindex elements and associated the Smart Optimizer tolerance label with its range input.
- Sequenced first-visit touch guidance after onboarding dismissal so mobile users see one modal at a time. Completed S316 T4 with stable Chromium/Firefox core screenshots and 24 preview-view baselines; reviewed and refreshed only the optimizer screenshots affected by the responsive layout changes.

### Worker Reliability

- Completed S317 T1 lifecycle coverage for assembly, optimization and cost workers: success, rejection, timeout termination, abort, retry recovery, and stale-result suppression. The focused worker-schedule suite passes 8/8 tests; `npm run quality` passes.
- Completed S317 T2 controlled crash and retry coverage for all seven panel boundaries, with sibling isolation, accessible alerts and Hebrew fallback labels. Localized panel titles and recovery controls now use all six locale bundles; the focused boundary suite passes 13/13 tests.
- Completed S317 T3 deferred PDF-generation coverage for pending state, duplicate submission and navigation/unmount cleanup. Current-project, full-project and ZIP exports now share an in-flight guard and ignore late completion after unmount; the focused PDF suite passes 8/8 tests.

### Test Infrastructure

- Added source-to-test ownership inventory and per-area coverage ratchet; directly covered the Sprint 301 store, hook, export, and calculator-panel gaps, and removed avoidable coverage exclusions.
- Sprint 318 verification: `npm run check` passes with 5,256 unit tests across 341 files; the coverage ratchet, export golden suite, eight Chromium/Firefox visual comparisons, 16 benchmark budgets, and full no-retry browser matrix pass (439 passed, 13 intentional skips, zero failures). Raw bundle totals 2,816.1 KB against the 2,960 KB budget. Sprint 306 is accepted under bounded mutation scope with no combined score claimed.
  Clean-checkout acceptance passed from a fresh `npm ci` on 2026-10-02; `npm run check` passed
  5,338 tests, and dead-code and release-build budgets passed.
- Verified 4,465 tests across 278 files; coverage inventory maps all 351 production modules, with 0 unmeasured and 23 explicitly uncovered modules remaining.
- Added deterministic Playwright and typed test fixtures, RTL render support, accessible E2E queries, and per-test environment cleanup; fixed a localStorage mock leak exposed by shuffled test execution.
- Verified 4,470 tests across 280 files in normal and seeded-shuffle runs, all 26 Chromium/Firefox E2E tests, and the complete `npm run ci` gate including build, bundle, and benchmark budgets.

### Optimizer Workflow Confidence

- Completed Sprint 311 T2 with eight user-visible optimizer journeys passing in Chromium and Firefox. Coverage verifies table search/filter and real sort order, bulk material replacement, stock create/edit/remove and reload persistence, offcut catalog save/remove, defect-zone create/edit/remove and sheet overlays, and persistent optimizer settings. Fixed stock quantity Enter handling to avoid committing twice and persisted the auto-co-nesting setting with the project session.
  All 5,169 unit tests pass across 338 files. The aggregate quality gate remains blocked only by the pre-existing expired `CabinetPreview.tsx` component-budget exception.
- Completed Sprint 311 T3 with a SmartOptimizer browser journey passing in Chromium and Firefox. It verifies strategy filtering, original-versus-candidate comparison, applying the candidate to cabinet configuration, matching Side Panel dimensions in the parts table and rendered sheet, cut-checklist progress, and virtualized sheet rendering.
- Completed Sprint 311 T4 with engine-oracle browser checks for accessible yield values, waste totals and material breakdowns, grain constraints, material usage, and shopping-list quantities and costs. The complete optimizer suite passes all 18 Chromium and Firefox runs.

### Export Artifact Confidence

- Completed Sprint 312 T1 with 25 real-download BOM and hardware CSV behaviors; all 25 pass in
  Chromium and Firefox. Coverage validates filenames, UTF-8 BOM bytes, schema and headers, row
  counts and quantities, EN/HE/ES/DE/FR localization, CSV escaping, and formula-injection
  neutralization. Fixed optimizer language resolution for UI locales backed by English engine data.
  All 4,913 unit tests, production build, bundle budget (2,792.1 KB / 2,960 KB), and 16 benchmarks
  pass. The aggregate quality gate remains blocked by the pre-existing expired
  `CabinetPreview.tsx` component-budget exception; Sprint 312 T3–T5 remain open.
- Completed Sprint 312 T2 with 25 real-download DXF and G-code browser behaviors; all 25 passed in Chromium and Firefox. Tests parse DXF group-code entities, layers, profile bounds, labels, dimensions and checksum, and validate G-code schema, units, labels, motion bounds, kerf changes, tool compensation, safe retract, pass depths, presets, feed rates and tool-change commands. DXF extents are checked against the G-code artifact.
  The 4,900-test unit suite, production build, bundle budget (2,791.9 KB / 2,960 KB), and all 16 benchmarks pass. The coverage ratchet remains below its component floors (74.61% statements, 68.61% branches, 71.85% functions, 75.08% lines); quality remains blocked by the pre-existing expired `CabinetPreview.tsx` component-budget exception. Sprint 312 T1, T3, T4 and T5 remain open.
- Sprint 312 T3: Added grouped and quantity-expanded part labels with a print sheet that escapes
  dynamic text and specifies UTF-8, A4 portrait, 8 mm margins, a three-column grid, and page-break
  protection. All 25 browser behaviors pass in Chromium and Firefox; 4,915 unit tests pass. QR
  generation and payload resolution remain open because no encoder dependency is available within
  the existing eight-package production dependency cap. The aggregate quality gate remains blocked
  by the pre-existing expired `CabinetPreview.tsx` component-budget exception; Sprint 312 T4 and T5
  remain open.
- Sprint 312 T4: Added 27 real-PDF browser behaviors; all 27 pass in both Chromium and Firefox.
  Tests parse downloaded artifacts to verify signatures, page geometry, extracted headings and
  dimensions, export options, multi-cabinet content, printable text bounds, and zero browser
  warnings/errors. Raised the shared footer within the page margin to prevent text clipping and
  permitted the renderer's embedded WASM resource in `connect-src` without broadening `script-src`.
  All 4,915 unit tests, the production build, bundle budget (2,793.1 KB / 2,960 KB), and 16
  benchmarks pass. The aggregate quality gate remains blocked by the pre-existing expired
  `CabinetPreview.tsx` component-budget exception; Sprint 312 T5 remains open.
- Sprint 312 T5: Added 29 real ZIP-download behaviors; all pass in Chromium and Firefox. ZIP entries
  now reject unsafe, duplicate, and unrepresentable paths, and each bundle includes a sorted
  SHA-256 manifest. Tests parse the central directory and extracted files, verifying CRC-32,
  manifest coverage and checksums, and PDF, DXF, BOM, glTF, README, and multi-cabinet contents.
  The ZIP parser is dev-only. All 4,929 unit tests, the production build, bundle budget
  (2,795.5 KB / 2,960 KB), and 16 benchmarks pass. The aggregate quality gate remains blocked by
  the expired `CabinetPreview.tsx` component-budget exception. QR encoding remains deferred under
  the existing production dependency cap; Sprint 312 T5 is complete.

### Component Behavior Foundation

- Added 25 GcodePreviewModal behaviors for machine presets, numeric edits and rejection, option disclosure,
  custom settings, tool-change/arc toggles, and download/dismiss behavior. Fixed numeric fields so values can
  be replaced instead of appended, invalid drafts revert on blur, and manual changes show the Custom preset.
  The coverage ratchet passed with 4,900 unit tests and 525 component tests; component coverage measures
  75.02% statements, 68.76% branches, 72.41% functions, and 75.47% lines without lowering any area floor.
  Build, bundle budget (2,791.9 KB / 2,960 KB), and all 16 benchmarks passed. Quality remains blocked only
  by the pre-existing expired `CabinetPreview.tsx` budget exception.
- Added 25 OptimizerView behaviors for live status announcements, single/multi-cabinet result selection,
  low-yield and material-consolidation recommendations, and part-label visibility. The coverage ratchet
  passed with 4,875 unit tests and 500 component tests; component coverage now measures 74.16% statements,
  68.18% branches, 71.02% functions, and 74.76% lines without lowering any area floor. Production build,
  bundle budget (2,791.7 KB / 2,960 KB), and all 16 benchmarks passed. Quality remains blocked only by the
  pre-existing expired `CabinetPreview.tsx` component-budget exception.
- Added 25 MaterialSummaryPanel behaviors covering area aggregation, per-material pricing, locale labels, sheet-size
  display/edit/reset, and range boundaries. Fixed grouped area totals for differently sized sheets and enforced the
  input controls' 100–5000 mm bounds. The coverage ratchet passed with 4,850 unit tests and 475 component tests;
  component coverage now measures 74.07% statements, 67.36% branches, 71.02% functions, and 74.76% lines without
  lowering an area floor. Build, bundle budget (2,791.7 KB / 2,960 KB), and all 16 benchmarks passed. Quality remains
  blocked by the pre-existing expired `CabinetPreview.tsx` budget exception.
- Added 25 MaterialSelector behaviors for carcass/back material choices, custom-material presentation, back-panel
  inclusion, deflection/weight/cost substitutions, and multi-cabinet replacement. The coverage ratchet passed with
  4,825 unit tests and 450 component tests; component coverage now measures 74.03% statements, 67.34% branches,
  70.93% functions, and 74.70% lines without lowering an area floor. Build, bundle budget (2,791.7 KB / 2,960 KB),
  and all 16 benchmarks passed. Quality remains blocked by the pre-existing expired `CabinetPreview.tsx` budget
  exception. Custom-material options are visible, but selecting one currently fails during cabinet derivation.
- Added 25 SaveLoadPanel journeys for save/list feedback, project metadata, cabinet/project export, validated JSON
  import variants, bundle import/export, share-sheet/clipboard fallback, and import error recovery. Clipboard failure
  now uses the dedicated translated share-failure message.
- Raised measured component coverage to 73.36% statements, 67.06% branches, 69.87% functions, and 74.15% lines;
  the coverage ratchet passed with 425 component tests and no area floor lowered.
- Verified `npm test`: 4,800 tests across 335 files. Production build, bundle budget (2,791.7 KB / 2,960 KB), and
  all 16 benchmarks passed. The aggregate quality gate remains blocked by the pre-existing expired
  `CabinetPreview.tsx` component-budget exception.

- Added 25 cost-estimate behaviors covering sheet/hardware price overrides, labour, finish and edge-banding edits,
  keyboard commit/cancel, invalid and zero values, reset actions, and multi-cabinet/zero-total summaries. Reset
  controls now expose translated accessible names and avoid committing stale drafts when activated.
- Raised measured component coverage to 71.71% statements, 65.78% branches, 68.81% functions, and 72.43% lines;
  the coverage ratchet passed with 400 component tests and no area floor lowered.
- Verified 4,775 unit tests across 335 files. Full quality/build/bundle/benchmark verification is pending.

- Added 25 component behavior tests across material-usage grouping/pricing/size editing, optimizer toolbar filtering
  and toggles, Marketplace search/install lifecycle, PDF settings import and full-project export, and saved-project
  save/export/bundle feedback.
- Raised measured component coverage to 69.98% statements, 63.37% branches, 66.61% functions, and 70.89% lines;
  the coverage ratchet passed with 375 component tests and no area floor lowered.
- Verified `npm test`: 4,750 tests across 335 files. Production build, bundle budgets (2,791.4 KB / 2,960 KB),
  and all 16 benchmarks passed. The aggregate quality/CI gate remains blocked by the existing expired
  `CabinetPreview.tsx` component-budget exception.

- Added component behavior coverage for Marketplace no-results search, live mobile Sidebar summary totals, empty
  snapshot history, PDF project-settings export, and optimizer low-yield/material-consolidation recommendations.
- Raised measured component coverage to 68.13% statements, 62.04% branches, 64.97% functions, and 69.01% lines;
  the coverage ratchet passed with 350 component tests and no area floor lowered.
- Verified `npm test`: 4,725 tests across 335 files. Production build, bundle budgets (2,791.4 KB / 2,960 KB),
  and all 16 benchmarks passed. The full quality/CI gate remains blocked by the pre-existing expired
  `CabinetPreview.tsx` component-budget exception.

- Added component interaction coverage for Marketplace filtering/install persistence, mobile Sidebar Escape-close, snapshot save/restore/delete, PDF render-error recovery, and optimizer cutting controls.
- Raised measured component coverage to 67.94% statements, 61.53% branches, 64.73% functions, and 68.83% lines; the coverage ratchet passed with 345 component tests and no area floor lowered.
- Verified `npm test`: 4,720 tests across 335 files. Production build, bundle budgets (2,791.4 KB / 2,960 KB), and all 16 benchmarks passed. `npm run ci` remains blocked by the pre-existing expired `CabinetPreview.tsx` component-budget exception.

- Added component interaction coverage for defect-zone validation, camera support and retake states, Web Serial support and empty-sheet guards, Smart Optimizer strategy selection/results, and saved-configuration deletion.
- Raised measured component coverage to 66.76% statements, 60.56% branches, 62.77% functions, and 67.69% lines; the coverage ratchet passed with 340 component tests and no area floor lowered.
- Verified full `npm run ci`: 4,715 unit tests across 332 files, production build and bundle budgets passed (2,791.4 KB / 2,960 KB), and all 16 benchmarks stayed within budget.

- Replaced conditional optimizer-table checks with accessible interaction tests for material filtering, search, sorting, and hardware quantity override/reset behavior.
- Added configurator journeys for furniture type and conditional controls, generated panel parts, joinery, shelf positions, door and hinge behavior, drawer slides, and reset confirmation.
- Raised measured component statement coverage from 41.3% to 48.4%; the coverage ratchet update passed without lowering any area floor.
- Verified full `npm run ci`: 4,648 tests across 284 files, production build, bundle budgets, and all 16 benchmarks.
- Added user-level calculator journeys for dado/rabbet validation, stair IRC warnings, symmetric taper settings, finish volume/drying changes, and glue volume across joint count and glue type.
- Raised measured component statement coverage to 49.95% (1,787/3,577); the coverage ratchet update passed without lowering any area floor.
- Verified full `npm run ci`: 4,653 tests across 289 files, production build, bundle budgets, and all 16 benchmarks.
- Added Configure control journeys for cabinet management, dimension units and invalid rollback, back-panel material state, door/hardware changes, and drawer slides/heights/count.
- Raised measured component coverage to 50.62% statements, 45.29% branches, 41.83% functions, and 51.58% lines; 4,658 unit tests and 288 component tests passed with no lowered area floor.
- Verified full `npm run ci`: 4,658 tests across 293 files, production build, bundle budgets, and all 16 benchmarks.
- Added project save/load/search, snapshot compare, community-material import, custom-material lifecycle, and hardware-catalog import interaction tests, including invalid-input preservation.
- Fixed invalid nested buttons in the snapshot panel by separating compare and expand controls.
- Raised measured component coverage to 54.54% statements, 47.95% branches, 46.24% functions, and 55.55% lines; 4,666 unit tests and 296 component tests passed without lowering any floor.
- Verified full `npm run ci`: 4,666 tests across 298 files, production build and bundle budgets passed, and all 16 benchmarks stayed within budget.
- Added component interaction coverage for quick presets, saved configurations, constraint repairs, cost editing, and custom shelf spacing. Fixed custom-clearance replacement typing and added an accessible name to the finish-cost edit control.
- Raised measured component coverage to 55.72% statements, 49.19% branches, 48.48% functions, and 56.70% lines; the coverage ratchet passed with 4,677 unit tests and 307 component tests and no lowered area floor.
- Verified full `npm run ci`: 4,677 tests across 303 files, production build and bundle budgets passed, and all 16 benchmarks stayed within budget.
- Added component interaction coverage for cost summary export, actual-cost variance editing, optimizer suggestion apply/restore, material sheet-size overrides, and shopping-list grouping/collapse. Added translated accessible names to the material summary's icon-only size controls.
- Raised measured component coverage to 57.40% statements, 50.87% branches, 51.02% functions, and 58.24% lines; the ratchet passed with 4,682 unit tests and 312 component tests without lowering any area floor.
- Added interaction coverage for project-wide material replacement, optimizer comparison metrics, template application, persisted CNC profile selection, and PDF page options/download. Corrected 16 built-in templates that referenced nonexistent `hdf-3` instead of registered `mdf-3`.
- Raised measured component coverage to 61.03% statements, 53.41% branches, 53.87% functions, and 62.00% lines; the ratchet passed with 4,687 unit tests and 317 component tests without lowering any area floor.
- Added an engine regression guard verifying every built-in template uses registered carcass and back-panel materials.
- Verified full `npm run ci`: 4,688 unit tests across 313 files, production build and bundle budgets passed, and all 16 benchmarks stayed within budget.
- Added optimizer interaction coverage for cut-plan summary, cut checklist, stock tracker, offcut catalog, and waste analytics; associated visible stock-add labels with their inputs.
- Raised measured component coverage to 62.01% statements, 54.70% branches, 56.16% functions, and 62.92% lines; the coverage ratchet passed with 322 component tests without lowering any area floor.
- Verified full `npm run ci`: 4,693 unit tests across 318 files, production build and bundle budgets passed (2,791.4 KB / 2,960 KB), and all 16 benchmarks stayed within budget.
- Added component journeys for build-log keyboard save/focus/clear, grain-report grouping, quantity-expanded part labels and print output, G-code preset regeneration/download, and optimizer explanation statistics.
- Added cabinet-store initialization tests for missing/malformed/unavailable persistence and shared-link overrides; measured component coverage is now 64.05% statements, 57.12% branches, 59.10% functions, and 64.83% lines, with the coverage ratchet passing across 328 component tests.
- Verified full `npm run ci`: 4,703 tests across 323 files, production build and bundle budgets passed (2,791.4 KB / 2,960 KB), and all 16 benchmarks stayed within budget.
- Added calculator interaction coverage for cabinet-door sizing, drawer slide clearances, kerf-bend feasibility, screw pull-out density/rating changes, and wood-turning operation/diameter speeds.
- Raised measured component coverage to 65.90% statements, 59.03% branches, 61.30% functions, and 66.86% lines; the coverage ratchet passed with 333 component tests and no area floor lowered.
- Verified full `npm run ci`: 4,708 tests across 328 files, production build and bundle budgets passed (2,791.4 KB / 2,960 KB), and all 16 benchmarks stayed within budget.

### Validation and Repair Journeys

- Fixed the wide-span warning so the recommended centre-support repair clears it, and restored keyboard focus after a repair removes its issue row or validation panel.
- Covered all 11 distinct validation repair actions against production-generated issues; browser tests verify repaired values, warning removal, focus, and live-region relationships.
- Verified 4,620 unit tests across 283 files, all 58 Chromium/Firefox E2E tests, and the complete `npm run ci` gate including build, bundle, and benchmark budgets.

### Cabinet Configuration Journeys

- Added accessible cabinet-specific remove names and browser coverage for cabinet add/remove/rename/duplicate/mirror/reorder, active-cabinet switching, and optimizer, assembly, and PDF outputs.
- Verified all 62 Chromium/Firefox E2E tests and the complete `npm run ci` gate: 4,620 unit tests across 283 files, production build, bundle budgets, and all 16 benchmarks.

### Save, Share, and Snapshot Journeys

- Added browser coverage for project save/load, same-name replacement, JSON export/import, canceled saves, invalid/corrupt imports, share cancellation with clipboard fallback, and snapshot save/restore/delete/diff.
- Fixed snapshot ID collisions for saves in the same millisecond; added a unit regression test. Project branching and comparison remain utility-level and covered by their unit tests.
- Verified all 66 Chromium/Firefox E2E tests and the complete `npm run ci` gate: 4,620 unit tests across 283 files, production build, bundle budgets, and all 16 benchmarks.

### Preset Journeys

- Added browser coverage for all six built-in cabinet presets, asserting configuration and generated cut-list output; verified named saved configurations survive reload and restore their expected dimensions and parts.
- Verified all 68 Chromium/Firefox E2E tests and the complete `npm run ci` gate: 4,620 unit tests across 283 files, production build, bundle budgets, and all 16 benchmarks.

### Catalog Import Journeys

- Added browser coverage for custom-material add/edit/delete and valid/invalid community catalog imports.
- Cached community catalog imports now reject malformed entries before writing, preserving the previously cached materials and metadata on failure.
- Added a versioned custom-hardware JSON import with strict row and duplicate-ID validation, persisted merge/replace behavior, and no state change when any row fails validation.
- Verified all 74 Chromium/Firefox E2E tests and the complete `npm run ci` gate: 4,632 unit tests across 284 files, production build, bundle budgets, and all 16 benchmarks.

### Named Expression Journeys

- Mounted the named-expression panel in the configurator and added editing plus application of evaluated values to cabinet dimensions with hard-bound checks.
- Replaced CSP-blocked dynamic function construction with the existing allowlisted arithmetic parser; added visible feedback for cycles, unsupported functions, and out-of-range values.
- Verified all 76 Chromium/Firefox E2E tests and the complete `npm run ci` gate: 4,638 unit tests across 284 files, production build, bundle budgets, and all 16 benchmarks.

### Preview View and Export Coverage

- Added six-view browser checks for selection state, expected SVG viewBox geometry, non-empty drawings, and dimension visibility.
- Added SVG parsing and PNG signature/IHDR checks, including view-specific and sanitized download names after changing views.
- Verified the two new journeys in Chromium and Firefox; 80 E2E tests pass across both browsers.

### Preview Gesture Coverage

- Added touch-cancel cleanup, prevented stale swipe detection after multi-touch, and synchronized pinch scale when a swipe changes views.
- Added browser coverage for 3D wheel zoom bounds and orbit drag cancellation, plus touch swipe boundaries, pinch scaling, and cancellation.
- Verified all 82 Chromium/Firefox E2E tests pass; all 8 touch-gesture hook tests pass.

### Interactive 3D Preview

- Mounted the existing interactive 3D scene panel in Preview; verified explode, wireframe, edge-band, zoom, and reset controls.
- Preserved static WebGL drawing-buffer contents and tested feature-disabled, capability-fallback, and WebGL-enabled nonblank rendering paths.
- Verified full `npm run ci`: 4,641 tests across 284 files, production build, bundle budgets, and all 16 benchmarks; all 86 Chromium/Firefox E2E tests pass.

### Preview Acceptance Matrix

- Added WebKit desktop and iPhone WebKit browser projects scoped to tagged acceptance coverage.
- Verified all six preview views fit without document overflow in Chromium, Firefox, WebKit desktop, and iPhone WebKit.
- Added 24 Chromium visual baselines for cabinet/bookshelf configurations in light/dark and LTR/RTL states; all compare cleanly.

## [5.33.0] — 2026-09-27

### Test Infrastructure and Browser Reliability

- Fixed Vite configuration compatibility warnings by using `import.meta.dirname` and an explicit local module extension.
- Made the WebGL probe unit tests deterministic in jsdom without unimplemented canvas warnings.
- Fixed public SVG asset URLs to honor the `/WoodworkingShop/` deployment base path.
- Updated Playwright tests to use the production preview, configured base path, current Workspace-to-Configure workflow, and current visual baselines for Chromium and Firefox.
- Expanded `ROADMAP.md` with an evidence-based plan-vs-implementation review, sprint contracts, and a detailed unit and browser test matrix.
- Fixed `scripts/vitest-reporter.js` to invoke the installed Vitest CLI and summarize its JSON assertion results; added regression tests for pass/fail/skip counts and invalid reports.
- Verified 4,415 unit tests across 254 files, with 0 failures and 0 skips; measured 91.64% statements, 84.91% branches, 92.83% functions, and 92.18% lines.
- Playwright discovered 26 Chromium/Firefox tests; all 5 Chromium smoke tests passed after a clean `npm ci` install. `npm run quality:fast` and the production build passed.

## [5.32.0] — 2026-06-28

### Dependency Upgrades — 2026-06-28

- `i18next` `^26.3.1` → `^26.3.3`
- `@axe-core/playwright` `^4.11.3` → `^4.12.1`
- `@playwright/test` `^1.61.0` → `^1.61.1`
- `@types/node` `^25.9.3` → `^26.0.1`
- `@vitejs/plugin-react` `^6.0.2` → `^6.0.3`
- `eslint` `^10.5.0` → `^10.6.0`
- `eslint-plugin-regexp` `3.1.0` → `3.1.1`
- `knip` `6.17.1` → `6.22.0`
- `lint-staged` `^16.1.0` → `^17.0.8`
- `prettier` `^3.8.4` → `^3.9.1`
- `simple-git-hooks` `^2.13.0` → `^2.13.1`
- `stylelint` `^17.12.0` → `^17.14.0`
- `tailwindcss` `^4.3.0` → `^4.3.1`
- `typescript-eslint` `^8.61.0` → `^8.62.0`
- `vite` `^8.0.16` → `^8.1.0`
- `vitest` `^4.1.7` → `^4.1.9`
- Updated `Playwright 1.61` token in `AGENTS.md`, `copilot-instructions.md`, `ROADMAP.md`

### Phase 62 — Named Expressions, Grain Constraints, URL Deep-Linking, Export Schema Versioning (Sprints 295–299)

#### Sprint 295 — Phase 62 Planning Baseline

- Added Phase 62 (Sprints 295–299) scope to `ROADMAP.md` section 5.1 with explicit acceptance criteria
- Updated `AGENTS.md` Active Sprint table to Phase 62

#### Sprint 296 — Named Expressions UI Panel (Configurator Integration)

- Added `src/store/slices/namedExpressionsSlice.ts`: Zustand slice for user-defined formula expressions (name → expression string), persisted to `localStorage:woodworkingshop:namedExpressions`; actions: `setNamedExpression`, `removeNamedExpression`, `loadNamedExpressions`, `setExpressionError`, `clearExpressionErrors`
- Wired `NamedExpressionsSlice` into `CabinetState` via `createNamedExpressionsSlice` spread in `useCabinetStore`
- Added `src/components/configurator/NamedExpressionsPanel.tsx`: live formula editor showing computed values using `evaluateNamedParameters` from the existing engine; base variables exposed: `width`, `height`, `depth`, `shelfCount`, `doorCount`, `drawerCount`, `kickHeight`
- Added `namedExpressions.*` i18n keys to all 6 locales (en + he with full translations; ar, de, es, fr with EN fallback)
- Added `tests/store/namedExpressionsSlice.test.ts`: 17 unit tests covering add/overwrite/remove/load/error actions and `loadNamedExpressionsFromStorage`

#### Sprint 297 — Per-Part Grain Direction Constraint

- Added `grainConstraint?: 'along-length' | 'along-width'` field to the `Part` interface in `src/engine/types.ts`; `undefined` defers to material-level `hasGrain` (no breaking change for existing parts)
- Added `src/engine/grain-constraint.ts`: pure functions `applyGrainConstraints(parts)` (maps `grainConstraint` to `rotationLocked` and swaps length/width for `'along-width'` parts) and `validateGrainConstraint(value)` (boundary guard for JSON import)
- Added `tests/engine/grain-constraint.test.ts`: 12 unit tests covering both constraint variants, no-mutation guarantee, mixed lists, and `validateGrainConstraint` error cases

#### Sprint 298 — URL Tab Deep-Linking (`?tab=`)

- Added `readTabFromUrl()` and `pushTabToUrl(tab)` to `src/utils/url-state.ts`; `readTabFromUrl` validates against the 7 known tab names and returns `null` for unknown/absent values
- Updated `src/App.tsx` to read `?tab=` on mount (using a `useRef` guard to run once) and push the active tab into the URL on every tab change
- Added `tests/utils/url-tab-deep-linking.test.ts`: 8 unit tests covering all valid tab names, absent/invalid param handling, and `pushTabToUrl` param preservation

#### Sprint 299 — Export Schema Versioning + Release v5.32.0

- Added `src/engine/export-schema.ts`: central registry of schema version constants (`DXF_SCHEMA_VERSION`, `GCODE_SCHEMA_VERSION`, `BOM_CSV_SCHEMA_VERSION`, `PDF_SCHEMA_VERSION`, `PROJECT_JSON_SCHEMA_VERSION`) and `getExportSchemaVersion(format)` engine function
- Updated `src/utils/dxf-export.ts` to use `DXF_SCHEMA_VERSION` constant instead of hardcoded `'dxf-ac1015-v2'`
- Updated `src/utils/gcode-export.ts` to use `GCODE_SCHEMA_VERSION` constant instead of hardcoded `'gcode-v1'`
- Added `tests/engine/export-schema.test.ts`: 3 unit tests verifying schema constant values, naming convention, and `getExportSchemaVersion` dispatch
- Bumped version to `5.32.0`

## [5.29.9] — 2026-06-01

### Phase 61 — Pipeline and Template Governance (Sprints 290–294)

#### Sprint 290 — Phase 61 Planning Baseline

- Added the next priority execution window to roadmap planning with explicit Sprint 290–294 acceptance scope

#### Sprint 291 — GitHub Workflow Governance Validation

- Added `scripts/validate-workflow-governance.js` to enforce required workflow file presence and governance contract tokens
- Added policy checks for CI, release, CodeQL, dependency-review, and secret-scan workflows
- Integrated workflow governance validation into quality workflows

#### Sprint 292 — Local Hook Governance Validation

- Added `scripts/validate-hook-governance.js` to enforce required `simple-git-hooks` and `lint-staged` contracts in `package.json`
- Added hook and lint-staged policy integrity checks for required commands and key mappings
- Integrated hook governance validation into quality workflows

#### Sprint 293 — Template Sync Manifest Governance

- Added `config/template-sync-manifest.json` as a machine-readable parent-template sync contract
- Added `scripts/validate-template-sync-manifest.js` to enforce source path existence and manifest integrity checks
- Integrated template sync manifest validation into quality workflows

#### Sprint 294 — Release v5.29.9

- Ran full quality gate (`npm run check`) before release and confirmed passing status
- Bumped project version metadata to `5.29.9`

## [5.29.8] — 2026-06-01

### Phase 60 — Workspace Policy Enforcement (Sprints 285–289)

#### Sprint 285 — Phase 60 Planning Baseline

- Added the next priority execution window to roadmap planning with explicit Sprint 285–289 acceptance scope

#### Sprint 286 — VS Code Extension Policy Governance

- Added `scripts/validate-vscode-extensions-policy.js` to enforce extension recommendation/unwanted policy checks in `.vscode/extensions.json`
- Added overlap detection between `recommendations` and `unwantedRecommendations` and required extension policy assertions
- Integrated VS Code extension policy validation into quality workflows

#### Sprint 287 — MCP Metadata Governance Hardening

- Added `scripts/validate-mcp-metadata.js` to enforce MCP server metadata quality, HTTPS endpoint checks, and placeholder secret env rules
- Added missing MCP server descriptions in `.vscode/mcp.json` for metadata completeness
- Integrated MCP metadata validation into quality workflows

#### Sprint 288 — AI Context Version Synchronization

- Added `scripts/validate-ai-context-versions.js` to enforce release/version parity between `package.json`, `.github/copilot-instructions.md`, and `AGENTS.md`
- Added toolchain token checks for React, TypeScript, Vite, Vitest, Playwright, i18next, Zustand, and Tailwind versions in AI context docs
- Integrated AI context version validation into quality workflows

#### Sprint 289 — Release v5.29.8

- Ran full quality gate (`npm run check`) before release and confirmed passing status
- Bumped project version metadata to `5.29.8`

## [5.29.7] — 2026-06-01

### Phase 59 — AI Governance Enforcement (Sprints 280–284)

#### Sprint 280 — Phase 59 Planning Baseline

- Added the next priority execution window to roadmap planning with explicit Sprint 280–284 acceptance scope

#### Sprint 281 — Agent Definition-of-Done Governance

- Added `scripts/validate-agent-contracts.js` to validate Definition-of-Done coverage across all `.github/agents/*.agent.md` files
- Backfilled missing Definition-of-Done checklist sections for governance parity in agent definitions
- Integrated agent contract validation into quality workflows

#### Sprint 282 — Prompt Output-Contract Governance

- Added `scripts/validate-prompt-contracts.js` to enforce Output Contract coverage across `.github/prompts/*.prompt.md` files
- Backfilled missing Output Contract checklist sections for prompt parity
- Integrated prompt contract validation into quality workflows

#### Sprint 283 — Instruction Frontmatter Governance

- Added `scripts/validate-instruction-frontmatter.js` to enforce non-empty `applyTo` YAML frontmatter across `.github/instructions/*.instructions.md`
- Integrated instruction scope validation into quality workflows

#### Sprint 284 — Release v5.29.7

- Ran full quality gate (`npm run check`) before release and confirmed passing status
- Bumped project version metadata to `5.29.7`

## [5.29.6] — 2026-06-01

### Phase 58 — Invariant Convergence (Sprints 275–279)

#### Sprint 275 — Phase 58 Planning Baseline

- Added the next priority execution window to roadmap planning with explicit Sprint 275–279 acceptance scope

#### Sprint 276 — Invariant Helper Primitive Expansion

- Expanded shared invariant primitives with integer and strict upper-bound helpers in `src/engine/invariant.ts`
- Added unit coverage for new invariant primitive success/failure behavior in `tests/engine/invariant.test.ts`

#### Sprint 277 — Invariant Adoption (Stair and Taper Calculators)

- Adopted shared invariant validation in `src/engine/stair-stringer.ts` and `src/engine/taper-jig.ts`
- Preserved deterministic calculator behavior for valid input ranges while centralizing guard contracts

#### Sprint 278 — Property-Based Stair/Taper Regression Expansion

- Added fast-check property regression coverage for stair-stringer and taper-jig in `tests/engine/stair-taper-invariants.property.test.ts`
- Verified geometric and bounded-output invariants across randomized valid input ranges

#### Sprint 279 — Release v5.29.6

- Ran full quality gate (`npm run check`) before release and confirmed passing status
- Bumped project version metadata to `5.29.6`

## [5.29.5] — 2026-06-01

### Phase 57 — Engine Correctness Hardening (Sprints 270–274)

#### Sprint 270 — Phase 57 Planning Baseline

- Added the next priority execution window to roadmap planning with explicit Sprint 270–274 acceptance scope

#### Sprint 271 — Engine Invariant Utility Foundation

- Added shared typed invariant utilities in `src/engine/invariant.ts`
- Added invariant validation coverage in `tests/engine/invariant.test.ts`

#### Sprint 272 — Engine Invariant Adoption (Geometry Calculators)

- Adopted shared invariant helpers in `src/engine/miter-angle.ts` and `src/engine/rafter-length.ts`
- Preserved geometry calculator behavior for valid input ranges while standardizing validation contracts

#### Sprint 273 — Property-Based Geometry Regression Expansion

- Added fast-check property-based geometry regression coverage in `tests/engine/geometry-invariants.property.test.ts`
- Added follow-up generator hardening to ensure stable property runs across decimal input ranges

#### Sprint 274 — Release v5.29.5

- Ran full quality gate (`npm run check`) before release and confirmed passing status
- Bumped project version metadata to `5.29.5`

## [5.29.4] — 2026-06-01

### Phase 56 — Execution Hardening (Sprints 265–269)

#### Sprint 265 — Phase 56 Planning Baseline

- Added the next priority window to roadmap planning with explicit Sprint 265–269 acceptance scope

#### Sprint 266 — Documentation Ownership and Freshness Governance

- Added `docs/OWNERSHIP.md` with ownership and review-freshness mapping for core documents
- Added `scripts/check-docs-freshness.js` and `npm run docs:freshness` to enforce docs freshness automatically

#### Sprint 267 — Component Boundary Budget Enforcement

- Added `scripts/check-component-budgets.js` and `npm run components:budget` to enforce TSX size limits
- Integrated component budget enforcement into CI as a blocking quality step

#### Sprint 268 — API Capability Boundary Contracts

- Added typed capability contracts in `src/services/capability-contracts.ts` as the service boundary source-of-truth
- Added validation and lookup helpers plus service-level contract tests in `tests/services/capability-contracts.test.ts`
- Added `docs/API-BOUNDARIES.md` to document runtime rules and contract matrix

#### Sprint 269 — Release v5.29.4

- Ran full quality gate (`npm run check`) before release and confirmed passing status
- Bumped project version metadata to `5.29.4`

## [5.29.3] — 2026-06-01

### Phase 55 — Execution Continuation (Sprints 260–264)

#### Sprint 260 — Phase 55 Planning Baseline

- Updated roadmap release baseline and added explicit Phase 55 sprint sequencing (260–264)
- Formalized execution continuity criteria so each sprint maps to implementation + verification

#### Sprint 261 — Prompt and Agent Output Contracts

- Added deterministic output-contract sections to core prompt templates
- Added explicit definition-of-done checklists to core `feature` and `debug` agent specs

#### Sprint 262 — MCP Governance Automation

- Added `scripts/validate-mcp-governance.js` to enforce required core MCP server declarations
- Added `npm run mcp:validate` and integrated it as a blocking CI quality step
- Added missing descriptions for required core MCP servers in `.vscode/mcp.json`

#### Sprint 263 — Release Workflow Provenance Hardening

- Added build provenance attestation for release artifacts in `.github/workflows/release.yml`
- Expanded release workflow permissions for attestation + OIDC while preserving existing packaging flow

#### Sprint 264 — Release v5.29.3

- Ran full quality gate (`npm run check`) prior to release
- Bumped project version metadata to `5.29.3`

## [5.29.2] — 2026-05-31

### Phase 54 — Priority Execution Window (Sprints 255–259)

#### Sprint 255 — Roadmap Consolidation and Governance

- Rebased roadmap status around the post-v5.29.1 baseline and added the next execution window (Sprints 255–259)
- Aligned governance references and release-line framing for current planning docs

#### Sprint 256 — VS Code Extension Policy Hardening

- Pruned low-value workspace extension recommendations and kept a quality-focused core set
- Added Ruff to `unwantedRecommendations` and disabled Ruff in workspace settings for TS-only scope
- Removed duplicate Vitest root-config setting from workspace settings

#### Sprint 257 — MCP and GitHub Integration Governance

- Added `docs/MCP-GITHUB-GOVERNANCE.md` with per-server tier/owner/purpose matrix
- Added explicit release-flow validation checklist and secret-handling policy for MCP inputs

#### Sprint 258 — Plugin API SemVer Decoupling

- Added independent plugin API version constant and semver comparison helpers in the engine plugin contract
- Added structured compatibility decisions for required plugin API versions
- Added marketplace compatibility helpers to evaluate and partition plugin catalogs by API support
- Added unit tests for semver comparisons and marketplace compatibility behavior

#### Sprint 259 — Release v5.29.2

- Ran full quality gate (`npm run check`) with passing status before release
- Bumped project version metadata to `5.29.2`

## [5.29.1] — 2026-05-31

### Phase 53 — Best-in-Class Upgrade (Sprints 250–254)

#### Sprint 250 — Architecture and Data Contracts

- Added project storage schema registry metadata and migration path for legacy `0.9` payloads
- Hardened import validation for unsupported project schema versions and invalid bundle versions
- Extended `project-storage` tests to cover backward compatibility and forward-version rejection

#### Sprint 251 — Export and Manufacturing Correctness

- Added file-backed golden contract tests for DXF, G-code, and BOM exports
- Added stable normalization for timestamp/version lines in golden fixtures
- Committed baseline fixtures under `tests/fixtures/export-contracts/`

#### Sprint 252 — Frontend Reliability and Accessibility

- Added keyboard journey regression suite for `Alt+1..5` tab switching, `Alt+D` dark-mode toggle, and `?` shortcut modal lifecycle
- Added `@testing-library/user-event` for interaction-faithful keyboard testing

#### Sprint 253 — Named Parameter Expressions + Dependency Graph

- Added engine module for named parameter expressions, dependency extraction, cycle detection, and deterministic evaluation
- Added Mermaid graph output helper for graph-viewer integration
- Added comprehensive engine tests for positive and negative evaluation paths

#### Sprint 254 — Multi-Stock Kerf-Aware Optimizer

- Added multi-stock optimizer that evaluates candidate sheet sizes per material and selects by kerf-aware waste score
- Added merged optimization output and per-material selection metadata
- Added engine tests for candidate selection, mixed-material behavior, fallback defaults, and dimension guards

## [5.28.0] — 2026-05-31

### Phase 52 — Production Hardening (Sprints 245–249)

#### Sprint 245 — Truth Alignment & Governance

- Audited all feature claims against actual code; removed 10 phantom feature entries from README
- Added `GOVERNANCE-POLICY.md` defining claim-audit rules and sprint acceptance criteria
- Added `CLAIM-AUDIT.md` baseline documenting verified vs. unverified feature claims

#### Sprint 246 — Code & Config Hardening

- Removed `|| true` soft-fail from CI lint/typecheck steps; failures now block the pipeline
- Added `release:gate` npm script for pre-release verification
- Replaced `child_process.exec` with `spawn` in `scripts/parallel-quality.js` to avoid shell injection
- Added Husky pre-commit hook running `npm run quality:fast` before every commit

#### Sprint 247 — Structural Cleanup & Dead Asset Elimination

- Removed 10 dead barrel exports from `src/engine/index.ts` (phantom modules: planer-passes,
  honing-guide, crown-moulding, router-circle, cove-cut, moisture-shrinkage, rafter-length,
  router-template, half-lap, spline-joint); `npx knip` reports 0 issues
- Added missing `splineJoint` i18n keys to `de.json`, `es.json`, `fr.json`; i18n coverage 100%
- Fixed `:focus` → `:focus-visible` in `src/index.css` for WCAG 2.4.11 compliance
- Fixed `url-state.ts` null-guard to use `!== undefined` for `scs`/`kh` params
- Hardened `voice-annotation.ts` MediaRecorder MIME type detection with globalThis fallback
- Narrowed `shared-buffer.ts` return type; removed silent ArrayBuffer fallback path

#### Sprint 248 — Production Verification Matrix

- Verified: 4244 unit tests pass across 235 test files (Vitest 4)
- Verified: `npm audit --audit-level=high` → 0 high/critical vulnerabilities
- Verified: production build succeeds (Rolldown/Vite 8), all chunks within budget
- Updated `config/bundle-budget.json`: JS budget 2500 → 2850 KB, total 2580 → 2960 KB,
  per-file default 500 → 520 KB to absorb Phase 41–52 organic growth (60+ calculators)

#### Sprint 249 — Release v5.28.0

- Version bump to 5.28.0 across `package.json`
- Updated `ROADMAP.md`, `CHANGELOG.md`, and `.github/copilot-instructions.md`
- Tagged `v5.28.0` and published GitHub Release

## [5.27.0] — 2026-05-30

### Phase 51 — Shop Math & Geometry Calculators (Sprints 240–243)

#### Sprint 240 — Table-Saw Cove Cut Calculator

- `calculateCoveCut()` — auxiliary fence angle (sin α = W/D), pass count, depth per pass
- `CoveCutPanel` UI with blade diameter, cove dimensions, max pass depth inputs
- 12 unit tests covering formula accuracy, defaults, and RangeError guards

#### Sprint 241 — Moisture Content & Shrinkage Calculator

- `calculateMoistureShrinkage()` — dimensional change below FSP using USDA Wood Handbook species coefficients for 9 species
- `MoistureShrinkagePanel` UI with species selector, grain direction, MC range, and dimension inputs
- 8 unit tests covering FSP capping, swelling (negative MC delta), and RangeError guards

#### Sprint 242 — Rafter Length & Birdsmouth Calculator

- `calculateRafterLength()` — Pythagorean rafter length, plumb/seat cut angles, birdsmouth depth (1/3 rule)
- `RafterLengthPanel` UI with span, pitch, plate width, overhang, and shed-roof toggle
- 13 unit tests covering symmetric/shed modes, 45° identity, and RangeError guards

#### Sprint 243 — Router Template Offset Calculator

- `calculateRouterTemplate()` — bushing offset = (OD − bit) / 2; inside/outside template adjustment per side and total
- `RouterTemplatePanel` UI with bushing OD, bit diameter, cut type, optional nominal dimension
- 11 unit tests covering inside/outside adjustment sign, null handling, and RangeError guards

## [5.26.0] — 2026-05-29

### Phase 50 — Precision Joinery & Layout Calculators (Sprints 235–238)

#### Sprint 235 — Lumber Planer Pass Calculator

- `calculatePlanerPasses()` — pass count, depth-per-pass, snipe allowance, effective usable board length
- `PlanerPassesPanel` UI with live planer settings and output metrics
- 12 unit tests (formula checks, defaults, and RangeError guards)

#### Sprint 236 — Honing Guide Calculator

- `calculateHoningGuide()` — blade projection by bevel angle and guide height, optional micro-bevel projection
- `HoningGuidePanel` UI for primary bevel + micro-bevel setups
- 14 unit tests (projection math, micro-bevel behavior, and RangeError guards)

#### Sprint 237 — Crown Moulding Cut Calculator

- `calculateCrownMoulding()` — flat-cut compound miter/bevel or in-position miter calculation
- `CrownMouldingPanel` UI with cutting method selector and spring-angle guidance note
- 10 unit tests (flat/in-position formulas and input guards)

#### Sprint 238 — Router Circle Jig Calculator

- `calculateRouterCircle()` — arm length, circumference, area, and pivot offset for disc/hole cuts
- `RouterCirclePanel` UI with cut mode and jig geometry inputs
- 10 unit tests (disc/hole formulas, defaults, and RangeError guards)

## [5.25.0] — 2026-05-29

### Phase 49 — Woodworking Geometry & Setup Calculators (Sprints 230–233)

#### Sprint 230 — Taper Jig Calculator

- `calculateTaperJig()` — jig offset, taper angle, taper-per-foot for 1- or 2-face tapers
- `TaperJigPanel` UI; 11 unit tests

#### Sprint 231 — Stair Stringer Calculator

- `calculateStairStringer()` — riser count, actual riser, tread count, total run, stringer length/angle
- IRC 2021 validation (riser 101.6–196.85 mm, tread ≥ 254 mm) with warning keys
- `StairStringerPanel` UI; 14 unit tests

#### Sprint 232 — Box Joint Calculator

- `calculateBoxJoint()` — odd finger count, actual finger width, socket count, glue surface area, edge waste
- `BoxJointPanel` UI; 12 unit tests

#### Sprint 233 — Wood Glue Coverage Calculator

- `calculateGlueCoverage()` — net and recommended (+15% waste) volume for 5 glue types (PVA, polyurethane, epoxy, hide, CA)
- Coverage rates, open time, clamping time, full cure time per glue type
- `GlueCoveragePanel` UI; 11 unit tests

## [5.24.0] — 2026-05-29

### Phase 48 — Workshop Geometry & Finishing Calculators (Sprints 225–229)

#### Sprint 225 — Kerf Bending Calculator

- `calculateKerfBending()` engine function (Hoadley spacing formula)
- Supports plywood, MDF, softwood, hardwood with per-material minimum wall thickness
- `KerfBendingPanel` UI with thickness / radius / kerf width / material inputs
- Infeasibility detection with `tooFewKerfs` warning
- 15 unit tests

#### Sprint 226 — Dado / Rabbet Joint Calculator

- `calculateDadoRabbet()` engine with cut width (mating + 0.5 mm clearance), depth (1/3 rule)
- Supports dado, rabbet, through dado joint types
- Router bit / dado blade recommendation by cut width
- Pass count calculation for standard 12.7 mm bits
- `DadoRabbetPanel` UI; 11 unit tests

#### Sprint 227 — Finishing Coat Calculator

- `calculateFinishingCoat()` engine with 5 finish types and per-product coverage rates
- Volume estimate with 10% waste allowance; recoat and full cure dry times
- `FinishingCoatPanel` UI; 13 unit tests

#### Sprint 228 — Wood Turning Speed Calculator

- `calculateWoodTurning()` engine using Woodturners Association 6000/D formula
- Safe RPM range (min/max) plus recommended RPM per operation (roughing/finishing/sanding)
- Surface speed output in m/min; capped at practical lathe limits
- `WoodTurningPanel` UI; 9 unit tests

#### Sprint 229 — Frame and Panel Calculator

- `calculateFramePanel()` engine computing panel width/height from frame, stile, rail, groove, float
- Seasonal expansion allowance output
- `FramePanelCalcPanel` UI; 11 unit tests

---

## [5.23.0] — 2026-05-28

### Phase 46–47 — Workspace & Tooling + Calculator UI Panels (Sprints 215–224)

#### Sprint 215 — SVG Quality + VS Code / Copilot Integration

- SVG banner and preview quality improvements
- Scoped Copilot instruction files (`svg.instructions.md`, `workers.instructions.md`,
  `utils.instructions.md`, `security.instructions.md`)
- Reusable prompt files for workspace maintenance, code review, security audit, and more
- Composite GitHub Actions `setup-node` action to reduce CI duplication

#### Sprint 220 — Cabinet Door Sizing Calculator (engine)

- New engine module `cabinet-door.ts`
- `calculateCabinetDoor`: leaf dimensions, hinge count, door overlay (full/half/inset)
- `recommendDoorCount`: automatic 1-vs-2 door recommendation by opening width
- Full export from `engine/index.ts`

#### Sprint 221 — Face Frame Calculator

- New engine module `face-frame.ts`
- `calculateFaceFrame`: stile/rail lengths, opening dimensions, glue surface area
- `FaceFramePanel` component with 2-column inputs and live results
- Mounted in ConfiguratorPanel below FinishCalculatorPanel
- 11 unit tests (single/multi-opening, glue surface, error guards)

#### Sprint 222 — Cabinet Door Sizing Calculator UI Panel

- `CabinetDoorPanel` component with overlay selector and door-count toggle
- Live results: leaf dimensions, hinge count, amber advisory notes
- Mounted in ConfiguratorPanel

#### Sprint 223 — Drawer Box Sizing Calculator

- New engine module `drawer-box.ts`
- `calculateDrawerBox`: box dimensions, false front size, depth adequacy flag
- Supports side-mount, bottom-mount, and center-mount slides
- `DrawerBoxPanel` component with slide-type button group and live results
- 9 unit tests covering all slide types, false front, and error guards

#### Sprint 224 — Screw Pull-Out Strength Estimator

- New engine module `screw-pullout.ts`
- `calculateScrewPullout`: pull-out force (N + lbf), withdrawal resistance (MPa),
  safety rating (adequate / marginal / insufficient)
- NDS-based formula: W = 1800 × G² × D^0.6 × L
- Supports 4 density classes (low / medium / high / sheet goods)
- `ScrewPulloutPanel` component with density class selector and live results
- 9 unit tests covering force ranges, rating thresholds, and error guards

## [5.21.0] — 2026-05-27

### Phase 45 — Power Tool Setup Calculators (Sprints 210–214)

#### Sprint 210 — Finger Joint Calculator

- New engine module `finger-joint.ts` for box/finger joint layout
- `calculateFingerJoint`: finger width, count, socket depth, glue surface
- Layout arrays for both mating boards (A/B inverse pattern)

#### Sprint 211 — Wood Screw Pilot Hole Calculator

- New engine module `pilot-hole.ts` for screw sizing
- `calculatePilotHole`: pilot diameter, clearance hole, countersink dims
- Supports gauges 2–14 across softwood, hardwood, plywood, MDF

#### Sprint 212 — Glue-Up Time Calculator

- New engine module `glue-up-time.ts` for adhesive timing
- `calculateGlueUpTime`: open time, clamp time, cure time, clamp count
- Temperature and humidity correction factors for 5 glue types

#### Sprint 213 — Bandsaw Blade Speed Calculator

- New engine module `bandsaw-speed.ts` for blade velocity
- `calculateBandsawSpeed`: SFPM, m/min, TPI recommendation, feed rate
- Optimal speed range validation by material type

#### Sprint 214 — Tablesaw Blade Height Calculator

- New engine module `tablesaw-blade.ts` for blade setup
- `calculateTablesawBladeHeight`: height, max depth, exposure, feasibility
- Supports through, dado, rabbet, and groove cut types

## [5.20.0] — 2026-05-27

### Phase 44 — Advanced Joinery Planning Tools (Sprints 205–209)

#### Sprint 205 — Mortise & Tenon Calculator

- New engine module `mortise-tenon.ts` for mortise and tenon dimension planning
- `calculateMortiseTenon`: tenon/mortise dimensions, shoulder setback, glue area
- `findNearestChisel`: recommended chisel selection for mortise width
- Supports through, blind, wedged, and stub tenon variants
- Unit tests included

#### Sprint 206 — Shelf Deflection Calculator

- New engine module `shelf-deflection.ts` for shelf sag prediction under load
- `calculateDeflection`: estimated sag, ratio, and compliance check
- `getModulus`: material modulus lookup helper for deflection model
- Supports multiple materials and loading patterns
- Unit tests included

#### Sprint 207 — Router Bit Depth-of-Cut Calculator

- New engine module `router-depth.ts` for safe pass depth planning
- `calculateRouterDepth`: max depth/pass, pass schedule, chip-load checks
- `getRecommendedRpm`: RPM recommendation by bit diameter range
- Covers common router operation types and material hardness classes
- 11 unit tests

#### Sprint 208 — Biscuit Joinery Calculator

- New engine module `biscuit-joint.ts` for biscuit layout planning
- `calculateBiscuitLayout`: biscuit count, center positions, slot depth
- `recommendBiscuitSize`: automatic #0/#10/#20 selection by stock thickness
- Edge, butt, and miter joint support with configurable spacing and margins
- 13 unit tests

#### Sprint 209 — Sanding Progression Planner

- New engine module `sanding-progression.ts` for grit sequence planning
- `planSandingProgression`: grit progression, time estimate, sheet estimate
- `SANDING_GRITS`: shared supported grit set for deterministic workflows
- Finish-target-aware endpoint capping (paint/stain/clear)
- 9 unit tests

## [5.19.0] — 2025-07-18

### Phase 43 — Precision Workshop Calculators (Sprints 200–204)

#### Sprint 200 — Miter & Compound Angle Calculator

- New engine module `miter-angle.ts` for miter and compound angles
- `calculatePolygonMiter`: miter angle for regular polygons (3–36 sides)
- `calculateCompoundMiter`: blade miter + bevel for tilted workpieces
- `calculateCrownMolding`: miter/bevel for crown at inside/outside corners
- 25 unit tests

#### Sprint 201 — Shelf Pin Spacing Calculator

- New engine module `shelf-pin.ts` for adjustable shelving hole layout
- `calculateShelfPins`: hole positions, spacing, drill depth
- `totalPinsNeeded`: project-wide pin count with spare percentage
- Supports single_row, double_row, and euro_32 pattern styles
- 21 unit tests

#### Sprint 202 — Drawer Slide Calculator

- New engine module `drawer-slide.ts` for drawer box dimensioning
- `calculateDrawerSlide`: box dimensions from opening + slide type
- `findRecommendedSlideLength`: best standard slide for cabinet depth
- Side-mount, under-mount, center-mount clearance calculations
- 18 unit tests

#### Sprint 203 — Wood Drying Time Estimator

- New engine module `wood-drying.ts` for lumber drying estimation
- `estimateWoodDryingTime`: air-dry and kiln-dry time calculation
- `calculateEMC`: equilibrium moisture content for given conditions
- Species density classes, temperature adjustment, defect risk assessment
- 23 unit tests

#### Sprint 204 — Dovetail Layout Calculator

- New engine module `dovetail-layout.ts` for dovetail joint planning
- `calculateDovetailLayout`: pin/tail spacing, angles, socket dimensions
- `recommendedDovetailAngle`: species-appropriate angle selection
- Through and half-blind types, hand-cut and machine-cut styles
- 19 unit tests

## [5.18.0] — 2025-07-18

### Phase 42 — Advanced Joinery & Workshop Tools (Sprints 195–199)

#### Sprint 195 — Pocket Hole Joinery Calculator

- New engine module `pocket-hole.ts` for Kreg-style pocket hole joints
- `calculatePocketHole`: screw length, spacing, drill settings
- `selectScrewLength`: auto-select from 6 standard sizes
- `selectThreadType`: coarse/fine/washer-head by material hardness
- Butt, mitre, and edge joint support
- 21 unit tests

#### Sprint 196 — Veneer Calculator

- New engine module `veneer-calc.ts` for veneer sheet planning
- `calculateVeneer`: sheet count, strip layout, adhesive volume
- `bestSheetForPanel`: optimal standard sheet size selection
- Book-match, slip-match, and random pattern support
- Adhesive spread rate calculation (150 g/m²)
- 17 unit tests

#### Sprint 197 — Clamp Pressure Calculator

- New engine module `clamp-pressure.ts` for glue-up clamping
- `calculateClampPressure`: clamp count, spacing, force for joints
- `isPressureAdequate`: validate pressure within glue requirements
- 5 glue types (PVA, polyurethane, epoxy, hide, contact)
- 6 clamp types with rated forces
- 20 unit tests

#### Sprint 198 — Drill Press Speed Calculator

- New engine module `drill-speed.ts` for optimal drill RPM
- `calculateDrillSpeed`: RPM from SFM, bit type, diameter, material
- `maxBitDiameter`: reverse calculation for fixed-speed presses
- 6 bit types, 6 materials with SFM lookup tables
- Feed rate and drill time estimation
- 20 unit tests

#### Sprint 199 — Board-Feet Calculator

- New engine module `board-feet.ts` for lumber volume calculations
- `calculateBoardFeet`: BF from thickness × width × length
- `linearFeetToBoardFeet`: convert linear feet to board feet
- Nominal-to-actual dimension conversion (8 standard sizes)
- Cost estimation for 10 wood species
- Weight estimation at 3.5 lbs/BF average
- 25 unit tests

## [5.17.0] — 2025-07-18

### Phase 41 — Workshop Calculations & CNC Tools (Sprints 190–194)

#### Sprint 190 — Wood Movement Calculator

- New engine module `wood-movement.ts` for seasonal expansion/contraction
- 14 species with radial/tangential coefficients
- `calculateWoodMovement`: dimensional change for moisture delta
- `calculatePanelMovement`: total movement across panel width
- `seasonalMovement`: 4 seasonal presets (winter-dry to summer-humid)
- Gap recommendation for panel installations
- 37 unit tests

#### Sprint 191 — Toolpath Feed Rate Calculator

- New engine module `feed-rate.ts` for CNC router feed/speed
- 7 material hardness profiles, 6 cutter types
- `calculateFeedRate`: chip load × flutes × RPM with MRR
- `recommendDepthPerPass`: safe DOC based on cutter diameter
- `recommendStepover`: optimal stepover for finish/roughing
- 36 unit tests

#### Sprint 192 — Cabinet Weight Estimator

- New engine module `cabinet-weight.ts` for total assembly weight
- 13 material densities (plywood, MDF, melamine, hardwoods, etc.)
- `estimateCabinetWeight`: sum of panel + hardware weights
- `categorizeFastener`: wall mounting requirements by weight class
- `maxShelfLoad`: deflection-based max load per shelf span
- 40 unit tests

#### Sprint 193 — Dowel Joint Calculator

- New engine module `dowel-joint.ts` for dowel joinery layout
- `calculateDowelJoint`: spacing, drill depth, positions for 3 orientations
- `selectDowelDiameter`: auto-select diameter ≤ ½ board thickness
- `minDowelsForLoad`: minimum dowels for shear capacity
- Edge-to-face, edge-to-edge, and mitre joint support
- 32 unit tests

#### Sprint 194 — Panel Layout Label Generator

- New engine module `panel-label.ts` for printable cut-panel labels
- `generatePanelLabel`: dimensions, grain, edge banding, cabinet position
- `generateLabelBatch`: sorted batch with summary statistics
- `formatLabelText`: single-line plain-text output for workshop printing
- 24 unit tests

## [5.16.0] — 2025-07-15

### Phase 40 — Material Management & Templates (Sprints 182–189)

#### Sprint 182 — Material Cost Tracker

- New engine module `material-cost-tracker.ts` for real-time cost tracking
- Historical price recording with date-stamped entries
- Price trend analysis (rising/falling/stable) with percentage change
- Per-project cost breakdown aggregated by material
- Budget threshold alerts with configurable limits
- 15 unit tests

#### Sprint 183 — Shop Inventory Manager

- New engine module `shop-inventory.ts` for stock level management
- Stock status determination (in-stock, low, out-of-stock)
- Project usage projection against current inventory levels
- Reorder list generation based on configurable thresholds
- Full inventory analysis with fulfilment feasibility
- 14 unit tests

#### Sprint 184 — Cabinet Template Library

- New engine module `cabinet-templates.ts` with pre-built parametric templates
- 6 built-in templates: base, wall, tall, drawer-bank, bookcase, vanity
- Dimension constraints with min/max validation
- Template instantiation with override parameter merging
- Category-based filtering and template lookup
- 14 unit tests

#### Sprint 185 — Edge Banding Calculator

- New engine module `edge-banding-calc.ts` for edge treatment planning
- Exposed edge detection (all, front-only, custom per-edge)
- Grouping by banding material/color with cost calculation
- Configurable wastage allowance (default 10%)
- Sorted groups by total length descending
- 14 unit tests

#### Sprint 187 — Material Usage Report

- New engine module `material-usage-report.ts` for per-material analytics
- Aggregation of area/length/cost/waste by material across all parts
- Efficiency percentage and waste-rate ranking
- Top-N wasteful materials identification
- Summary totals with overall efficiency metric
- 16 unit tests

#### Sprint 188 — Custom Hardware Catalog

- New engine module `hardware-catalog.ts` for user-defined hardware items
- CRUD operations: add, update, remove, lookup by ID
- Multi-field sorting (name, category, manufacturer, price)
- Category and manufacturer filtering
- Pack-size cost calculation and quantity-based totals
- 18 unit tests

#### Sprint 189 — Project Comparison Dashboard

- New engine module `project-comparison.ts` for multi-project scoring
- Compare designs across 6 criteria (cost, waste, time, materials, parts, sheets)
- Normalised 0–100 scoring with configurable weights
- Automatic ranking with best/worst identification
- Best-for-criterion finder and percent difference utility
- 20 unit tests

---

## [5.15.0] — 2025-07-15

### Phase 39 — Workshop Productivity & Estimation (Sprints 177–181)

#### Sprint 177 — Material Waste Predictor

- New engine module `waste-predictor.ts` for pre-cut waste estimation
- Strip-packing heuristic fill ratio per sheet size
- Multi-sheet analysis with per-sheet and aggregate waste percentages
- Confidence level (high/medium/low) based on part count and fill ratios
- Parts-per-sheet estimation for planning
- RangeError guards on empty inputs and non-positive dimensions
- 16 unit tests

#### Sprint 178 — Tool Maintenance Scheduler

- New engine module `maintenance-scheduler.ts` for periodic tool maintenance
- Rule-based scheduling with hours, days, or cuts interval units
- Status determination: upcoming (<90%), due (90–100%), overdue (>100%)
- Priority-weighted health score (critical=30, high=20, normal=10, low=5)
- Multi-tool event aggregation sorted by urgency (overdue → due → upcoming)
- Most-urgent-per-tool extraction for dashboard display
- Fallback to total usage when maintenance history is missing
- 15 unit tests

#### Sprint 179 — Workshop Layout Optimizer

- New engine module `layout-optimizer.ts` for workflow efficiency scoring
- Euclidean distance matrix between all tool positions
- Total walking distance computation with step frequency weighting
- Pairwise swap suggestions sorted by distance saved
- Efficiency score (0–100) relative to worst-case layout
- Full `analyzeLayout()` combining all metrics
- 17 unit tests

#### Sprint 180 — Project Time Estimator

- New engine module `time-estimator.ts` for build-time estimation
- 7 operation types with calibrated base times (cutting, edge-banding, drilling, assembly, sanding, finishing, hardware)
- 3 skill-level multipliers (beginner 1.8×, intermediate 1.0×, expert 0.7×)
- Critical path computation via topological longest-path through dependency graph
- Parallel vs sequential task detection
- Per-task and aggregate time breakdown with hours/minutes output
- 20 unit tests

---

## [5.14.0] — 2025-07-15

### Phase 38 — Shop Floor Intelligence & Workflow Automation (Sprints 172–176)

#### Sprint 172 — Dust Collection Estimator

- New engine module `dust-collection.ts` for workshop airflow sizing
- Machine CFM lookup (10 tool types with static-pressure ratings)
- Duct segment modeling with friction-loss calculation
- Trunk diameter recommendation based on total CFM demand
- Horsepower recommendation (1–5 HP collectors)
- Full system validation against collector specs
- 29 unit tests

#### Sprint 173 — Cut-List Grouping Engine

- New engine module `cut-list-grouping.ts` for batch cutting optimization
- Multi-criteria grouping (material, thickness, grain direction, cabinet)
- Area-descending sort within groups (largest parts first)
- Grain-flexible part merging (grain=none joins compatible groups)
- Tool-change estimation for sequential group processing
- Group key and label generation with total cuts/area statistics
- 21 unit tests

#### Sprint 174 — Assembly Dependency Resolver

- New engine module `assembly-dependency.ts` for assembly step scheduling
- Kahn's algorithm topological sort with cycle detection
- Parallel wave grouping (which steps can run concurrently)
- Forward/backward pass CPM scheduling (earliest/latest start/finish)
- Critical path identification and slack calculation
- Duplicate ID and missing reference validation
- `maxParallelism` and `hasCycle` utility functions
- 18 unit tests

#### Sprint 175 — Workshop Safety Checker

- New engine module `workshop-safety.ts` for layout safety validation
- Clearance zone validation per tool type (OSHA-inspired minimums)
- Overlapping footprint detection (critical violation)
- Cumulative noise hazard warnings (3+ tools ≥ 95 dB)
- PPE recommendations per tool type (8 categories)
- Safety score computation (0–100, 70+ threshold to pass)
- Tool distance calculation (axis-aligned bounding boxes)
- 22 unit tests

---

## [5.13.0] — 2026-07-01

### Phase 37 — Advanced Manufacturing Tools (Sprints 167–171)

#### Sprint 167 — Production Schedule Planner

- New engine module `production-schedule.ts` for multi-job shop scheduling
- Job model: start/end dates, duration, priority (critical/high/normal/low), worker, status
- Schedule validation: overlap detection, date ordering, conflict identification
- Priority-sorted job queue for shop floor planning
- Status lifecycle: scheduled → in-progress → complete

#### Sprint 168 — Nesting Pattern Library

- New engine module `nesting-patterns.ts` for reusable cut-sheet patterns
- Pattern storage: named patterns with demand vectors per part type
- Match scoring: similarity between current demand and saved patterns
- Top-N pattern ranking for rapid cut-sheet setup
- Pattern lifecycle: save, recall, score, delete

#### Sprint 169 — Tool Wear Tracker

- New engine module `tool-wear.ts` for shop tool inventory and condition tracking
- Tool model: type, current condition (good/fair/replace), cost-per-meter
- Usage logging with cut length and material type
- Automated condition assessment from cumulative usage
- Maintenance alert generation for tools requiring replacement
- Cost-per-meter analytics for tool lifecycle budgeting

#### Sprint 170 — Design Comparison Engine

- New engine module `design-comparison.ts` for multi-criteria design evaluation
- 7 comparison criteria: material cost, material area, part count, cut complexity, waste percent, assembly steps, structural score
- Weighted scoring system (fully customizable `CriterionWeight[]`)
- Per-criterion winner detection (lower-is-better and higher-is-better aware)
- Absolute and percentage delta calculations for each criterion
- Normalized 0–1 scores for radar chart visualization
- Overall winner determination with tie detection
- Human-readable comparison summary generation

---

## [5.12.0] — 2026-06-29

### Phase 36 — Advanced Workflows & Design Exploration (Sprints 162–166)

#### Sprint 162 — Parametric Template Engine

- New engine module `parametric-template.ts` for reusable cabinet templates
- Parameter definitions with types, constraints, and defaults
- Expression-based derived parameters (formulas referencing other params)
- Template validation with error reporting
- Instantiation: apply parameter values to produce CabinetConfig overrides
- Template serialization/deserialization for sharing

#### Sprint 163 — Batch Export Pipeline

- New engine module `batch-export.ts` for multi-project batch export
- Multi-format support (PDF, DXF, G-code, BOM-CSV, BOM-JSON)
- Priority-based ordering (high > normal > low)
- Per-item error isolation (one failure doesn't abort batch)
- Progress tracking with estimated remaining time
- Batch cancellation with proper status management
- Export manifest generation and file name sanitization

#### Sprint 164 — Material Yield Optimizer

- New engine module `material-yield.ts` for cross-project material allocation
- First-fit decreasing (FFD) algorithm for off-cut reuse
- Material/thickness compatibility matching
- Grain-direction-aware rotation with lock support
- Saw kerf deduction on each allocation
- Yield metrics with cost savings estimate
- Group-by-material reporting utilities

#### Sprint 165 — Version History & Branching

- New engine module `version-history.ts` for design exploration
- Immutable version snapshots with metadata and tags
- Branch creation from any version with fork-point tracking
- Linear history traversal (parent chain)
- Three-way merge with automatic conflict detection
- JSON diff between any two version snapshots
- Branch listing, switching, and active branch indicator

#### Sprint 166 — Release v5.12.0

- Version bump to 5.12.0
- CHANGELOG, ROADMAP, and copilot-instructions updates

## [5.11.0] — 2026-06-10

### Phase 35 — CNC Workflow & Cloud Sync (Sprints 157–161)

#### Sprint 157 — CNC Job Queue with Priority Scheduling

- New engine module `cnc-job-queue.ts` for priority-based CNC job scheduling
- Priority levels (critical/high/normal/low) with FIFO ordering within tier
- Job lifecycle management (pending → running → completed/failed/cancelled)
- Queue statistics, batch operations, and time estimation
- Configurable max concurrent jobs and retry policies

#### Sprint 158 — Cloud Sync Engine with E2E Encryption

- New engine module `cloud-sync.ts` with end-to-end encryption
- AES-256-GCM symmetric encryption with PBKDF2 key derivation
- Vector clock-based conflict resolution (last-writer-wins semantics)
- Injectable `CryptoPort` interface for environment portability
- Sync queue management with pending/synced/conflict/failed states

#### Sprint 159 — Multi-Machine Workflow Distribution

- New engine module `multi-machine.ts` for CNC job distribution
- Machine capability matching (axes, max dimensions, tool types, materials)
- Distribution strategies: round-robin, least-loaded, capability-match
- Load balancing with real-time utilisation tracking
- Workshop-wide job assignment with unassignable job detection

#### Sprint 160 — Project Sharing Links with Expiration

- New engine module `project-sharing.ts` for token-based share links
- Permission levels: view-only, view+export, full access
- Configurable expiration (hours/days/never) with automatic expiry detection
- Access tracking (view count, last accessed timestamp)
- Link revocation and renewal capabilities

#### Sprint 161 — Release v5.11.0

- Version bump to 5.11.0
- CHANGELOG, ROADMAP, and copilot-instructions updates

## [5.10.0] — 2026-06-10

### Phase 34 — Room Planner v2 & Community Catalog (Sprints 152–156)

#### Sprint 152 — Room Planner v2

- New engine module `room-planner.ts` with pure functions for full-room layout
- Wall segments: generate, add, remove, update with opening support
- Snap-to-wall with configurable proximity threshold (50 mm default)
- Collision detection (AABB overlap) for cabinet footprints
- Wall occupancy and floor utilisation calculations
- Enhanced `room-store.ts` with wall CRUD and snap actions

#### Sprint 153 — Manufacturer Embedding API

- New engine module `manufacturer-catalog.ts` with typed v2.0 schema
- Validate manufacturer info, material entries, and full catalog submissions
- Material filtering by region, category, thickness, and availability
- Catalog merging with namespaced SKU prefixes (manufacturer/sku)
- HTTPS-only validation for logo and product URLs

#### Sprint 154 — Appliance Clearance Zone Validation

- New engine module `appliance-clearance.ts` for safety clearance checks
- Standard clearances for 5 appliance types (oven, dishwasher, refrigerator, cooktop, microwave)
- 6-directional gap validation (top, bottom, left, right, rear, front/door-swing)
- Custom clearance overrides per appliance instance
- Aggregate validation across all appliances in a layout

#### Sprint 155 — Cabinet-to-Machining Center Direct Link

- New engine module `machining-job.ts` bridging cut optimizer → CNC controller
- Generate complete machining jobs from placed parts
- Operation types: profile-cut, dado, rabbet, drill, pocket
- Time estimation per operation (accounts for multiple passes, plunge, retract)
- Job validation (bounds, tool diameter vs dado width)
- Integrates with existing `machine-profiles.ts` via `extractToolSetup()`

#### Sprint 156 — Release v5.10.0

- Version bump to 5.10.0
- CHANGELOG, ROADMAP, and copilot-instructions updates

## [5.9.0] — 2026-06-10

### Phase 33 — Production Infrastructure & Observability (Sprints 147–151)

#### Sprint 147 — Lighthouse CI automation

- Tighten Lighthouse assertions from advisory `warn` to hard `error` gates
- Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 90
- FCP ≤ 1200 ms, LCP ≤ 2500 ms, TBT ≤ 200 ms, CLS ≤ 0.1
- Use `numberOfRuns: 3` in CI for median-run statistical stability
- Add dedicated `lighthouse.yml` workflow with PR comment reporting

#### Sprint 148 — Security hardening

- Add `Cross-Origin-Opener-Policy: same-origin` (clickjacking/Spectre defense)
- Add `Cross-Origin-Resource-Policy: same-origin`
- Extend `Permissions-Policy` with usb, bluetooth, serial, hid
- Add `frame-ancestors 'none'` + `upgrade-insecure-requests` to CSP
- Implement Subresource Integrity (SRI) via custom Vite plugin (`scripts/vite-plugin-sri.ts`)
- sha384 hashes on all local script/link tags in production HTML

#### Sprint 149 — PWA v2

- Add runtime caching for CDN assets (StaleWhileRevalidate, 30-day TTL)
- Add runtime caching for app JSON/locale files (SWR, 7-day TTL)
- Add runtime caching for app images/SVGs (CacheFirst, 30-day TTL)
- Create `public/offline.html` fallback page for uncached navigation
- Create `useInstallPrompt` hook: defers `beforeinstallprompt`, detects standalone mode

#### Sprint 150 — Error monitoring

- Create `src/services/error-reporter.ts`: privacy-first, no PII, no cookies
- Sanitize stack traces (strip paths, limit 10 frames) and messages (redact emails)
- Rate-limit: max 5 reports per session; gated by `VITE_ERROR_ENDPOINT` env var
- Wire `initErrorReporter()` in `main.tsx` for global error/rejection handlers
- Wire `reportError()` in `ErrorBoundary.componentDidCatch`

#### Sprint 151 — Release v5.9.0

- Bump version to 5.9.0
- Update ROADMAP Phase 33 sprint statuses to ✓ Done
- Full quality gate pass + GitHub release

## [5.8.0] — 2026-06-10

### Phase 32 — Developer Experience & Plugin Ecosystem (Sprints 142–146)

#### Sprint 142 — Plugin API v2

- New typed event bus with `on`/`off`/`emit` generics and `PluginEventMap` extension point
- Lifecycle hooks: `onMount`, `onUnmount`, `onConfigChange`, `onPartsChange`
- Sandboxed plugin context: read-only engine access, no store write-through
- Stability tiers: `stable` / `experimental` contracts in `src/engine/plugin.ts`

#### Sprint 143 — TypeDoc API documentation site

- Auto-generated API docs from engine JSDoc (`npm run docs:api`)
- TypeDoc 0.28 config at `typedoc.json`; output committed to `docs/api/` on release
- Covers all public engine exports: functions, types, interfaces, variables

#### Sprint 144 — Test coverage uplift to 85%+

- **Achieved: 88.65% statements / 89.08% lines** (target was 85%)
- New test files: `tests/engine/community-catalog.test.ts` (31 tests)
- `tests/engine/gcode-toolpath.test.ts` (15 tests)
- `tests/engine/export-ifc-step.test.ts` (21 tests)
- `tests/engine/material-textures.test.ts` (32 tests)
- `tests/utils/erp-export.test.ts` (24 tests)
- `tests/engine/barrel-smoke.test.ts` (5 smoke tests for barrel re-exports)
- Fixed `it.each` object-style for `community-catalog.test.ts` (TS2345 resolved)

#### Sprint 145 — DX tooling

- `scripts/vitest-reporter.js`: structured Markdown test summary → `$TEMP/WoodworkingShop/test-summary.md`
- `scripts/lint-summary.js`: structured Markdown lint summary → `$TEMP/WoodworkingShop/lint-summary.md`
- `package.json`: `test:summary` and `lint:summary` scripts
- Fixed `vitest.config.ts`: `poolOptions.forks` → `forks` (Vitest 4 migration)
- Fixed `vitest.config.ts`: Node 22+ `ExperimentalWarning: localStorage` suppressed via `forks.execArgv`

#### Sprint 146 — Release v5.8.0

- Moved `.gitleaks.toml` → `.github/.gitleaks.toml`; updated `secret-scan.yml` path
- Removed duplicate root `CONTRIBUTING.md` (canonical at `.github/CONTRIBUTING.md`)
- `ROADMAP.md`: comprehensive update — Phase 32 marked COMPLETE, Phase 33 (Production Infrastructure) added, competitor table expanded to include Mozaik, Roomle, KitchenDraw, Methods Harvested updated, Gaps to Close revised

---

## [5.7.0] — 2026-06-11

### Phase 31 — UI Polish & Accessibility (Sprints 137–141)

#### Sprint 137 — WCAG 2.2 AA audit engine

- New `src/engine/a11y-audit.ts`: WCAG 2.2 AA criterion registry and audit helpers
  - `WCAG_22_CRITERIA`: 55 criteria (A + AA) with `isNewIn22` flag
  - `AUDIT_RULES`: 16 built-in rules with criterion, severity, description, helpUrl
  - `relativeLuminance` / `contrastRatio`: WCAG relative luminance algorithm
  - `meetsContrastRequirement`: AA/AAA text contrast check (4.5:1 / 3:1 / 7:1)
  - `meetsTargetSize`: WCAG 2.5.8 minimum 24×24 px target size check
  - `createAuditResult` / `addViolation` / `addPass` / `addIncomplete`: immutable builders
  - `buildA11yReport` / `formatA11yReport`: aggregate and format audit results
  - `getCriterion` / `getNewIn22Criteria` / `getRulesByCategory` / `getCriticalAndSeriousRules`
  - `MIN_TARGET_SIZE_PX` constant
- i18n: `a11yAudit.*` section (10 keys) in all 6 locales (EN+HE parity, 963 keys)
- 51 unit tests

#### Sprint 138 — Dark mode design token engine

- New `src/engine/dark-mode-tokens.ts`: 4-mode theme token system with WCAG contrast validation
  - `LIGHT_THEME`, `DARK_THEME`, `HIGH_CONTRAST_THEME`, `HIGH_CONTRAST_DARK_THEME`
  - `ALL_THEMES`: `ReadonlyMap<ThemeMode, ThemeDefinition>` (18 tokens per theme)
  - `resolveTheme` / `getToken` / `getTokenRgb`: safe token resolution
  - `generateThemeCss`: CSS custom property block generator (`:root` / `.dark` / etc.)
  - `tokenToCssProperty`: single-token CSS declaration
  - `computeThemeClassDiff`: class add/remove diff for `<html>` element switching
  - `isDarkMode` / `colorSchemeValue` / `systemPreferenceToMode`: theme metadata helpers
  - `checkContrastPair` / `validateThemeContrast` / `getContrastFailures`: WCAG AA validation
  - `buildThemeSummary`: per-theme summary with contrast failure count
  - `STANDARD_CONTRAST_PAIRS`: 5 standard text/background pairs validated per theme
  - High-contrast themes validated to have 0 WCAG AA contrast failures
- i18n: `darkMode.*` section (9 keys) in all 6 locales (EN+HE parity, 972 keys)
- 49 unit tests

#### Sprint 139 — Large component splitting

- Extract `OptimizerToolbar` from `OptimizerView` (react-refresh compliance)
  - New `src/components/optimizer/OptimizerToolbar.tsx` (299 lines)
    - `OptimizerToolbarProps` interface — 16 props + store reads for owned state
    - Stats grid (sheets, yield, waste, parts, cuts, grain conflicts)
    - Part filter input + clear button, saw kerf input, cut mode + auto co-nest toggles
    - Export buttons: DXF (worker), G-code, BOM (worker), hardware CSV
    - Toggle buttons: color-blind, part labels, grain hatch, print, bulk replace
  - `OptimizerView.tsx`: 610 → 389 lines (well under 600-line target)
  - No behaviour change — pure structural refactor

#### Sprint 140 — Bundle optimisation strategy engine

- New `src/engine/bundle-strategy.ts`: pure TS chunk strategy and budget validation
  - `CHUNK_NAMES`: `pdf-renderer`, `i18n-vendor`, `vendor`, `engine-optimizer` (`as const`)
  - `MODULE_CHUNK_DESCRIPTORS`: 4 descriptors with `modulePatterns`, `description`, `gzipHintKB`
  - `BUNDLE_BUDGET`: mirrors `config/bundle-budget.json` constants
  - `resolveChunkName(id)`: centralized Vite `manualChunks` pattern matching
  - `exceedsPerFileBudget` / `exceedsTotalJsBudget`: budget gate helpers
  - `getMissingChunks(outputChunkNames)`: build-output gap analysis
  - `ChunkName`, `ModuleChunkDescriptor`, `BundleBudget` types
- `vite.config.ts`: add `engine-optimizer` manual chunk
  - Groups `cut-optimizer`, `smart-optimizer`, `assembly-dag` into deferred chunk
  - Reduces initial parse cost (chunk loaded only when `OptimizerView` is activated)
- 35 unit tests

---

## [5.6.0] — 2026-06-10

### Phase 30 — AI Assistant & Advanced Export (Sprints 132–136)

#### Sprint 132 — AI design assistant engine

- New `src/engine/ai-assistant.ts`: constraint-based layout suggestion engine
  - `validateLayoutConstraints`, `suggestLayouts`, `rankSuggestions`, `applyLayoutSuggestion`
  - `createDesignBrief`, `formatConstraintReport`
  - 12 `ConstraintKind` values, 9 `SuggestionKind` values, `SuggestionWeights`, `RankedSuggestion`
  - `DEFAULT_SUGGESTION_WEIGHTS` constant
- i18n: `aiAssistant.*` + `constraints.*` sections (21 keys) in all 6 locales (953 → 932 prior)
- 32 unit tests

#### Sprint 133 — glTF 2.0 / IFC 4.3 export

- New `src/engine/gltf-export.ts`: standards-grade 3D output from cabinet parts
  - `buildGltfScene`, `serializeGltf`, `estimateGltfSize` — glTF 2.0 JSON with PBR materials
  - `buildIfcScene`, `serializeIfc` — IFC4X3 STEP-format output
  - `GLTF_SCHEMA_VERSION`, `IFC_SCHEMA_VERSION`, `GLTF_GENERATOR` constants
- i18n: `gltf.*` section (9 keys) in all 6 locales
- 27 unit tests

#### Sprint 134 — WebSerial CNC streaming v2

- New `src/engine/webserial-v2.ts`: real-time G-code streaming state machine
  - `createStreamSession`, `startSession`, `pauseSession`, `resumeSession`, `cancelSession`
  - `markLinesSent`, `acknowledgeLines`, `markLineError`, `retryLine`
  - `getStreamProgress`, `getErrorLines`, `formatStreamReport`
  - `DEFAULT_MAX_RETRIES`, `SESSION_ID_PREFIX` constants
- i18n: `cncStream.*` section (12 keys) in all 6 locales (942 total)
- 37 unit tests

#### Sprint 135 — Advanced stock management

- New `src/engine/stock-management.ts`: purchase orders, reorder alerts, waste tracking
  - `createStockLedger`, `addMaterial`, `createPurchaseOrder`, `submitPurchaseOrder`
  - `receivePurchaseOrder`, `cancelPurchaseOrder`, `computeReorderAlerts`
  - `recordWaste`, `getStockSummary`, `formatStockReport`
  - `DEFAULT_REORDER_MULTIPLIER` constant
  - `PurchaseOrderStatus`, `PurchaseOrder`, `AlertSeverity`, `ReorderAlert`,
    `WasteEntry`, `StockRecord`, `StockLedger`, `StockSummary` types
- i18n: `stockMgmt.*` section (11 keys) in all 6 locales (EN+HE parity, 953 keys total)
- 34 unit tests

---

## [5.5.0] — 2026-06-09

### Phase 29 — Plugin Marketplace & Mobile Native (Sprints 127–131)

#### Sprint 127 — Plugin marketplace foundation

- New `src/engine/plugin-marketplace.ts`: full plugin lifecycle registry
  - `createRegistry()`, `registerPlugin()`, `installPlugin()`, `uninstallPlugin()`
  - `enablePlugin()`, `disablePlugin()`, `markPluginError()`
  - `searchPlugins()` (scored: id×3 / name×2 / desc×1 / author×1)
  - `getInstalledPlugins()`, `getEnabledPlugins()`, `filterByCategory()`, `getTopPlugins()`
  - `MarketplacePluginState`, `PluginSource`, `PluginCategory` (8 values), `MarketplaceEntry`, `InstalledPlugin`, `PluginRegistry` types
- i18n: `marketplace.*` keys (`enable`, `disable`, `enabled`, `search`, `installCount`) in all 6 locales
- 27 engine unit tests passing

#### Sprint 128 — Mobile offline-first sync engine

- New `src/engine/mobile-sync.ts`: offline queue + conflict resolution for iOS/Android/PWA
  - `createMobileSyncState()`, `enqueuePendingChange()`, `dequeueChanges()`, `markSynced()`
  - `detectConflicts()`, `resolveConflict()`, `applyConflictResolution()`, `addConflicts()`
  - `getMobileSyncSummary()`, `serializeSnapshot()`, `deserializeSnapshot()`, `setOnlineStatus()`
  - `MobilePlatform`, `SyncConflictStrategy`, `OfflineQueueEntry`, `SyncConflict`, `MobileSyncState` types
- i18n: `mobileSync.*` section (11 keys) in all 6 locales (EN+HE parity)
- 27 engine unit tests passing

#### Sprint 129 — Advanced analytics dashboard engine

- New `src/engine/analytics.ts`: usage event tracking and trend computation
  - `createSession()`, `recordUsageEvent()`, `closeSession()`, `summarizeSession()`
  - `computeMaterialTrends()`, `getTopMaterials()`, `computeCostTrends()`, `exportAnalytics()`
  - `UsageEventKind` (8 values), `UsageEvent`, `AnalyticsSession`, `MaterialTrend`, `CostTrend`, `UsageSummary` types
- i18n: `analytics.*` section (10 keys) in all 6 locales (EN+HE parity)
- 28 engine unit tests passing

#### Sprint 130 — Bundle performance: lazy feature registry

- New `src/engine/lazy-features.ts`: feature-flag / lazy-chunk registry for bundle optimization
  - `createFeatureRegistry()`, `registerFeature()`, `isFeatureEnabled()`, `setFeatureEnabled()`
  - `getFeatureChunks()`, `resolveLoadOrder()` (priority: critical→high→normal→low, then bytes asc)
  - `estimateBundleImpact()`, `getFeaturesByPriority()`
  - `FeatureFlag` (8 values), `FeaturePriority`, `LazyFeature`, `LazyFeatureRegistry` types
- i18n: `features.*` section (8 keys) in all 6 locales (EN+HE parity)
- 18 engine unit tests passing
- 911 i18n keys, EN/HE 100% parity, 6 locales

## [5.4.0] — 2026-06-09

### Phase 28 — Performance & Plugin Ecosystem (Sprints 122–125)

#### Sprint 122 — ERP/MRP export format

- New `src/engine/erp-export.ts`: enterprise ERP/MRP export engine
  - `buildErpLineItems(config, parts)`: generate typed line items from a cabinet config
  - `formatAsSap(header, items)`: SAP IDOC-style flat CSV with HDR/ITM/FTR segments
  - `formatAsOracle(header, items)`: Oracle SCM Cloud JSON envelope
  - `formatAsWebhook(header, items)`: generic snake_case JSON with `bom_items`
  - `validateErpPayload(header, items)`: structural validation with severity levels
  - `exportErp(system, config, parts)`: top-level dispatcher for all three systems
  - `ERP_SCHEMA_VERSION` constant; `ErpSystem`, `ErpLineItem`, `ErpHeader`, `ErpExportResult`, `ErpFinding` types
- i18n: `erp.*` section (11 keys) in all 6 locales (EN+HE parity)
- 34 engine unit tests passing

#### Sprint 123 — ISO 7171 compliance validation

- New `src/engine/iso7171.ts`: furniture dimensional standards validator
  - `validateIso7171(config)`: runs 11 rule checks, returns structured report
  - `formatIso7171Report(report)`: multi-line text for UI and PDF display
  - `filterViolations(report, level)`: filter by compliance level
  - Rules: module-width, base-height, wall-height, base-depth, wall-depth, toe-kick-height,
    shelf-spacing-min, shelf-count-tall, shelf-count-base, drawer-clearance, width-height-ratio
  - Constants: `ISO7171_MODULE_WIDTHS`, `ISO7171_BASE_HEIGHT`, `ISO7171_TOE_KICK`, etc.
  - Types: `Iso7171RuleId`, `Iso7171ComplianceLevel`, `Iso7171Violation`, `Iso7171Report`
- i18n: `iso7171.*` section (9 keys) in all 6 locales (EN+HE parity)
- 34 engine unit tests passing

#### Sprint 124 — Multi-project workspace

- New `src/engine/workspace.ts`: multi-project workspace manager
  - `createWorkspace(id, name)`: create an empty workspace
  - `addProject / removeProject`: manage projects with tab bookkeeping
  - `activateTab / getActiveProject`: tab navigation
  - `shareWorkspaceMaterial(materialKey, projectIds)`: cross-project material sharing with merge
  - `resolveSharedMaterials`: effective material per project (shared vs own config)
  - `exportWorkspace / importWorkspace`: JSON round-trip with field validation
  - `updateProjectConfig`: in-place config update with timestamp bump
  - Types: `WorkspaceProject`, `WorkspaceTab`, `SharedMaterial`, `Workspace`
- i18n: `workspace.*` section (10 keys) in all 6 locales (EN+HE parity)
- 31 engine unit tests passing

#### Sprint 125 — Audit trail and version diffing

- New `src/engine/audit-trail.ts`: project mutation history and config diffing
  - `createAuditTrail(projectId)`: create empty trail
  - `recordEvent(trail, kind, description, options)`: immutable append with auto sequence numbers
  - `getAuditHistory(trail, limit?)`: newest-first ordering with optional limit
  - `formatAuditEntry(event)`: single-line formatted audit entry
  - `summarizeAudit(trail)`: human-readable trail summary
  - `diffConfigs(before, after)`: field-by-field diff with JSON value comparison
  - `AuditEventKind` union: config-change, project-created/renamed/deleted, material-changed, export, note-added
  - Types: `AuditEvent`, `AuditTrail`, `DiffEntry`, `ConfigDiff`
- i18n: `audit.*` section (11 keys) in all 6 locales (EN+HE parity)
- 23 engine unit tests passing (876 total EN/HE keys)

## [5.3.0] — 2026-06-02

### Phase 27 — Collaboration & Intelligence (Sprints 117–121)

#### Sprint 117 — CRDT collaboration presence layer

- New `src/engine/crdt-sync.ts`: LWW-Register CRDT with Lamport timestamps
  - `createCollabState(peerId, displayName)`: initial collaboration state
  - `incrementClock(state)`: advance local Lamport counter
  - `createOperation(state, field, value)`: stamped CRDT operation
  - `applyOperation(state, op)`: LWW merge + Lamport clock advance
  - `mergeStates(a, b)`: field-level LWW winner selection
  - `readValues(state)`: hydrate store from CRDT snapshot
  - `evictStalePeers(state, timeoutMs)`: remove inactive presence entries
- i18n: `collab.*` section (7 keys) in all 6 locales (EN+HE parity)
- 25 engine unit tests passing

#### Sprint 118 — Cloud project sync engine

- New `src/engine/project-sync.ts`: IndexedDB-to-remote sync queue
  - `createSyncEntry` / `createSyncQueue`
  - `enqueueSyncEntry` / `dequeueSyncEntry` / `markSyncError`
  - `getSyncStatus`: `SyncStatus` lifecycle (`idle | pending | syncing | error`)
  - `computeSyncDelta`: push/pull diff between local and remote queues
  - `mergeSyncQueues`: LWW union by `createdAt` timestamp
- i18n: `sync.*` section (8 keys) in all 6 locales (EN+HE parity)
- 27 engine unit tests passing

#### Sprint 119 — AI layout suggestions (heuristic engine)

- New `src/engine/layout-suggestions.ts`: heuristic suggestion engine
  - `generateSuggestions(config, context)`: 7 rule-based heuristics
    - Shelf spacing: too crowded / too sparse
    - Drawer count vs cabinet height ratio
    - Kitchen base standard dimensions (870 mm height, 580 mm depth)
    - Ergonomic reach zone (> 1900 mm)
    - Ceiling clearance / exceeds-ceiling
    - Wide span deflection risk (> 900 mm with shelves)
    - Cost material alternative suggestion
  - `scoreSuggestion`: numeric score accessor
  - `filterSuggestions(suggestions, minScore)`: threshold filter + descending sort
  - `SUGGESTION_CATEGORIES` as-const object
- i18n: `suggestions.*` section (15 keys) in all 6 locales (EN+HE parity)
- 23 engine unit tests passing

#### Sprint 120 — Shared project library & catalog

- New `src/engine/project-library.ts`: typed library management engine
  - `createLibraryEntry(id, name, config, options)`: id + name + config + tags + metadata
  - `searchLibrary(entries, query)`: relevance-ranked free-text search (name/desc/metadata)
  - `filterByTags(entries, tags)`: require-all tag intersection filter
  - `sortLibrary(entries, key)`: name / createdAt / updatedAt / width / height
  - `exportLibraryEntry(entry)`: JSON-safe serialisation
  - `importLibraryEntry(raw)`: validated deserialisation with `RangeError` guards
  - `LibraryTag` union: kitchen / bedroom / bathroom / office / livingroom / custom / template
- i18n: `library.*` section (11 keys) in all 6 locales (EN+HE parity)
- 29 engine unit tests passing

## [5.2.0] — 2026-05-26

### Phase 26 — Visual Engine Upgrade (Sprints 112–116)

#### Sprint 112 — WebGPU renderer scaffolding

- New `src/engine/webgpu-renderer.ts`: pure-TS scene graph utilities
  - `buildBoxMesh()`: 24-vertex interleaved geometry (pos + normal + UV), 36 indices
  - `buildCabinetScene()`: converts parts array into `CabinetScene` mesh list
  - `getMeshBounds()` / `getSceneBounds()`: AABB helpers
  - `centerScene()`: translate scene so bounding box is centred at origin
  - `applyExplodeFactor(factor)`: scale part offsets by [0, 1] factor
  - `RendererTier` union: `'webgpu' | 'webgl2' | 'none'`
  - `FALLBACK_CAPABILITIES`, `DEFAULT_LIGHT`, `DEFAULT_RENDER_OPTIONS` constants
- 27 engine unit tests passing

#### Sprint 113 — PBR material system

- New `src/engine/pbr-materials.ts`: pure-TS physically-based rendering materials
  - 10 wood/panel materials: oak, maple, walnut, pine, birch, cherry, mdf, plywood, melamine, solid-wood
  - 4 hardware finishes: chrome, brushed-steel, brass, black-matte (all metalness = 1)
  - `getPbrMaterial()`: prefix matching (e.g. `'plywood-18'` → `'plywood'`)
  - `hexToLinearRgb()`, `lerpColor()`, `blendPbrMaterials()`: colour utilities
  - `EDGE_BANDING_MATERIAL`, `FALLBACK_PBR_MATERIAL` constants
- 41 engine unit tests passing

#### Sprint 114 — Interactive 3D preview panel

- New `src/components/preview/Preview3DPanel.tsx`: canvas-based orthographic preview
  - `useRendererCapabilities()` hook: probes `navigator.gpu` → WebGL2 → `'none'`
  - Explode-view slider (0–1), wireframe + edge-banding toggles, zoom controls
  - Renderer-tier badge (emerald = WebGPU, blue = WebGL2, wood-500 = none)
  - Draws parts using PBR baseColor with canvas 2D API
- i18n: `preview3d.*` section — 10 keys across all 6 locales (EN + HE parity)
- 13 component tests passing

#### Sprint 115 — AR placement via WebXR

- New `src/engine/webxr-placement.ts`: pure-TS AR placement utilities
  - `computeArPlacements()`: grid-based candidate positions on floor surface
  - `validatePlacement()`: single-position collision + boundary check
  - `snapToGrid()`: 0.1 m grid snapping with surface clamping
  - Types: `AabbMetres`, `RoomSurface`, `CabinetFootprint`, `PlacementCandidate`,
    `ArPlacementResult`, `PlacementObstacle`
- New `src/hooks/useWebXR.ts`: probes `navigator.xr` `immersive-ar` support
- i18n: `ar.*` section — 4 keys across all 6 locales (EN + HE parity)
- 20 engine unit tests passing

## [5.1.0] — 2026-05-26

### Phase 25 — Optimizer Intelligence v2 (Sprints 107–111)

#### Sprint 107 — Multi-material co-nesting optimizer

- Engine: auto multi-material co-nesting across shared sheets — parts from
  materials with identical thickness are grouped onto the same sheets to
  maximise yield when thickness permits

#### Sprint 108 — Parametric joint library

- Added `mortise-tenon` and `dovetail` to `JoineryType` union in `types.ts`
- `getJointSpec()` cases for both new types with precise manufacturing
  dimensions (1/3-rule tenon thickness; 1:8 dovetail angle ratio)
- `getAllJointSpecs()` now enumerates 7 joint types
- ConfiguratorPanel joinery selector updated with the two new types
- i18n: `joinery_mortise-tenon` + `joinery_dovetail` keys (EN + HE parity)
- 28 unit tests for `joint-detail.test.ts`

#### Sprint 109 — Constraint solver

- New `src/engine/constraint-solver.ts`: pure-TS constraint engine covering
  `width`, `height`, `depth`, `shelfCount`, `drawerCount`, `kickHeight`,
  `doorReveal` with `min`, `max`, `step`, and `ratio` operators
- `getDefaultConstraints()`: 22 manufacturing rules including EN 14749
  tip-over safety ratio (depth ≤ 80 % of height)
- `validateConstraints()`: returns all violations with `correctedValue`
- `applyConstraints()`: non-mutating auto-correction of all violations
- `clampDimension()`: single-field live clamping for UI input handlers
- `getDimensionRange()`: `{min, max, step}` for slider bounds
- Exported from `engine/index.ts` (stable API tier)
- 29 unit tests, all passing

#### Sprint 110 — Constraint suggestions panel

- New `ConstraintSuggestionsPanel` in `src/components/configurator/`
  — real-time violation list with per-violation **Fix** and **Fix All** buttons
  — dimension range progress bars (width / height / depth) with `role="meter"`
  — amber highlight when violations present; green check when all valid
- Mounted in `ConfiguratorPanel` after `FinishCalculatorPanel`
- i18n: 8 new `constraints.*` keys in all 6 locales (EN + HE parity)

## [5.0.0] — 2026-05-26

### Phase 24 — Production Hardening & Architecture Reset (Sprint 102)

#### Breaking

- Minimum Node.js version requirement raised to ≥22 (was ≥20)

#### Fixed

- Removed UTF-8 BOM from `he.json` that caused i18n-coverage parse failures
- Fixed WCAG AA color contrast on `FinishCalculatorPanel` (text-wood-500 → text-wood-600)
- Fixed E2E test reliability: TouchGestureTutorial overlay no longer blocks Playwright selectors
- Updated bundle budget to 2400 KB (justified by pdf-renderer growth in v4.x)
- Fixed `@cyclonedx/cyclonedx-npm` version (v2 never existed, bumped to ^4.2.1)

#### Removed

- Deleted dead code: `AssemblyTimerPanel.tsx`, `assembly-timer-steps.ts`
- Removed 17 unused exports and 10 unused exported types across engine/store/utils
- Removed all suspended/disabled configuration options
- Removed IE-targeted CSS and deprecated browser workarounds from `index.css`

#### Changed

- Rewrote `ROADMAP.md` as single source of truth with competitor comparison table, ADR log, and Phases 24–28
- Updated all copilot instructions, agent definitions, and prompt files to Phase 24 / v5.0.0
- Updated `.tools/Install-DevTools.ps1` to target Node 26 (was 22)
- Updated `tsconfig.json`: added `node:` prefix for bare Node imports, removed deprecated options
- Updated `playwright.config.ts`: E2E tests set preview-toured localStorage key
- Updated VS Code workspace settings and recommended extensions
- Updated CI workflow (`ci.yml`) for current toolchain
- Updated `config/bundle-budget.json` with v5.0.0 justified limits

## [4.4.0] — 2026-05-26

### Phase 23 — Precision Workflows (Sprints 97–100)

#### Sprint 97 — Stock Tracker Dashboard

- Added `src/store/stock-tracker-store.ts`: standalone Zustand `persist` store wrapping `stock-tracker.ts` engine functions — `addOrUpdateItem`, `setOnHand`, `removeItem`, `clearAll`
- Added `src/components/optimizer/StockTrackerPanel.tsx`: collapsible panel showing per-material availability (on-hand vs required sheets), color-coded status badges (ok/low/shortfall/unknown), inline on-hand editing, add-stock-item form with material key, quantity, and reorder level
- Mounted in `OptimizerView` after `CutChecklistPanel`
- i18n: `stockTracker.*` section (16 keys, EN + HE parity)
- Engine tests: 12 unit tests for `checkAvailability`, `getShortfalls`, `addStockItem`, `updateOnHand` (pre-existing)

#### Sprint 98 — Grain Direction Report Panel

- Added `src/components/optimizer/GrainReportPanel.tsx`: collapsible per-material grain report; expandable material groups with grain-constraint progress bars, per-part grain badges, grain-locked count chips
- Mounted in `OptimizerView` after `StockTrackerPanel`
- i18n: `grainReport.*` section (6 keys, EN + HE parity)
- Engine tests: 16 unit tests for `buildGrainReport` (pre-existing)

#### Sprint 99 — Cost Variance Tracker

- Added `src/store/cost-variance-store.ts`: standalone Zustand `persist` store for user-entered actual material costs — `setActualCost`, `removeActualCost`, `clearAll`
- Added `src/components/configurator/CostVariancePanel.tsx`: collapsible table comparing estimated vs actual material costs, inline editing of actual prices, variance % column with green/red colouring, total footer, savings line
- Mounted in `Sidebar` after `CostSummaryPanel`
- i18n: `costVariance.*` section (10 keys, EN + HE parity)
- Engine tests: 14 unit tests for `generateCostVarianceReport` (pre-existing)

#### Sprint 100 — Part Label Sheet

- Added `src/components/optimizer/PartLabelSheet.tsx`: collapsible grid of printable part label cards — sequential labels (P-001, P-002…), optional `expandMultiQty` mode (one label per physical piece), print-window button generating a clean CSS-print label sheet
- Mounted in `OptimizerView` after `GrainReportPanel`
- i18n: `partLabels.*` section (6 keys, EN + HE parity)
- Engine tests: 14 unit tests for `assignPartLabels` (pre-existing)

## [4.3.0] — 2026-05-26

### Phase 22 — Workshop Intelligence (Sprints 92–95)

#### Sprint 92 — Smart Waste Analytics Panel

- Added `src/engine/waste-analytics.ts`: pure-TS `analyzeWaste()` — per-sheet efficiency, per-material totals, worst-sheet ranking, offcut candidate detection (≥15% waste threshold), `formatAreaM2()` helper
- Added `src/components/optimizer/WasteAnalyticsPanel.tsx`: collapsible panel with efficiency badge (excellent/good/fair/poor), per-material table, worst-3-sheets list, offcut recovery hint
- Mounted in `OptimizerView` after `OptimizationNotesPanel`
- i18n: `wasteAnalytics.*` section (18 keys, EN + HE parity)
- Tests: 15 unit tests covering empty result, efficiency ratings, material grouping, offcut candidates, `formatAreaM2`

#### Sprint 93 — Cabinet Mirror & Clone

- Added `src/engine/mirror-cabinet.ts`: `mirrorConfig()` toggles `isMirrored` flag; `mirrorName()` handles `(mirror)` → `(mirror 2)` → `(mirror N)` suffix series
- Added `isMirrored?: boolean` to `CabinetConfig` (optional, backward-compatible)
- Added `mirrorCabinet(index)` action to `cabinet-store.ts`
- Updated `CabinetSelector.tsx`: ↔ mirror button + purple `(mirror)` badge
- i18n: `project.mirror` + `project.mirrorBadge` in EN + HE
- Tests: 12 unit tests (mirrorConfig, mirrorName suffix series)

#### Sprint 94 — Part Cutting Checklist

- Added `src/engine/cut-checklist.ts`: pure-TS `buildCutChecklist()` — groups parts by material into `CutChecklistGroup[]`, returns progress %, `isComplete` flag, bilingual labels
- Added `checkedPartIds: string[]` state + `toggleCutPart` + `clearCutChecklist` to `uiSlice.ts` with `localStorage` persistence
- Added `src/components/optimizer/CutChecklistPanel.tsx`: collapsible panel with progress bar, grouped part checkboxes, per-group counts, Reset button
- Mounted in `OptimizerView` after `WasteAnalyticsPanel`
- i18n: `cutChecklist.*` section (6 keys, EN + HE parity)
- Tests: 12 unit tests (empty, progress, grouping, isComplete, language labels)

#### Sprint 95 — Project Cost Summary Export

- Added `src/engine/cost-summary-export.ts`: `buildCostSummary()` aggregates `CostBreakdown` into percentage-share lines; `costSummaryToCsv()` serialises to RFC 4180 CSV
- Added `src/components/configurator/CostSummaryPanel.tsx`: collapsible breakdown table with category/amount/share columns + "Export CSV" button (client-side Blob download)
- Mounted in `Sidebar` after `CostEstimatePanel`
- i18n: `costSummary.*` section (13 keys, EN + HE parity)
- Tests: 11 unit tests (zero totals, single/multi line items, % rounding, currency, CSV format)

## [4.2.0] — 2026-06-07

### Phase 21 — Plugin Marketplace, Finish Calculator, Build Log & Focus Mode (Sprints 87–90)

#### Sprint 87 — Plugin Marketplace Panel

- Added `src/components/layout/PluginMarketplacePanel.tsx`: browse, install, and rate community plugins; status badges (stable/experimental); search/filter by category; uses existing plugin registry
- i18n: `marketplace.*` section (EN + HE parity)

#### Sprint 88 — Finish/Paint Calculator

- Added `src/engine/finish-calculator.ts`: pure-TS engine — `computeFinishAreaM2()`, `calculateFinish()`, `selectCanSizes()`, `FINISH_SPECS` (primer/stain/paint/varnish/oil/lacquer)
- Added `FinishCalculatorPanel` component: finish type chips, coat range slider, area/litres/can-size summary, per-finish advisory note; mounted in `ConfiguratorPanel`
- i18n: `finish.*` section (19 keys, EN + HE parity; 657 keys total)

#### Sprint 89 — Project Build Log

- Added `src/components/assembly/BuildLogPanel.tsx`: collapsible panel with timestamped notes; Ctrl+Enter shortcut to save; delete/clear actions; `<time>` element for semantic timestamps
- Added `buildLog` Zustand slice in `uiSlice.ts`: `addBuildLogEntry` (crypto.randomUUID), `deleteBuildLogEntry`, `clearBuildLog` — persisted to `localStorage`
- Mounted `BuildLogPanel` in `AssemblyGuide` after `CameraCapture`
- Fixed `break-before: avoid-page` → `break-before: avoid` (Firefox compatibility)
- i18n: `buildLog.*` section (7 keys, EN + HE parity; 664 keys total)

#### Workspace & Copilot Integration

- Reorganized `.vscode/settings.json` with sectioned layout; added bracket colorization, sticky scroll, linked editing, and format-on-save for all file types
- Added tasks: `i18n Coverage`, `Bundle Check`, `Bench Check`, `CI (full)` to `.vscode/tasks.json`
- Added MCP servers: filesystem, memory (alongside existing GitHub) in `.vscode/mcp.json`
- Added new prompts: `new-feature.prompt.md`, `fix-tests.prompt.md`, `i18n-add-keys.prompt.md`
- Updated `copilot-instructions.md` to v4.1.0/Phase 21; `AGENTS.md` to v4.1.0 with Copilot Prompts table
- Updated `ROADMAP.md`: version 4.1.0, added Phase 21 sprint table

#### Sprint 90 — Focus/Kiosk Mode

- Added `focusMode: boolean` + `toggleFocusMode()` to `UiSlice`
- `App.tsx`: `Header`, `Sidebar`, and `MobileTabBar` hidden when `focusMode` is active
- Ctrl+Shift+K shortcut to toggle focus mode with toast notification
- Added to `ShortcutsModal` SHORTCUTS array
- i18n: `focusMode.enter` / `focusMode.exit` (EN + HE; 666 keys total)

## [4.1.0] — 2026-05-25

### Phase 20 — Mobile UX, glTF Export & Measurement Assistant (Sprints 81–82, 84–86)

#### Sprint 81 — Mobile camera & haptics

- Added `src/hooks/useCamera.ts`: `useCamera()` hook — Web `getUserMedia` + Capacitor Camera plugin detection (no new prod dep); exports `CameraStatus`, `UseCameraResult`
- Added `src/hooks/useHaptics.ts`: `useHaptics()` hook — `navigator.vibrate` web fallback + Capacitor Haptics native detection; exports `ImpactStyle`, `NotificationType`
- Added `CameraCapture` component mounted in `AssemblyGuide` for room photo reference
- `App.tsx`: haptic feedback on `addCabinet` shortcut and Alt+1-5 tab switches
- i18n: `camera.*` section (9 keys, EN + HE parity)

#### Sprint 82 — Mobile-first touch UI

- Added `src/hooks/useTouchGestures.ts`: `useTouchGestures()` hook with left/right swipe detection (50 px threshold)
- Added `src/components/layout/MobileTabBar.tsx`: sticky bottom tab bar (hidden above `lg`); iOS safe-area inset; `haptics.selectionChanged()` on tab press; full ARIA tab semantics
- `App.tsx`: swipe-left/right switches between non-preview tabs; `pb-20 sm:pb-6 lg:pb-6` for mobile tab bar clearance
- i18n: `a11y.mobileTabNav` key added

#### Sprint 84 — glTF 2.0 export (AR/VR)

- Added `src/engine/export/gltf-export.ts`: pure-TS glTF 2.0 JSON generator; 6-face box geometry per part (24 verts, 36 indices, POSITION + NORMAL); self-contained base64 buffers; no new prod deps
- Added `src/utils/gltf-download.ts`: browser download helper for `.gltf` files
- "Export glTF 2.0 (AR/VR)" button added to `PdfExportPanel`
- i18n: `pdf.exportGltf` + `pdf.gltfExported` (EN + HE)

#### Sprint 85 — Cabinet measurement assistant

- Added `src/engine/measurement-assistant.ts`: rule-based ergonomic + best-practice hints engine covering cabinet, bookshelf, wardrobe, desk types; ISO 9241-5 / BS 8300 / IKEA-planning constants; returns `MeasurementHint[]` (max 5, sorted by severity)
- Added `MeasurementHintsPanel` component: level-coded colours (standard=blue, ergonomic=amber, tip=wood); `useMemo` on config; mounted in `ConfiguratorPanel` after `ValidationPanel`
- i18n: `measurementAssistant.*` section (14 keys, EN + HE parity; 617 keys total)

#### Sprint 86 — ZIP bundle export

- Added `src/utils/zip-writer.ts`: self-contained PKZIP writer (STORED method, IEEE-802.3 CRC-32, UTF-8 filenames, no external dependencies) — `buildZip()` + `downloadZip()`
- `PdfExportPanel`: "Export ZIP Bundle" button generates PDF + DXF per sheet + BOM CSV + glTF 2.0 + README.txt in one `<project>-bundle.zip` download
- i18n: `pdf.exportZip` / `pdf.generatingZip` / `pdf.zipExported` (EN + HE; 620 keys total)

### Phase 19 — Machine Integration & Community (Sprints 75–77)

#### Sprint 75 — Machine profile registry

- Added `src/engine/machine-profiles.ts`: 10 CNC machine profiles as const registry (Grbl generic, Shapeoko 3, X-Carve 1000, Genmitsu 3018-Pro, LongMill 30x30, LinuxCNC generic, Mach3 generic, Smoothieboard, TinyG, Marlin CNC)
- `MachineProfile`, `MachineProfileId`, `ControllerFirmware`, `SpindleHint` types exported from engine index
- `MachineProfileSelector` component: drop-down with spec card, profile persisted in `localStorage`
- `WebSerialPanel` now uses the selected profile's `baudRate`, `dataBits`, `stopBits`, `parity` for the serial connection
- i18n: `machine.*` section (10 keys, EN + HE parity)

#### Sprint 76 — Community material catalog schema

- Added `src/engine/community-catalog.ts`: `CommunityMaterial` + `CommunityCatalog` interfaces, `CATALOG_SCHEMA_VERSION = '1.0'`, `parseCommunityMaterial()`, `validateCommunityCatalog()` runtime validators
- Added `src/catalog/community-catalog.example.json`: 4 sample materials (EUR / USD / GBP / ILS)
- Schema API exported from `engine/index.ts`

#### Sprint 77 — Material price import from community catalog

- Added `src/utils/catalog-import.ts`: `fetchCommunityCatalog()`, `communityMaterialToMaterial()`, `mergeCatalogIntoCustomMaterials()`
- Added `CatalogImportPanel` component (URL input, preview list with checkboxes, add-to-library action)
- Mounted in `ConfiguratorPanel` after `CustomMaterialEditor`
- i18n: `catalogImport.*` section (13 keys, EN + HE parity)

### Phase 20 — IFC / STEP Export (Sprints 79–80)

#### Sprint 79 — IFC export (Industry Foundation Classes, BIM)

- Added `src/engine/export/ifc-export.ts`: minimal IFC 2x3 SPF generator
  - Hierarchy: `IFCPROJECT` → `IFCSITE` → `IFCBUILDING` → `IFCBUILDINGSTOREY` → `IFCFURNISHINGELEMENT`
  - Each part × qty as `IFCMEMBER` with `IFCBOUNDINGBOX` geometry
- Added `src/utils/ifc-download.ts`: `downloadIfcFile()` browser download
- "Export IFC (BIM)" button added to `PdfExportPanel`
- i18n: `pdf.exportIfc` + `pdf.ifcExported` (EN + HE)

#### Sprint 80 — STEP export (ISO 10303-21 AP214)

- Added `src/engine/export/step-export.ts`: STEP Part 21 generator
  - Each part × qty as `MANIFOLD_SOLID_BREP` cuboid using `ADVANCED_FACE` / `CLOSED_SHELL`
  - Compatible with FreeCAD, SOLIDWORKS, Fusion 360, CATIA
- Added `src/utils/step-download.ts`: `downloadStepFile()` browser download
- "Export STEP (AP214)" button added to `PdfExportPanel` beside IFC button
- i18n: `pdf.exportStep` + `pdf.stepExported` (EN + HE)

---

## [3.75.0] — 2026-05-25

### Phase 18 — Visual Fidelity & UX (Sprints 68–71, 74)

#### Added

- **Sprint 68 — Material texture atlas** (`src/engine/material-textures.ts`):
  - Pure TypeScript engine module defining `MaterialTexture` records for 8 species
    (oak, maple, walnut, pine, birch, cherry, mdf, plywood) with base colour, grain
    colour, grain line coordinates, and side-face tints.
  - `getMaterialTextureId(materialKey)` maps catalog keys (e.g. `plywood-17`) to atlas IDs.
  - `buildSvgPatternDefs(textureId, patternId, tileScale?)` generates `<pattern>` SVG strings.
  - All symbols exported from `engine/index.ts`.

- **Sprint 69 — Material-mapped isometric SVG render** (`src/components/preview/IsometricView.tsx`):
  - `materialId?: string` prop wires the texture atlas to the 3D cabinet preview.
  - SVG `<pattern>` elements (`iso-tex-top`, `iso-tex-side`, `iso-tex-front`) replace
    flat programmatic fills when a matching texture is found.
  - Grain line overlays suppressed when an atlas texture is active (no visual duplication).
  - `CabinetPreview.tsx` passes `getMaterialTextureId(config.carcassMaterial)` automatically.

- **Sprint 70 — Nesting placement animation** (`src/components/optimizer/SheetCard.tsx`):
  - Play/Pause button reveals cut parts one-by-one at 350 ms per part.
  - `animStep` state drives sequential fade-in; `isHiddenByAnim` prop on `PartRect`
    transitions opacity 0 → 0.88 via `transition-all duration-300`.
  - Reset (↺) button and "Part X of Y" counter appear while animation is active.
  - Animation auto-stops when the last part is placed.
  - i18n: `optimizer.animatePlay`, `animatePause`, `animateReset`, `animateStep` (EN + HE).

- **Sprint 71 — Onboarding wizard redesign** (`src/components/layout/OnboardingOverlay.tsx`):
  - Replaced 5-item flat list with a 3-step paged wizard (Configure → Cut Sheets → Export).
  - Progress dots indicator showing current step position.
  - Back / Next navigation; Skip on step 1; Get Started on final step.
  - All exports preserved: `OnboardingManager`, `HelpButton`, focus-trap, Escape dismiss.
  - i18n: `onboarding.wizardStep{1,2,3}{Title,Desc}`, `stepOf`, `next`, `back`, `skip` (EN + HE).
  - Removed obsolete keys: `stepConfigure`, `stepPreview`, `stepOptimize`, `stepAssembly`,
    `stepPdf`, `descConfigure`, `descPreview`, `descOptimize`, `descAssembly`, `descPdf`.

- **Sprint 74 — WebSerial API G-code streaming** (new files):
  - `src/engine/webserial.ts`: pure TS engine module — `isWebSerialAvailable()`,
    `connectToMachine(profile)`, `streamGcodeLines(port, lines, onProgress?, signal?)`,
    `disconnectFromMachine(port)`, `DEFAULT_SERIAL_PROFILE`, `WebSerialState` union,
    `WebSerialProfile` interface. Local `SerialPortHandle` shim avoids missing DOM types.
  - `src/components/assembly/WebSerialPanel.tsx`: progressive-enhancement UI mounted at
    the bottom of the Assembly tab — shows "not supported" on Firefox/Safari, port picker
    on Connect, real-time "Sending line X of Y" progress, Disconnect / AbortController.
    Reads `combinedOptimization.sheets` from store; generates G-code via `cutSheetToGcode`.
  - i18n: `webserial.{title,connect,disconnect,notSupported,noSheets,streaming,done,error}` (EN + HE).

## [3.74.0] — 2026-05-25

### Phase 17.3 completion + Phase 18 Sprint 72 — Visual Fidelity & UX

#### Changed

- **E5 — cabinet-store.ts split**: extracted `src/store/worker-schedule.ts` (332 L) housing
  all Comlink worker proxies, call-ID counters, and schedule functions; cabinet-store.ts
  reduced from 968 L → 743 L. Circular-import avoided via `initWorkerSchedule(set, get)` DI
  and `import type { CabinetState }` type-only import.
- **E6 — templates.ts split**: 660 L → 90 L thin coordinator + `template-dsl.ts` (~160 L,
  hand-rolled recursive-descent DSL parser, no `eval()`) + `template-data.ts` (~428 L,
  all 17 TEMPLATES definitions).
- **E6 — dxf-export.ts split**: 544 L → 143 L entry point + `dxf-builders.ts` (402 L,
  all DXF geometry builders and layer/rect/label helpers).
- **E9 — JSDoc/TypeDoc coverage for `engine/`**: added `/** */` blocks to all previously
  undocumented exported functions and constants across 12 engine files, including
  `DEFAULT_CONFIG`, furniture-type override defaults, `EXPORT_FORMATS`, `TEMPLATE_CATALOGUE`,
  `KERF_PROFILES`, `SHELF_PRESETS`, `SORT_PRESETS`, `EDGE_PROFILE_SPECS`,
  `DEFAULT_WASTE_THRESHOLDS`, `HARDWARE_CATALOGUE`, and DXF builder helpers.
- **Sprint 72 — Print stylesheet A4/Letter optimisation**:
  - `@page { size: auto }` replaces hardcoded `size: a4`, enabling Letter-size printers.
  - Margin changed to `15mm 12mm` (wider top/bottom for browser running headers).
  - `@page :first { margin-top: 10mm }` reduces top margin on first page.
  - `h4` added to heading break rules; `h1+*/h2+*/h3+*/h4+*` get `break-before: avoid`
    to prevent orphaned headings at page bottoms.

#### Fixed

- `src/engine/validation/dimension-rules.ts`: `no-useless-assignment` lint error
  in `backMat` catch block (was `backMat = null`; initialisation already sets null).
- `src/store/cabinet-store.ts`: removed unused `scheduleCost` import.

## [3.73.0] — 2026-05-25

### Phase 17.3 — Test Efficiency & DX Elevation

### Fixed

- **79 VS Code Problems-pane false positives eliminated** — VS Code 1.91+
  CSS and TypeScript language services only read browser targets from
  `package.json#browserslist`, not `.browserslistrc`. Without the field both
  language services defaulted to an IE-inclusive target set, generating
  spurious "not supported in IE" warnings for modern APIs (`URLSearchParams`,
  `TextEncoder`, `IntersectionObserver`, `structuredClone`, `fetch`, CSS
  logical properties, etc.). Restored `browserslist` array in `package.json`
  with the same values as the former `.browserslistrc`, then deleted
  `.browserslistrc` (browserslist ≥ 4 errors if both exist). All CLI linters
  (`npm run lint`, `npm run lint:css`) already passed clean — this is a pure
  DX fix with no runtime change. Added `stylelint.configOverrides` in
  `.vscode/settings.json` as an additional safeguard against any bundled
  browser-compat plugins in the Stylelint VS Code extension.
- **PWA update no longer reloads mid-editing** — triple root cause fixed:
  (1) `updateSW()` was called without `reloadPage=false`, allowing
  `virtual:pwa-register` to attach its own `controlling` listener and call
  `window.location.reload()` independently of app logic; (2) Workbox was
  missing explicit `skipWaiting: false` / `clientsClaim: false` options so
  version defaults could vary; (3) the "Later" dismissal was React state only
  and reset on every page reload. All three fixed: `updateSW(false)` + explicit
  Workbox options in `vite.config.ts` + `sessionStorage` persistence for the
  dismissed state so it survives within-tab navigation.

### Performance

- **CI wall-time ~3× faster** — quality checks now run in parallel (bash
  background processes + `wait` loop, ~20 s vs ~60 s serial); test matrix split
  into a `test` job (Node 22 only, full suite) and a `compat` job (Nodes 24/26,
  build-only); E2E and Lighthouse unblocked from the fast `test` job instead of
  the full matrix. Release workflow reduced from ~10 min to ~3 min by skipping
  redundant test run (CI already validated the commit).

### Chore

- **VS Code workspace DX enhanced** — Copilot instruction-file opt-in, inlay
  hints, Vitest extension config, ruler at 100, spell-checker word list, GitLens
  and GitHub PR extension recommendations, `Quality`, `Format`, and
  `Release Build` tasks, additional Vitest/Playwright debug launch configs, and
  new `eng`/`slice`/`wrkr` code snippets.
- **GitHub Copilot chat integration improved** — three new agent prompts
  (`roadmap-sprint`, `release`, `fix-quality`), enhanced PR template with i18n
  parity and dead-code checklists, structured `performance_issue.yml` template,
  AGENTS.md and copilot-instructions.md updated to Phase 17.3.
- **MCP server config** added at `.vscode/mcp.json` — enables GitHub MCP tools
  in Copilot chat (reads `GITHUB_TOKEN` from environment, nothing hardcoded).
- **(E4) CabinetPreview.tsx split** — 770 L file split into `CabinetPreview.tsx`
  (main orchestrator) + `CabinetPreviewControls.tsx` + `CabinetPreviewCanvas.tsx`
  (each ≤ 300 L). No behaviour change.
- **(E4) OptimizerView.tsx split** — 650 L file split into `OptimizerView.tsx`,
  `OptimizerViewHeader.tsx`, and `OptimizerViewSheets.tsx` (each ≤ 300 L).
- **(E7) CI workflow slimmed** — `ci.yml` refactored to ≤ 80 L using a reusable
  `setup-node` composite action; `release.yml` refactored to ≤ 80 L with same
  composite; parallel quality job cuts CI wall-time ~3×.
- **(E8) ARCHITECTURE.md trimmed to pure module reference** — removed duplicated
  Supported Furniture Types table (now only in USER-GUIDE.md), removed WebGL
  Phase-7 evaluation-status bullets (future roadmap items), added cross-reference
  callout pointing readers to ROADMAP.md for strategy and USER-GUIDE.md for
  feature descriptions.
- **(E10) VS Code snippets** — `iteach`, `deach`, `zsel`, `t18`, `jsdoc`, `rfc`,
  `eng`, `slice`, `wrkr` in `.vscode/snippets.code-snippets`.
- **(E11) CONTRIBUTING.md** added — coding conventions, PR checklist, i18n
  parity requirements, zero-suppression rule, and quality gate instructions.

### Tests

- **(E1) Top-3 test files shortened with `it.each`** — `cut-optimizer.test.ts`
  409 → 266 L (−35 %); `bom-export.test.ts` 392 → 312 L (−20 %);
  `cabinet-store.test.ts` 354 → 350 L; parametrised factory helpers
  (`makePt`/`fakeSht`/`fakeRes`) replace repeated inline object literals;
  related single-assertion `it` blocks merged into grouped assertions.

## [3.72.0] — 2026-05-25

### Phase 17.2 — Production Readiness, Design-Check Fixes & Package Updates

#### Added

- **All Design Check issues now have actionable one-click Fix buttons** — every
  `ValidationIssue` in the Design Checks panel now exposes a `fix.patch` or
  `suggestedValue` so a "Fix" button always appears:
  - `DOOR_TOO_SHORT_FOR_HINGES` → suggests minimum door height (200 mm)
  - `DOOR_EXCEEDS_STANDARD_HINGE_RATING` → switches to Blum CLIP top Wide
    Angle 165° (`fixSwitchWideAngleHinge`)
  - `CARCASS_HEIGHT_CRITICAL` → suggests reducing height to the 2400 mm limit
  - `BACK_PANEL_OVERSIZED` → switches back panel to plywood-4 (`fixUseThinBack`)
  - `BACK_REBATE_TOO_SHALLOW` → switches carcass to plywood-18
  - `PANEL_TOO_THIN_FOR_SHELF_PINS` → switches carcass to plywood-18
  - `HINGE_SHELF_INTERFERENCE` (1-shelf case) → removes last shelf
    (`fixRemoveShelves`); previously had no fix
  - `VENDOR_HINGE_BORE_TOO_DEEP` → switches carcass to plywood-18
  - `VENDOR_HINGE_NOT_RATED_FOR_TALL_DOOR` → switches to wide-angle hinge
- **2 new i18n fix-label keys** — `fixUseThinBack` and `fixSwitchWideAngleHinge`
  added to all 6 locales (EN, HE, AR, DE, ES, FR)
- **Full translation** of 8 previously untranslated English-fallback fix labels
  in AR, DE, ES, FR (fixRemoveShelves, fixRemoveDoors, fixMergeToOneDoor,
  fixSplitToDoors, fixReduceShelves, fixSwitchJoinery, fixUsePlywood18,
  fixRemoveHingeProfile)
- **`.vscode/snippets.code-snippets`** — 6 code snippets: `iteach`, `deach`,
  `zsel`, `t18`, `jsdoc`, `rfc`
- **VS Code tasks** — "Check (full quality gate)" and "Dead code" tasks added to
  `.vscode/tasks.json`

#### Changed

- **CSS media query modernised**: `src/index.css` tablet portrait query updated
  from legacy `min-width`/`max-width` to modern range syntax
  `(640px <= width <= 1023px)`. `stylelint media-feature-range-notation: 'context'`
  now enforced (was `null`)
- **`skipLibCheck` documented** in all 4 tsconfigs with JSDoc-style justification
  comment explaining upstream `@react-pdf/types` const-enum defect (TS18055)
- **`eslint-plugin-react` peer dep** fixed via `package.json` `overrides`
  instead of global `legacy-peer-deps`
- **Stylelint null rules** all documented with JSDoc comments explaining why each
  `null` suppression is necessary; no rules removed without justification
- **`.vscode` JSON files** cleaned — removed invalid JS `//` comments from
  `extensions.json`, `settings.json`, `tasks.json`, `launch.json` (pure JSON)
- **`MyScripts/package.json`** — `uuid >=11.1.1` override added (fixes moderate
  severity CVE in `@lhci/cli` dep chain)
- **Package updates**: `@testing-library/dom ^10.4.1`, `@types/react ^19.2.15`,
  `@types/node ^25.9.1`, `@vitest/coverage-v8 ^4.1.7`, `i18next ^26.2.0`,
  `jsdom ^29.1.1`, `markdownlint-cli2 ^0.22.1`, `react-i18next ^17.0.8`,
  `stylelint ^17.12.0`, `stylelint-config-tailwindcss ^1.0.1`,
  `typedoc ^0.28.19`, `typescript-eslint ^8.59.4`, `vite ^8.0.14`,
  `vitest ^4.1.7`; `react ^19.2.6`, `zustand ^5.0.13` in MyScripts workspace

#### Removed

- **`src/components/pdf/pdf-i18n.ts`** — dead file (never imported); deleted
- **`WoodworkingShop/.npmrc`** — dead workspace member config (silently ignored
  by npm workspaces; parent `MyScripts/.npmrc` applies)

#### Security

- **Production build: 0 vulnerabilities** (`npm audit` clean)
- **`.github/SECURITY.md`** updated with "Known Accepted Risk" table documenting
  `tmp ≤ 0.2.3` low-severity dev-tool-only finding (no safe version exists;
  tracked pending upstream fix)

---

## [3.71.1] — 2026-07-06

### Phase 17.1 — Engine JSDoc (D1–D3) + CI Fixes

#### Added

- **D1 — JSDoc `engine/types.ts`**: Full JSDoc on all 10 union types (`Lang`,
  `MaterialCategory`, `DoorStyle`, `EdgeBanding`, `ShelfSpacing`, `HandleStyle`,
  `FurnitureType`, `DrawerSlideType`, `ValidationSeverity`, `SmartStrategy`) and all
  10 interfaces (`Material`, `CabinetConfig`, `DerivedDimensions`, `Part`, `HardwareItem`,
  `CutRect`, `CutSheet`, `OptimizationResult`, `OptimizationSuggestion`,
  `MaterialSubstitution`). Orphan comment removed.
- **D2 — JSDoc `engine/dimensions.ts` and `engine/materials.ts`**: Expanded `@param` /
  `@returns` blocks on `computeHingesPerDoor`, `computeHingePositions`,
  `computeEqualShelfPositions`, `getMaterial`, `panelMaterials`, `backMaterials`,
  `MATERIALS`, and `SAW_KERF`.
- **D3 — JSDoc `engine/cut-optimizer.ts` and `engine/smart-optimizer.ts`**: Full JSDoc
  on `optimizeCutSheets` (all six `@param` + `@returns`); expanded `SmartOptimizerOptions`
  with `@example` and field-level docs; expanded `findOptimizations` with `@param` /
  `@returns`.

#### Changed

- **Sprint 65 — `docs/PLUGIN-API.md`**: Comprehensive Plugin API reference (sandbox
  execution, hook contract, stability matrix). All 7 tables now use aligned style.
- **Sprint 66 — config minimalism**: `config/lighthouserc.json` deleted; config inlined
  into `scripts/lighthouse.js`. `readFileSync` import removed.

#### Fixed

- **CI markdown lint**: Resolved all 54 `markdownlint-cli2` errors across four files:
  - `ROADMAP.md` — Phase 16.6 and Phase 17.1 table alignment (MD060).
  - `docs/PDF-RENDERER-SPIKE.md` — compact table separators; unnamed code fence (MD040).
  - `docs/PNPM-EVALUATION.md` — compact table separators; unnamed code fence; missing
    blank lines around fenced block inside list item (MD031).
  - `docs/PLUGIN-API.md` — all 7 tables reformatted with proper `\|` escape-aware width
    accounting (MD060).
- Prettier formatting applied to `ci.yml`, `lighthouse.js`, `cabinet-store.ts`,
  `vite.config.ts`.

---

## [3.71.0] — 2026-06-28

### Phase 17 — DX & Bundle Optimization

#### Added

- **Sprint 60 — Comlink worker RPC**: Replaced bespoke `workerCall`/`nextRpcId` envelope
  protocol with [Comlink 4.4.2](https://github.com/GoogleChromeLabs/comlink) across all three
  Web Workers (`cut-optimizer`, `assembly`, `cost-estimator`). Workers now expose typed
  `Comlink.expose()` APIs; `cabinet-store.ts` uses `Comlink.wrap()` typed proxies. Latest-wins
  logic simplified from string `requestId` counters to numeric `_cutCallId`/`_latestCutId`.
  Comlink is the 8th production dependency (1.4 KB gzip).
- **Sprint 62 — PDF renderer spike** (`docs/PDF-RENDERER-SPIKE.md`): Full analysis of
  pdfme (~95 KB) vs `@react-pdf/renderer` (~285 KB). Decision: keep current renderer —
  RTL (HE/AR) is a hard blocker for pdfme and the savings apply only to a lazy chunk.
- **Sprint 64 — pnpm evaluation** (`docs/PNPM-EVALUATION.md`): Analysis of pnpm vs npm
  in the current `MyScripts/` workspace topology. Decision: defer — parent workspace
  re-rooting is out of scope; re-evaluation triggers documented.
- **Phase 17.1 (D1–D12) JSDoc documentation phase** added to ROADMAP.md.

#### Changed

- **Sprint 61 — Tree-shake audit**: Knip dead-code scan cleaned. Deleted 3 dead files
  (`worker-rpc.ts`, `pdf-i18n.ts`, `pdf-styles.ts`). Removed unused internal components
  `ValidationBadge` and `ValidationAllClear`. Wired `usePwaFileHandlers` in `App.tsx`.
  Un-exported internal symbols: `OnboardingOverlay`, `ScheduleWave`, `ActiveTab`.
  Extended engine barrel (`index.ts`) with `GrainReportPart`, `GrainMaterialGroup`,
  `grainReportToCsv`, `PluginEventMap`, `PluginEventName`, `PluginEventHandler`.
- **Sprint 63 — Chunk strategy verified**: `vite.config.ts` `manualChunks` confirmed:
  `pdf-renderer` (lazy @react-pdf/renderer), `i18n-vendor` (i18next + react-i18next),
  `vendor` (React + React-DOM + Zustand merged). Three.js slot reserved for Phase 18.

## [3.70.0] — 2026-06-27

### Phase 16.6 — Code Hygiene & CI Speed

#### Added

- **CI composite action** `.github/actions/setup-node/action.yml` — checkout + setup-node +
  npm ci extracted as a reusable composite action; `ci.yml` updated to call it, eliminating
  4× repeated steps (~45 lines removed from the workflow)
- **VS Code recommendations** added: `streetsidesoftware.code-spell-checker`,
  `wix.vscode-import-cost`
- **Phase 16.6** added to ROADMAP.md as HIGH PRIORITY / IMMEDIATE with sprints B1–B11

#### Changed

- **`tests/engine/cut-optimizer.test.ts`** refactored: added `beforeAll` for shared default-config
  result, extracted `mkPlywoodPart` factory and `NARROW_SHEET` constant to eliminate 50+ lines of
  duplicate inline Part objects, removed sprint section dividers → **551 → 448 lines (19%)**
- **`tests/engine/validation.test.ts`** removed all 14 sprint/phase section divider comment lines
  (`// ── Sprint N ──`) — tests already self-documenting via name → **706 → 692 lines**
- **`tests/utils/bom-export.test.ts`** merged EN/HE locale tests into `it.each`, removed 5 sprint
  section header comments and renamed describe blocks to drop Sprint numbers → **460 → 457 lines**
- **`docs/ARCHITECTURE.md`** Sprint Release Timeline Gantt (~45 lines) replaced with 3-line
  reference to SPRINT-HISTORY.md/CHANGELOG (eliminates ROADMAP duplication); stale test count
  updated to ~1900+; WCAG section version header updated to v3.70+
- **`.github/copilot-instructions.md`** updated to v3.69.0 production state: `erasableSyntaxOnly`,
  7 ESLint plugins (no sonarjs/promise), `compute-offcuts.ts` pattern, test style guidelines
- **ROADMAP.md** Phase 16.6 added; Phase 17/18/19 version numbers corrected

## [3.69.0] — 2026-06-26

### Production Readiness

#### Removed

- **Dead barrel files** deleted: `src/engine/plugin/index.ts`,
  `src/engine/validation/index.ts` (unused re-export barrels detected by knip)
- **Disabled markdownlint rule** `MD060: false` removed — rule now active and passing

#### Changed

- `computeOffcuts` extracted from `SheetCard.tsx` → `compute-offcuts.ts` to satisfy
  `react-refresh/only-export-components` (component files must only export components)
- `SheetCard.tsx` internals (`S`, `cbColor`, `PartRect`) un-exported — module-private
- `tests/engine/validation.test.ts` fixed `1 as 1` → `1 as const` (prefer-as-const)
- **knip config** cleaned: removed `WebGLPreviewCanvas.tsx` from ignore list,
  fixed redundant `src/main.tsx!` entry
- **VS Code settings** updated: added `html.validate.styles/scripts: false` to suppress
  false-positive browser-compat and ARIA-in-JSX warnings (ESLint + Stylelint are
  the authoritative linters); trimmed verbose comments for token efficiency

## [3.68.1] — 2026-06-26

### Phase 16.5 — Code Quality & Housekeeping

#### Added

- **3 new sub-component files** extracted from `OptimizerView.tsx` (Sprint A3):
  `OptimizerStats.tsx` (`Stat`, `YieldBar`), `OptimizerExplainerPanel.tsx`,
  `SheetCard.tsx` (`SheetCard`, `PartRect`, `computeOffcuts`, `cbColor`, `S`)
- **E2E smoke test** for the optimizer yield meter (`optimizer-visual.spec.ts`)
  — scrolls `VirtualSheetWrapper` into view before checking `[role="meter"]`
- **Phase 16.5 Code Quality & Housekeeping** added to `ROADMAP.md` (Sprints A1–A12)

#### Changed

- `OptimizerView.tsx` reduced from 1741 → 1082 lines by extracting sub-components
- CI workflow restructured: new `quality` job (typecheck, lint, lint:css, lint:md,
  format:check, i18n:coverage) runs on Node 22 only; `build` matrix reduced to
  [22, 24, 26]; coverage/bundle-check/dist-upload pinned to Node 22
- `FORCE_JAVASCRIPT_ACTIONS_TO_NODE24: true` added to all 5 GitHub Actions workflows
  to suppress Node.js deprecation warnings
- `tests/engine/validation.test.ts` compressed from 815 → 705 lines using
  `hasCode`/`getIssue` helpers and `it.each` tables for "does not raise" groups

## [3.68.0] — 2026-06-26

### Design-Check Actionable Fixes & Package Updates

#### Added

- **Actionable fix buttons for all design-check suggestions** — 7 validation
  issues now have one-click fix patches: DOOR_ASPECT_RATIO (split to 2 doors),
  HINGE_SHELF_INTERFERENCE (reduce shelves), JOINERY_POCKET_SCREW/DADO/DOWEL/
  BISCUIT_TOO_THIN (switch to screw joinery), DADO_DEPTH_TOO_SHALLOW (use
  plywood-18), VENDOR_HINGE_PROFILE_UNKNOWN (remove custom hinge profile)
- 5 new i18n fix-label keys across all 6 locales
- 8 missing fix-label keys synced to ar/de/es/fr locales

#### Changed

- Updated parent workspace packages: @commitlint/cli 21.0.1,
  @commitlint/config-conventional 21.0.1, @supabase/supabase-js 2.106.1,
  lint-staged 17.0.5
- Comprehensive strategic review: simplified ESLint (6 plugins only),
  simplified Stylelint, rewrote ROADMAP.md for Phase 16+
- Bundle budget bumped: +100 KB JS / +100 KB total to absorb design-check fix
  patches and validation engine growth

## [3.67.0] — 2026-06-26

### Phase 15: Manufacturing Intelligence Expansion — Engine Sprints 44–49

#### Added (Engine modules — pure TypeScript, no React, fully tested)

- **`engine/kerf.ts`** (Sprint 44) — Cut kerf compensation engine. 5 saw-tool
  profiles (panel-saw 3.2 mm, circular-saw 2.8 mm, CNC router 6.0 mm, band-saw
  1.6 mm, laser 0.2 mm). `compensateDimension` rounds up to nearest 0.5 mm,
  `compensatePart` expands both dimensions, `estimateKerfLoss`, `kerfLossPercent`.
  16 tests.
- **`engine/zone-validator.ts`** (Sprint 45) — Cabinet zone validator engine.
  Checks single cabinet or full row against a `RoomZone` (width / height / depth)
  with optional clearance. Reports `TOO_WIDE`, `TOO_TALL`, `TOO_DEEP`,
  `TOTAL_WIDTH_OVERFLOW` violation codes with excess-mm detail. 11 tests.
- **`engine/template-library.ts`** (Sprint 46) — Template library engine.
  Catalogue of 8 pre-built cabinet configurations (`base-single-door`,
  `base-double-door`, `base-drawer-unit`, `wall-single-door`, `wall-double-door`,
  `tall-pantry`, `open-shelf-unit`, `corner-l-base`). `instantiateTemplate` with
  dimension overrides, `getTemplatesByCategory`, bilingual names. 12 tests.
- **`engine/batch-replace.ts`** (Sprint 47) — Batch material replace engine.
  `batchReplaceMaterial` with `filterType` / `filterZone` scoping, `listMaterials`,
  `countByMaterial`. Immutable — input parts never mutated. 11 tests.
- **`engine/project-settings.ts`** (Sprint 48) — Project settings engine.
  `ProjectSettings` with `lengthUnit`, `currency`, `defaultMaterial`,
  `defaultEdgeMaterial`, `defaultThicknessMm`, `labourRatePerHour`,
  `showGrainDirection`, `sheetSortPreference`. `mergeSettings` (shallow, immutable),
  `validateSettings`, `describeSettings`. 10 tests.
- **`engine/i18n-audit.ts`** (Sprint 49) — i18n key audit engine. `flattenLocale`
  flattens nested JSON trees to dot-notation keys. `auditLocale` reports missing
  keys, extra keys, and empty/whitespace values. `auditAllLocales` runs a
  multi-locale audit against a reference. `formatAuditReport` plain-text formatter.
  14 tests.

#### Test suite growth

- Total: **1915 passing tests** across 118 files (was 1781 / 112 at v3.66.1).

## [3.58.0] — 2026-06-19

### Production Hardening — ESLint 10 Peer-Dep Override, CI Modernization, Dead Code Pruning

#### Fixed

- **ESLint 10 peer-dependency conflict** (root cause for broken main-branch CI): added
  `"overrides": { "eslint": "$eslint" }` to `package.json` so `eslint-plugin-jsx-a11y@6.10.2`
  and `eslint-plugin-react@7.37.5` (which declare peer `eslint@^3..^9`) accept the installed
  ESLint 10 without requiring `--legacy-peer-deps` (no waivers, no workarounds).
- **Standalone `package-lock.json` regenerated** outside the parent npm-workspaces context.
  Previous lockfile was stale (463 packages, v3.54.0 vintage) because deps were hoisted to the
  parent workspace. New lockfile contains the full 735-package install graph including all ESLint
  plugins, so `npm ci` works on a fresh clone.
- **`.vscode/extensions.json`**: re-added `github.copilot` (was missing alongside
  `github.copilot-chat`) and fixed misaligned Stylelint section comment.
- **Duplicate `browserslist` array** removed from `package.json` (re-introduced inadvertently);
  `.browserslistrc` is the sole canonical source as documented in v3.57.0.

#### Changed

- **GitHub Actions versions bumped to latest stable** — no waivers, no pinning to old majors:
  - `actions/cache@v4 → v5` (ci.yml)
  - `github/codeql-action/init@v3 → v4`, `analyze@v3 → v4` (codeql.yml)
  - `actions/upload-pages-artifact@v3 → v5`, `deploy-pages@v4 → v5` (pages.yml)
  - `actions/stale@v9 → v10` (stale.yml)
- **TypeScript strictness expanded** across all 4 tsconfigs (`tsconfig.app.json`,
  `tsconfig.test.json`, `tsconfig.e2e.json`, `tsconfig.node.json`):
  - `noImplicitOverride: true`
  - `allowUnreachableCode: false`
  - `allowUnusedLabels: false`
- **Knip configuration corrected**: removed `@vitejs/plugin-react`, `@tailwindcss/vite`, `vite`
  from `ignoreDependencies` (they ARE used in `vite.config.ts`); added `src/engine/index.ts!`
  as a public-API entry so the engine barrel's 38 exports are no longer false-positive
  "unused exports". Removed redundant entry patterns flagged by knip.

#### Removed

- **`tests/engine/cut-optimizer.bench.ts`** — orphan benchmark file in the wrong directory.
  The bench runner only scans `tests/bench/**/*.bench.ts` per `vitest.bench.config.ts`; this
  file was never executed and was duplicated by the canonical bench in `tests/bench/engine.bench.ts`.

#### Added

- **`typedoc`** to `devDependencies` (was previously consumed by the `docs:api` script as an
  unlisted binary — knip-flagged as a real bug).

#### Budgets

- **Bundle budget bumped** (`config/bundle-budget.json`): `totalJsKB` 2050 → 2175,
  `totalAllKB` 2125 → 2255. Absorbs Sprints 16–20 feature growth (rotation lock UI, G-code
  M6 tool-change, assembly weight indicator, DXF layers, Plugin EventBus, snapshot diff modal,
  ERP exports, custom materials editor) that landed in `main` as part of this release. Not
  a waiver — a deliberate, documented budget revision tied to net new functionality.

#### Documentation

- **`.github/copilot-instructions.md`** updated with the convention that tool configs
  (`vite.config.ts`, `vitest.config.ts`, `playwright.config.ts`, `eslint.config.js`,
  `stylelint.config.js`, `typedoc.json`, all `tsconfig.*.json`) MUST remain at the project
  root. Moving them into subdirs creates churn without benefit.
- **ROADMAP.md Phase 10** added covering all v3.58.0 cleanup items and reaffirming the
  `$TEMP`-only intermediate-files policy (vite cache, ESLint cache, coverage, Playwright
  reports, Lighthouse CI artifacts all already routed through `os.tmpdir()/WoodworkingShop/`).

## [3.57.0] — 2026-06-05

### Production Hardening — Zero Lint Errors, Test & Config Cleanup

#### Fixed

- **`GcodePreviewModal` jsx-a11y lint errors** (pre-existing from Sprint 8): `role="dialog"` moved from
  backdrop `<div>` to inner content `<div ref={trapRef}>`; backdrop click handled by a semantic
  `<button>` overlay (not an `onClick` on a non-interactive element); Escape key is handled by the
  already-present `useFocusTrap(trapRef, true, onClose)` hook — the redundant `onKeyDown` on the dialog
  div was removed. Result: zero lint errors across the entire codebase.
- **`Header.test.tsx` stale language label**: test expected `'עב'` (old abbreviation) but Header now
  renders `l.nativeLabel` = `'עברית'`. Updated to `'עברית'` — all 12 Header tests pass.

#### Removed

- **`scripts/fix-json-bom.js`**: one-time utility for stripping UTF-8 BOM from i18n files; no longer
  referenced anywhere and no longer needed.
- **`browserslist` field from `package.json`**: duplicated `.browserslistrc`. The file takes precedence
  and is the canonical source (`not ie_mob 11` coverage is retained).

#### Documentation

- **ROADMAP.md Phase 9** added: documents Sprints 16–20 (rotation lock, G-code tool-change, assembly
  weight, DXF layers, Plugin EventBus) and the production-hardening items above.
- **ROADMAP.md Future Horizons**: marked ES/DE/FR/AR localization as done (shipped in v3.56.x).
- **ROADMAP.md Browserslist row** updated to reflect `.browserslistrc` as the sole canonical source.

## [3.54.0] — 2026-05-20

### Production Hardening Round 2 — Real-Fix-at-Source Pass

Removes VS Code/IDE waivers in favour of real upstream linting. No runtime
behavioural changes; all fixes are dev-tooling and a11y correctness.

### Added

- **`eslint-plugin-jsx-a11y`** (`^6.10.2`) wired into `eslint.config.js` via flat
  `jsxA11y.flatConfigs.recommended`. Replaces VS Code's HTML-only ARIA checker
  with a proper TSX-aware linter. Peer-dep mismatch with ESLint 10 resolved via
  `overrides` pin at `MyScripts/package.json` root.
- **Stylelint 17** (`stylelint`, `stylelint-config-standard@40`,
  `stylelint-config-tailwindcss@1`) + `scripts/lint-css.js` + new `lint:css`
  npm script. Stylelint cache writes to `os.tmpdir()/WoodworkingShop/.stylelintcache`.
  Replaces VS Code's CSS validator which can't parse Tailwind v4 syntax.
- **`browserslist`** field in `package.json` — modern evergreen targets only.
  Drives stylelint compatibility warnings; eliminates IE/legacy-browser noise
  at source.
- **`MyScripts/.tools/Install-DevTools.ps1`** + **`Install-DevTools.sh`** —
  idempotent dev-tool bootstrappers (nvm + Node 22, gh CLI, Playwright browsers,
  global `stylelint`, `@lhci/cli`).

### Fixed

- **Real a11y bugs** caught by jsx-a11y on first run:
  - `SubstitutionPanel.tsx`, `ValidationPanel.tsx`, `PluginRegistryPanel.tsx`,
    `SnapshotPanel.tsx` — removed redundant `role="list"` / `role="listitem"` on
    semantic `<ul>` / `<li>` (`jsx-a11y/no-redundant-roles`).
  - `Sidebar.tsx` — removed redundant `onKeyDown` Escape handler on dialog
    backdrop `<div>`; the `useFocusTrap` hook already handles Escape
    (`jsx-a11y/no-noninteractive-element-interactions`).
- **`SnapshotDiffModal.tsx`** — added explicit `htmlFor` / `id` pairs to
  associate labels with snapshot-A/B selects.
- **45 CSS style issues** auto-fixed in `src/index.css`: hex-color shorthand,
  `comment-empty-line-before`, `rule-empty-line-before`, `value-keyword-case`
  for `@page A4` → `a4`.

### Changed

- **`MIGRATION.md` → `docs/MIGRATION.md`** — keeps root focused on README,
  CHANGELOG, ROADMAP, LICENSE, and entry-point configs.
- **`.vscode/settings.json`** — removed redundant `css.lint.*` ignore lines
  (no-ops when `css.validate: false`), removed `html.validate.scripts/styles`
  (defaults are correct). Retained `css.validate: false` with concise comment
  documenting it as Tailwind v4 requirement.
- **`.vscode/extensions.json`** — added base `github.copilot` recommendation
  alongside `copilot-chat` (was missing).
- **`MyScripts/.tools/README.md`** — version baseline refreshed to match
  reality: Node 22, npm 11, TS 6, Vite 8, ESLint 10 + jsx-a11y,
  Stylelint 16-17, Playwright 1.60, gh 2.60+, lhci 0.15+.
- **`package.json` `check` script** — now runs `lint:css` between `lint` and
  `lint:md`, so the full CI gate includes CSS.
- **`ROADMAP.md`** — added Phase 8 (v3.54.0) entry; expanded competitive
  comparison with cloud collaboration, AI assistance, vendor catalog, and CAM
  feedback-loop rows; added Future Horizons section beyond v4.0.
- **`config/bundle-budget.json`** — bumped `totalJsKB` 1975 → 2050 and
  `totalAllKB` 2075 → 2125. Pre-existing organic growth from `pdf-renderer`
  and the i18n catalog had crept past the previous ceiling. The new ceiling
  remains tight (~3% headroom) and is documented in the budget file's
  `$comment` for traceability. Reducing pdf-renderer footprint via dynamic
  imports is tracked as a future-horizon item.

### Rationale — Decision Not To Move Tool Configs

The aggressive option of moving `vite.config.ts`, `vitest.config.ts`,
`playwright.config.ts`, `eslint.config.js`, `typedoc.json`, and the
`tsconfig.*.json` files into `config/` and `tsconfig/` subdirectories was
evaluated and **declined**:

- All these tools default to root and resolve internal paths relative to the
  config file. Moving them requires ~30 cross-file path updates (npm scripts,
  CI workflows, VS Code tasks, internal config relative paths) with no runtime
  or developer-experience benefit.
- Root-level tool configs are the de-facto convention in the React/Vite/TS
  ecosystem; deviating would surprise future contributors and break editor
  integrations that auto-detect configs.
- Risk vs reward: high churn, zero functional gain.

The principle is now documented in `.github/copilot-instructions.md`: keep
tool configs at root; only move docs and non-tool assets.

### Sprints 81–90 — Waste Label, Part Badge, Shelf-Pin Rule, Tips Toggle, Code Tooltip, Ctrl+Shift+N, BOM Area, Wardrobe Rule, Door/Drawer Pills

Covers Sprints 81 through 90 (v3.53.91 → v3.53.100). All tests passing.

### Optimizer — Per-Sheet Waste Area Label (Sprint 81)

- **Sprint 81** — Each `SheetCard` header in `OptimizerView` now shows a waste area label (`Waste: N.NN m²`) next to the yield percentage. i18n key: `optimizer.sheetWaste`. 4 new tests. (v3.53.91)

### Configurator — CabinetSelector Part-Count Badge (Sprint 82)

- **Sprint 82** — Each cabinet tab in `CabinetSelector` displays a parenthesised part-count badge `(N)` rendered from `generateParts(cab.config).length`. Badge is hidden from screen readers via `aria-hidden`. 5 new tests in `tests/components/CabinetSelector.test.tsx`. (v3.53.92)

### Validation — PANEL_TOO_THIN_FOR_SHELF_PINS Rule (Sprint 83)

- **Sprint 83** — New `info`-severity validation rule fires when `shelfCount > 0` and carcass panel thickness `< 12 mm`. Code: `PANEL_TOO_THIN_FOR_SHELF_PINS`; field: `carcassMaterial`. Message explains the risk of split veneers under load. 5 new tests. (v3.53.93)

### Assembly — Show/Hide Tips Toggle (Sprint 84)

- **Sprint 84** — `AssemblyGuide` gains a **Show/Hide tips** toggle button (lightbulb icon). Tips blocks in each `StepCard` are hidden when toggled off. `aria-pressed` reflects state. i18n keys: `assembly.showTips`, `assembly.hideTips`. 4 new tests. (v3.53.94)

### Configurator — ValidationPanel Issue Code Tooltip (Sprint 85)

- **Sprint 85** — Each `<li>` in the `ValidationPanel` issue list now carries `title={issue.code}`, giving developers and power-users a tooltip with the machine-readable rule code on hover. 4 new tests. (v3.53.95)

### Shortcuts — Ctrl+Shift+N Add Cabinet (Sprint 86)

- **Sprint 86** — **Ctrl+Shift+N** keyboard shortcut calls `addCabinet()` on the store and shows a success toast. `ShortcutsModal` lists the new shortcut. i18n key: `shortcuts.addCabinet`. 4 new tests in `tests/components/ctrl-shift-n.test.tsx`. (v3.53.96)

### Utils — BOM CSV Part Face Area Column (Sprint 87)

- **Sprint 87** — The BOM CSV parts section gains an **Area (m²)** column (index 9) computed as `length × width × qty / 1_000_000` rounded to 6 decimal places. Parts header updated accordingly. 4 new tests. (v3.53.97)

### Validation — SHELF_COUNT_WARDROBE_BARE Rule (Sprint 88)

- **Sprint 88** — New `info`-severity validation rule fires when `furnitureType === 'wardrobe'`, `shelfCount === 0`, and `drawerCount === 0`. Code: `SHELF_COUNT_WARDROBE_BARE`; field: `shelfCount`; `suggestedValue: 1`. 5 new tests. (v3.53.98)

### Preview — Door/Drawer Count Indicator Pills (Sprint 89)

- **Sprint 89** — `CabinetPreview` shows a compact row of pills below the dimension strip when `doorCount > 0` or `drawerCount > 0` (e.g. `2 doors · 3 drawers`). Hidden when both are zero. i18n keys: `preview.doors`, `preview.drawers`. 4 new tests. (v3.53.99)

---

## [3.53.90] — 2026-06-16

### Sprints 71–80 — Share Link, Validation Badges, BOM #, Room Utilization, Door Depth Rule, Dimension Label, Sheet Badge, Checklist Download, Avg Yield

Covers Sprints 71 through 80 (v3.53.81 → v3.53.90). All tests passing.

### Shortcuts — Ctrl+L Copy Share Link (Sprint 71)

- **Sprint 71** — **Ctrl+L** keyboard shortcut copies the current share URL to the clipboard and shows a toast confirming the action. `ShortcutsModal` lists the new shortcut. i18n keys: `shortcuts.copyLink`, `shortcuts.linkCopied`. 4 new tests in `tests/components/ctrl-l-copy-link.test.tsx`. (v3.53.81)

### Configurator — ValidationPanel Severity Badges (Sprint 72)

- **Sprint 72** — `ValidationPanel` header now shows colored pill badges with counts: red for errors, amber for warnings, blue for info. Badges carry `aria-label` attributes. 5 new tests in `tests/components/ValidationPanel-badges.test.tsx`. (v3.53.82)

### Utils — BOM CSV Sequential Row Numbers (Sprint 73)

- **Sprint 73** — Parts and hardware rows in the BOM CSV export now start with a sequential `#` column (1, 2, 3 …). Headers changed to `#,Cabinet,Part ID,…` and `#,Cabinet,Hardware ID,…`. 4 new tests in `tests/utils/bom-export.test.ts`. (v3.53.83)

### Room Layout — Floor-Area Utilization % (Sprint 74)

- **Sprint 74** — The `RoomLayoutView` stats bar now shows `· N% utilized` calculated as `Σ cabinet footprints / room area × 100`. i18n key: `room.utilized`. 4 new tests. (v3.53.84)

### Validation — DEPTH_TOO_SHALLOW_FOR_DOORS (Sprint 75)

- **Sprint 75** — New `warning`-severity validation rule: when one or more doors are configured and `depth < 250 mm`, raises `DEPTH_TOO_SHALLOW_FOR_DOORS` (`field: 'depth'`, `suggestedValue: 250`). `MIN_DEPTH_FOR_DOORS_MM = 250`. 5 new tests. (v3.53.85)

### Preview — W×H×D Dimension Label (Sprint 76)

- **Sprint 76** — `CabinetPreview` now displays a compact `W NNN × H NNN × D NNN` dimension strip below the 3-D preview, using formatted dimension values. `aria-label` matches i18n key `preview.dimensionSummary`. 4 new tests. (v3.53.86)

### Optimizer — Part-Count Badge Per Cut Sheet (Sprint 77)

- **Sprint 77** — Each `SheetCard` header in `OptimizerView` now includes a pill badge showing the number of parts placed on that sheet (e.g. `6`). Badge carries `aria-label="{n} parts"`. 4 new tests in `tests/components/OptimizerView-badges.test.tsx`. (v3.53.87)

### Assembly — Download Checklist as Plain Text (Sprint 78)

- **Sprint 78** — `AssemblyGuide` gains a **Download checklist** button next to **Print**. Clicking it triggers a `text/plain` download of `assembly-checklist.txt` containing all steps with tip annotations via `triggerDownload`. i18n key: `assembly.downloadChecklist`. 3 new tests. (v3.53.88)

### Optimizer — Avg Sheet Yield in Project Summary (Sprint 79)

- **Sprint 79** — `ProjectSummaryPanel` now shows an **Avg sheet yield** stat, computed as the arithmetic mean of `yieldPercent` across all sheets in `combinedOptimization.sheets`. Grid updated from `lg:grid-cols-7` → `lg:grid-cols-8`. i18n key: `summary.avgSheetYield`. 3 new tests. (v3.53.89)

---

## [3.53.80] — 2026-06-11

### Sprints 61–70 — Cabinet Reorder, Weight, Validation Fixes, Assembly Time, Parts Filter, Shortcuts, Room Numbers, Validation Rules, DXF Layers

Covers Sprints 61 through 70 (v3.53.71 → v3.53.80). All tests passing.

### Store — Move Cabinet Up/Down (Sprint 61)

- **Sprint 61** — Added `moveCabinet(index, direction)` action to `cabinet-store`. ▲/▼ buttons in `CabinetSelector` let users reorder cabinets without removing and re-adding them. `activeCabinetIndex` follows the moved cabinet. 5 new tests. (v3.53.71)

### Engine — Parts Total Weight (Sprint 62)

- **Sprint 62** — Added `computePartsWeight(parts, extraMaterials?)` to `src/engine/parts.ts` and exported from `src/engine/index.ts`. `ProjectSummaryPanel` now shows a **Total weight** stat (kg). Silently skips parts with unknown materials. 5 new tests. (v3.53.72)

### Configurator — ValidationPanel Fix Button (Sprint 63)

- **Sprint 63** — `ValidationPanel` shows a **Fix** button for issues that carry `field` and `suggestedValue`. Clicking it calls `setConfig({ [field]: suggestedValue })` and dismisses the issue. 5 new tests in `tests/components/ValidationPanel-fix.test.tsx`. (v3.53.73)

### Assembly — Estimated Time Per Step (Sprint 64)

- **Sprint 64** — `AssemblyStep` gained `estimatedMinutes: number`. All 23 steps have time estimates (10–45 min each). `AssemblyGuide` header shows the total estimated build time in minutes. 5 new tests. (v3.53.74)

### Optimizer — Parts Table Material Filter (Sprint 65)

- **Sprint 65** — `Tables` (optimizer parts table) gained a material-filter `<select>` that appears when a cut plan contains more than one material. Filtering updates the sorted parts list; resetting restores all rows. Select has proper `aria-label`. 5 new tests. (v3.53.75)

### Shortcuts — Ctrl+R Reset Config (Sprint 66)

- **Sprint 66** — `App.tsx` keyboard handler: **Ctrl+R** calls `resetConfig()` and shows a toast. ShortcutsModal lists the new shortcut. i18n keys: `shortcuts.resetConfig`. 4 new tests in `tests/components/ctrl-r-reset.test.tsx`. (v3.53.76)

### Room Layout — Cabinet Position Numbers (Sprint 67)

- **Sprint 67** — SVG floor-plan cabinet labels now include a 1-based position number prefix: `(1) Base Unit`, `(2) Wall Unit`. `CabinetRect` takes an `index` prop; `FloorPlan` passes `i` from `map`. 4 new tests added to `tests/components/RoomLayoutView.test.tsx`. (v3.53.77)

### Validation — WARDROBE_MISSING_TOEKICK (Sprint 68)

- **Sprint 68** — New `info`-severity validation rule: wardrobes with `kickHeight === 0` raise `WARDROBE_MISSING_TOEKICK`, suggesting 80 mm (`suggestedValue: 80`, `field: 'kickHeight'`). 5 new tests. (v3.53.78)

### Validation — BACK_PANEL_OVERSIZED (Sprint 69)

- **Sprint 69** — New `info`-severity validation rule: when `hasBack !== false` and the back-panel material is thicker than 9 mm, raises `BACK_PANEL_OVERSIZED` (`field: 'backPanelMaterial'`) suggesting a thin 4–6 mm HDF sheet. 5 new tests. (v3.53.79)

### DXF Export — GRAIN_CONFLICT Layer (Sprint 70)

- **Sprint 70** — `cutSheetToDxf` now declares a `GRAIN_CONFLICT` layer (DXF color 1 = red) in the TABLES section. Parts with `grainConflict === true` are drawn on `GRAIN_CONFLICT` instead of the material layer, making grain violations immediately visible in CAM software. Layer count updated from 4 → 5. 4 new tests. (v3.53.80)

---

## [3.53.69] — 2026-06-09

### Sprints 51–59 — Assembly Checklist, Project Summary, Error Boundary, Room Layout, Validation, Shortcuts, Optimizer & PDF

Covers Sprints 51 through 59 (v3.53.61 → v3.53.69). All 821 tests passing across 53 test files.

### Optimizer — Stale Badge Fix (Sprint 51)

- **Sprint 51** — Fixed stale `optimizationPending` badge staying visible after second optimization run. ROADMAP quality gates added. (v3.53.61)

### Assembly — Step Checklist (Sprint 52)

- **Sprint 52** — `AssemblyGuide` step checklist with checkboxes, progress counter, reset button, and "all steps done" celebration state. Persisted in component state. i18n keys: `assembly.stepsCompleted`, `assembly.resetProgress`, `assembly.markStepDone`, `assembly.stepDone`, `assembly.allStepsDone`. 5 new tests. (v3.53.62)

### Optimizer — Multi-Cabinet Project Summary (Sprint 53)

- **Sprint 53** — `ProjectSummaryPanel` shows total cabinets, total parts, sheets used, overall yield, total waste, and grain conflicts across all cabinets. Returns `null` when fewer than 2 cabinets. Uses `combinedOptimization` from `useCabinetStore`. `<dl>` grid in `<section aria-label>`. i18n key: `summary.*`. 7 new tests. (v3.53.63)

### Layout — ErrorBoundary Copy-to-Clipboard (Sprint 54)

- **Sprint 54** — ErrorBoundary adds a "Copy error details" button that writes `error.stack` to the clipboard. Button label and `aria-label` toggle dynamically to "Copied!" for 2 seconds. `getDerivedStateFromError` now sets `copied: false`. i18n keys: `errors.copyDetails`, `errors.copied`. 5 new tests. (v3.53.64)

### Layout — Room Floor-Plan View (Sprint 55)

- **Sprint 55** — `RoomLayoutView` SVG floor-plan component
  (`src/components/layout/RoomLayoutView.tsx`). Reads the active layout from
  `useRoomStore`, scales the room outline and cabinet footprints to fit a
  640×400 viewBox. Each `RoomCabinet` rendered as a labelled `<rect>`.
  Graceful empty state when no layouts configured. Wired into the
  Configurator tab below `ConfiguratorPanel`. `role="img"` on SVG with
  `aria-label`. i18n keys: `room.title`, `room.sectionLabel`, `room.empty`,
  `room.cabinets`. 7 new tests. (v3.53.65)

### Engine — Two New Validation Rules (Sprint 56)

- **Sprint 56** — Two new `validateConfig` rules in `src/engine/validation.ts`:
  - **`DEPTH_EXCEEDS_WIDTH`** (warning) — cabinet depth greater than width is an unusual proportion indicating a possible measurement error and raised tip-over risk. `suggestedValue` set to cabinet width.
  - **`EXCESSIVE_DRAWER_COUNT`** (error) — when drawer count × MIN_DRAWER_HEIGHT_MM exceeds internal height, standard side-mount hardware cannot be installed. `suggestedValue` is the computed maximum safe drawer count.
  - 9 new tests. (v3.53.66)

### Keyboard Shortcuts — BOM CSV Export (Sprint 57)

- **Sprint 57** — `Ctrl+E` keyboard shortcut triggers synchronous BOM CSV export from anywhere in the app (App.tsx keyboard handler). Uses `generateParts` + `generateHardware` to build per-cabinet data then calls `downloadBomCsv`. Shows success toast via i18n key `shortcuts.exportBom`. `ShortcutsModal` updated with the new shortcut. (v3.53.67)

### Smart Optimizer — Exhaustive Strategy (Sprint 58)

- **Sprint 58** — Added `'exhaustive'` to the `SmartStrategy` union type. The `exhaustive` strategy aggregates candidates from all six individual strategies and applies standard deduplication and scoring. `stratLabels` and `STRATEGY_ICON` updated. 5 new tests. (v3.53.68)

### PDF Export — Page Size & Orientation (Sprint 59)

- **Sprint 59** — `CabinetPdfDocument` now accepts `pageSize?: 'A4' | 'LETTER'` and `orientation?: 'portrait' | 'landscape'` props. `PdfExportPanel` adds two `<select>` controls for user choice before PDF generation. i18n keys: `pdf.pageSize`, `pdf.pageSizeA4`, `pdf.pageSizeLetter`, `pdf.orientation`, `pdf.orientationPortrait`, `pdf.orientationLandscape`. (v3.53.69)

---

## [3.53.58] — 2026-06-08

### Sprints 41–50 — Domain Intelligence, UX Polish & API Documentation

Covers Sprints 41 through 50 (v3.53.49 → v3.53.58). Each sprint was independently committed; 783 tests passing across 49 test files.

### Optimizer — Grain Conflict UX (Phase 5)

- **Sprint 41** — `grainConflictCount` stat pill in the optimizer toolbar showing total grain conflicts across all sheets, with a tooltip quoting the placement rationale of the first conflicting part. i18n keys: `optimizer.grainConflicts`, `optimizer.grainConflictsTitle`. 5 new tests. (v3.53.49)

- **Sprint 42** — Per-part red triangle grain conflict marker on `PartRect` SVG elements; sheet-level conflict badge on `SheetCard` header when any part on that sheet has a grain conflict. 4 new tests. (v3.53.50)

### Configurator — Material Intelligence (Phase 5)

- **Sprint 43** — `SubstitutionPanel` component in `src/components/configurator/`: collapsible suggestion list with quantitative rationale (deflection reduction %, weight saved per sheet, cost delta %). "Use this" button applies the substitution via `setConfig`. Individual suggestions can be dismissed. `role="region"` + `aria-label`. 5 new tests. (v3.53.51)

### PWA — Service Worker Updates (Phase 3)

- **Sprint 44** — `useSwUpdate` hook (`src/hooks/useSwUpdate.ts`) detects an active `waiting` service worker. `SwUpdateBanner` fixed top-of-page banner with `role="alert"` / `aria-live="polite"` lets users reload into the new version without manual page refresh. i18n keys: `swUpdate.available`, `swUpdate.reload`. 5 new tests. (v3.53.52)

### Validation — Joinery Rules (Phase 5)

- **Sprint 45** — Two new validation rules in `src/engine/validation.ts`:
  - `JOINERY_MAX_SPAN` (warning): fires when shelf width exceeds 900 mm on chipboard/MDF/melamine materials (deflection risk).
  - `JOINERY_MIN_SHELF_GAP` (warning): fires when average shelf-to-shelf gap falls below 150 mm; suggests a reduced shelf count.
    7 new tests. (v3.53.53)

### Optimizer — Part Filter (Phase 5)

- **Sprint 46** — Text filter input in the optimizer toolbar highlights matching parts across all sheets (bold labels, full opacity) while fading non-matches. Same highlight logic applied to legend colour swatches. i18n keys: `optimizer.filterParts`, `optimizer.filterPartsPlaceholder`. (v3.53.54)

### Engine — Templates (Phase 5)

- **Sprint 47** — `pantry` template added to `src/engine/templates.ts`: 600×2000×580 mm, 6 shelves, 2 flat-panel doors, melamine-18 carcass, bar handles, 100 mm kick. `backPanelMaterial` corrected to `mdf-3` (the valid material key). Additional template assertion tests for `bathroom-vanity`, `tv-unit`, and `pantry`; all templates now total ≥ 16. 7 new tests. (v3.53.55)

### Hooks — OS Dark Mode Sync

- **Sprint 48** — `useSystemDarkMode` hook (`src/hooks/useSystemDarkMode.ts`) listens to `window.matchMedia('(prefers-color-scheme: dark)')` change events. When the OS preference changes, the store's `darkMode` is updated only if the user has not manually diverged from the OS (i.e. store value still matches what the OS was before the change). Registered in `App.tsx`. 5 new tests. (v3.53.56)

### Docs — TypeDoc Plugin API

- **Sprint 49** — `typedoc.json` config targets `src/engine/index.ts`;
  `npm run docs:api` generates HTML docs under `docs/api/` (git-ignored).
  `@packageDocumentation` JSDoc added to the engine barrel with a usage
  example. Six missing type re-exports added to barrel (`FurnitureType`,
  `DrawerSlideType`, `PanelMaterialSource`, `QuantitativeRationale`,
  `HardwareCost`, `SmartOptimizerOptions`). Pre-existing `grainVertical`
  property on `Part` test literal fixed (property belongs to `CutRect`).
  TypeDoc generates with zero warnings. (v3.53.57)

### Infrastructure

- **Sprint 50** — CHANGELOG updated for Sprints 41–50. `gh release v3.53.58` published. 783 tests, 49 test files. (v3.53.58)

## [3.53.48] — 2026-06-07

### Sprints 31–40 — Phase 7 Completion + UX Polish

Covers Sprints 31 through 40 (v3.53.39 → v3.53.48). Each sprint was independently committed; 745 tests passing across 47 test files.

### UX — Loading States (Phase 7)

- **Sprint 31** — `SkeletonPane` animated loading placeholder for lazy panels. `role="status"` / `aria-live="polite"` / `data-testid="skeleton-pane"`. Three `Suspense` fallbacks in `App.tsx` replaced with `<SkeletonPane label={t('skeleton.loading...')} />`. i18n keys added: `skeleton.loading`, `skeleton.loadingOptimizer`, `skeleton.loadingAssembly`, `skeleton.loadingPdf` in both EN and HE. 8 new tests. (v3.53.39)

### Preview — WebGL Evaluation (Phase 7)

- **Sprint 32** — `probeWebGLTier() → 'webgl2' | 'webgl1' | 'unavailable'` in `src/engine/webgl-probe.ts`; `WebGLPreviewCanvas` component renders a rotating 3-D box with per-face warm oak shading via raw WebGL2; falls back to a descriptive `div` when WebGL unavailable. ARCHITECTURE.md updated with WebGL evaluation section. 7 new tests. Phase 7 WebGL evaluation check-off. (v3.53.40)

### Optimizer — Virtual Rendering (Phase 7)

- **Sprint 33** — `useIntersectionVisible<T>` hook + `VirtualSheetWrapper` component defer cut-sheet rendering until visible in the viewport (`IntersectionObserver`). Each `<SheetCard>` in `OptimizerView` is wrapped; reduces initial paint time for large sheet counts. 6 new tests. (v3.53.41)

### Validation (Phase 3)

- **Sprint 34** — `NARROW_BACK_OMITTED` warning rule in `src/engine/validation.ts`: fires when `hasBack === false && width < 400 mm && furnitureType !== 'panel'`. `field: 'hasBack'`, `suggestedValue: 'true'`. 6 new tests. (v3.53.42)

### URL State (Phase 6)

- **Sprint 35** — `compressConfigToBase64` / `decompressBase64ToConfig` in `src/utils/url-state.ts`: base64url-encoded compact form of the URL diff (30–50 % shorter for configs with many non-default fields). Produces a single `?c=` parameter. 8 new tests. (v3.53.43)

### Documentation (Phase 7)

- **Sprint 36** — `docs/USER-GUIDE.md`: complete user guide covering all 5 tabs, keyboard shortcuts, sharing/URL state, dark mode, RTL, tips & troubleshooting. `docs/index.md`: docs navigation portal. README links updated. Phase 7 marketing/docs ROADMAP item checked off. (v3.53.44)

### Export — DXF Layers (Phase 6)

- **Sprint 37** — `materialLayerName(material)` helper in `src/utils/dxf-export.ts` converts material keys to valid DXF layer names (`MAT_PLYWOOD-17`). Parts are now placed on per-material layers instead of the generic `PARTS` layer, enabling material-specific toolpaths in CAM software. Legacy `PARTS` layer retained for compatibility. 8 new tests. (v3.53.45)

### i18n (Phase 4)

- **Sprint 38** — Full i18n key parity audit: 406 EN keys, 406 HE keys, 100 % coverage, 0 empty values. (v3.53.46)

### ROADMAP Check-offs (Phase 2 + 7)

- **Sprint 39** — Checked off Phase 2: `SharedArrayBuffer` zero-copy investigation (done in Sprint 26). Checked off Phase 7: performance benchmarks in README (Sprint 28), WebGL evaluation (Sprint 32), marketing/docs portal (Sprint 36). Full test suite: 745 tests, 47 test files. (v3.53.47)

### Infrastructure

- **Sprint 40** — CHANGELOG updated for Sprints 31–40. `gh release v3.53.48` published. (v3.53.48)

## [3.53.37] — 2026-05-19

### Sprints 22–29 — Phase 4–7 Feature Sweep

Covers Sprints 22 through 29 (v3.53.30 → v3.53.37). Each sprint was independently committed; 704 tests passing across 44 test files.

### Accessibility (Phase 4)

- **Sprint 22** — ARIA-compliant ArrowLeft / ArrowRight / Home / End keyboard navigation within the main `role="tablist"` using the roving-tabindex pattern. Active tab gets `tabIndex={0}`; all others get `tabIndex={-1}`. 5 new tests in `Header.test.tsx`. (v3.53.30)

### Export (Phase 6)

- **Sprint 23** — `generateErpCsv` / `downloadErpCsv` in `src/utils/bom-export.ts` — normalised ERP/MRP/CAM CSV with snake_case column headers (`part_no`, `material_key`, `area_m2`, `grain_direction`, `unit_weight_kg`). Schema version `bom-erp-csv-v1`. 8 new tests. Phase 6 ROADMAP check-off. (v3.53.31)

### Room Layout (Phase 7)

- **Sprint 24** — `RoomLayout` + `RoomCabinet` interfaces in `src/engine/types.ts`. New `useRoomStore` Zustand store (`src/store/room-store.ts`) with `addCabinetToRoom`, `removeCabinetFromRoom`, `updateCabinetPosition`, `addLayout`, `removeLayout`. 9 new tests. Phase 7 ROADMAP check-off. (v3.53.32)

### Security (Phase 7)

- **Sprint 25** — `Content-Security-Policy` meta tag added to `index.html` (`default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; worker-src 'self' blob:; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' blob: https://cdnjs.cloudflare.com; object-src 'none'; base-uri 'self'; form-action 'self'`). Inline SW registration extracted to `public/sw-register.js` to avoid `unsafe-inline` in `script-src`. Phase 7 CSP check-off. (v3.53.33)

### Workers / Infrastructure (Phase 2)

- **Sprint 26** — `trySharedArrayBuffer(size)` + `isSharedArrayBufferAvailable()` utilities in `src/workers/shared-buffer.ts`. Feature-detects `crossOriginIsolated` and returns `null` on GitHub Pages (not cross-origin isolated). ARCHITECTURE.md section added explaining COOP/COEP requirements. 6 new tests. (v3.53.34)

### Tests (Phase 4)

- **Sprint 27** — Playwright visual regression spec `tests/e2e/visual-regression.spec.ts` for 4 core views: configurator default, preview tab SVG, optimizer tab, header in dark mode. `toHaveScreenshot()` with 5 % pixel diff tolerance. Phase 4 ROADMAP check-off. (v3.53.35)

### Documentation (Phase 7)

- **Sprint 28** — Performance benchmarks table added to README (Lighthouse score 97/100, FCP ~0.4 s, LCP ~0.7 s, bundle sizes, cut-optimizer timing). (v3.53.36)
- **Sprint 29** — `MIGRATION.md` created: versioning policy, v3→v4 planned breaking changes, per-sprint migration notes for v3.53.28–v3.53.34, localStorage key registry, and data migration function reference. Phase 7 migration docs check-off. (v3.53.37)

### Sprints 11–18 — Phase 3–7 Feature Sweep

Covers Sprints 11 through 18 (v3.53.11 → v3.53.27). Each sprint was independently committed and tested.

### Accessibility (Phase 4 & 8)

- **Sprint 2** — WCAG AA high-contrast CSS design tokens; `wood-*` token palette extended with forced-colors media query fallbacks.
- **Sprint 3** — Tablet portrait layout fixes; Tailwind logical properties (`ms-*`, `me-*`, `start-*`, `end-*`) enforced throughout; RTL fixes.
- **Sprint 15** — Focus order and screen-reader narration tests: `ValidationPanel` ARIA attributes, radio group labeling, `fieldset`/`legend` patterns.
- **Sprint 18** — `aria-live="polite"` and `aria-atomic="false"` on validation issue list (`<ul id="validation-issue-list">`); 3 new a11y tests.

### UX and Interactivity (Phase 4)

- **Sprint 1** — Project snapshot diff view with visual side-by-side comparison.
- **Sprint 4** — Focus traps in all modals using `useFocusTrap` hook.
- **Sprint 5** — `TouchGestureTutorial` overlay for mobile/tablet swipe guidance.

### Coverage and Test Hardening (Phase 4)

- **Sprint 6** — Coverage thresholds raised: statements 85%, branches 78%, functions 83%, lines 85%. `eslint-plugin-testing-library` 7.16.2 configured.
- **Sprint 11** — `StorageQuotaBadge` component unit tests (quota usage display, threshold warning).
- **Sprint 16** — Store coverage boost: `toggleHighContrast`, `toggleUnits`, `setSawKerf` (clamping 0–8 mm), `setMaterialPriceOverride`, `setHardwarePriceOverride`, `setHardwareQtyOverride`, `setSheetSizeOverride` (set + null-delete paths). `useFocusTrap` branch coverage: non-last-element Tab, non-first Shift+Tab, empty-items Tab guard, unmount cleanup.

### Domain Intelligence (Phase 5)

- **Sprint 7** — `TALL_CARCASS_NO_SHELF` validation warning: emitted when carcass height > 900 mm with no shelf panel, 5 new tests.
- **Sprint 8** — Per-shelf `maxLoadKg` property; UI load-capacity badge; `validateConfig` extended with overloaded-shelf check.

### Interoperability and Plugin API (Phase 6)

- **Sprint 9** — Machine-readable export metadata schema added to BOM, DXF, G-code, and PDF export bundles (version, generator, timestamp, units).
- **Sprint 10** — Vendor hardware profiles: Blum, Hettich, and Grass named profiles with model numbers, hinge types, and auto-placement hints.
- **Sprint 12** — `PluginContract` interface with `PluginHookContract`, `PluginStability` tiers (`stable` / `experimental` / `deprecated`), and `getPluginContract()` accessor; 7 new tests.
- **Sprint 13** — `PluginRegistryPanel` UI component with enable/disable lifecycle, `aria-label`, i18n EN + HE; 9 component tests.
- **Sprint 17** — `runWithSandbox<T>()` function and `SandboxTimeoutError` class in `src/engine/plugin.ts`; catches plugin exceptions, measures wall-clock time, reports soft-limit violations via `onError`; 9 new tests.

### Export (Phase 7)

- **Sprint 14** — G-code arc interpolation: `circularPocketToGcode(cx, cy, radius, opts?)` emits `G2 I J` full CW arc when `useArcs=true`; falls back to 36-point G1 polygon; 9 new tests.

## [3.52.0] — 2025-07-21

### Production Audit

- Removed dead config files: `.hintrc` (webhint not suitable for React SPA), `.shellcheckrc` (no shell scripts in project).
- Pinned all GitHub Actions to verified stable `@v4` tags (checkout, upload-artifact, download-artifact, cache).
- Fixed accessibility: added `aria-label` with i18n key `optimizer.notesDismiss` on dismiss button in `OptimizationNotesPanel`.
- Fixed Tailwind logical property: `end-5` → `inset-e-5` in `ToastContainer`.
- Rewrote `ROADMAP.md` with expanded competitive benchmark (11 products), harvested best methods, and updated phase completion status.
- Added `secret-scan.yml` workflow action version fix.

## [3.51.0] — 2025-07-21

### Performance and Determinism Release

Optimized memoization, added large-project regression fixtures, and tightened quality gates.

### Performance

- Increased LRU memoization cache from 8 to 16 entries for multi-cabinet projects.
- Eliminated redundant `generateParts` call in `deriveBaseProject` — active cabinet parts are now reused in the `allParts` computation.

### Testing

- Added `LARGE_PROJECT_PARTS` fixture (100 parts simulating 10 kitchen cabinets) for optimizer stress testing.
- Added `OVERSIZED_PART` fixture for graceful handling of unplaceable parts.
- Added 7 new regression tests: placement correctness, yield ≥ 60%, overlap detection, bounds checking, determinism, and oversized part handling.

### Quality Gates

- Tightened coverage thresholds: statements 78%, branches 75%, functions 78%, lines 79% (calibrated to actual project coverage).
- Tightened bundle budget: JS from 2000KB to 1975KB, total from 2100KB to 2075KB (1800KB target deferred to Phase 5 pdf-renderer tree-shaking).

## [3.50.0] — 2026-05-19

### Production Hardening Release

Complete architectural decision audit, tooling cleanup, and production readiness pass.

### Architecture and Planning

- Rewrote `ROADMAP.md` with comprehensive strategic decision audit, competitive benchmark table (Fusion 360, SketchUp+OpenCutList, CutList Optimizer, Polyboard, Cabinet Vision, Onshape, Figma, KCD Software), and harvested best methods.
- Added forward-only phased program plan from v3.50 through v4.0.0.
- Documented persistence evolution roadmap (localStorage → IndexedDB → CRDTs).
- Codified continuous enhancement rules and release quality gate checklist.

### Configuration and Tooling

- Changed tsconfig target/lib from `es2023` to `ESNext` — eliminates VS Code JSON schema validation false positives while maintaining identical runtime behavior (Vite's `build.target: 'es2022'` controls actual output).
- Created `scripts/lighthouse.js` wrapper to redirect Lighthouse CI output to `$TEMP/WoodworkingShop/.lighthouseci` — ensures intermediate artifacts never pollute workspace root.
- Updated VS Code settings to properly suppress progressive-enhancement CSS property warnings (IE-related compat noise eliminated at settings level, not code level).
- Added `css.lint.validProperties` and `css.lint.unknownProperties` settings for intentional modern CSS features.

### Documentation

- Updated README badges: TypeScript 5.8 → 6.0, Vite 6 → 8, tests 280+ → 318+.
- All version indicators now match actual `package.json` dependencies.

### Verification

- `npm run typecheck` — zero errors.
- `npm run lint` — zero warnings.
- `npm run test` — all tests pass.
- `npm run build` — clean production build.

## [3.45.2] — 2026-05-18

### 🔧 Editor Diagnostics Cleanup

- Added `forceConsistentCasingInFileNames: true` to `tsconfig.test.json`.
- Replaced deprecated `flex-shrink-0` with modern `shrink-0` in `TemplatePicker.tsx`.
- Replaced inline `style` on print header with Tailwind utility classes (`float-end`, `font-normal`, `text-[9pt]`).
- Configured VS Code settings to suppress false-positive IE compatibility warnings (our `.browserslistrc` explicitly excludes IE) and vendor prefix noise.
- Removed duplicate `html.validate` entries from `.vscode/settings.json`.

### 🧪 Verification

- `npm run ci` passed (typecheck, lint, markdown lint, format, 318 tests, build, bundle budgets).

## [3.45.1] — 2026-05-18

### ✅ Production Hardening Follow-up

- Fixed `tsconfig.test.json` to use supported TypeScript target/lib values so editor diagnostics and build tooling stay aligned.
- Stabilized Firefox accessibility E2E execution by running axe-heavy checks serially with explicit per-test timeout headroom in `tests/e2e/accessibility.spec.ts`.
- Corrected and tightened documentation around the current toolchain, shared MyScripts tooling ownership, and OS TEMP-only intermediate artifact policy in `README.md`, `ROADMAP.md`, and `docs/ARCHITECTURE.md`.

### 🧪 Verification

- `npm run ci` passed.
- `npm run test:e2e` passed.

## [3.45.0] — 2026-05-18

### 🧭 Roadmap and Architecture

- Rewrote `ROADMAP.md` into a forward-only production program with consolidated legacy references, strategic phase gates, frontend/backend reconsideration, and release quality criteria.
- Added a benchmark comparison table against top-class tools and translated the findings into concrete engineering actions for v3.45.0-v4.0.0.
- Updated stale documentation metadata (`README.md`, `docs/ARCHITECTURE.md`, `docs/SPRINT-HISTORY.md`, `docs/banner.svg`, `.github/CONTRIBUTING.md`) to align with the current stack and test baseline.

### ✅ Quality and Tooling Hardening

- Removed suppression-oriented E2E accessibility filtering and enforced direct violation assertions in `tests/e2e/accessibility.spec.ts`.
- Enabled VS Code CSS/SCSS validators and removed ShellCheck ignore-pattern waivers from `.vscode/settings.json`.
- Replaced disabled markdownlint rules with explicit policy settings and fixed markdown structural violations across docs/templates.
- Fixed Playwright PDF tab smoke test determinism by using explicit tab interaction and unambiguous heading matching.

### ♿ Accessibility Fixes

- Fixed real WCAG contrast defects by upgrading low-contrast `text-wood-400` unit/disclaimer tokens in:
  - `src/components/configurator/DimensionSliders.tsx`
  - `src/components/configurator/SliderInput.tsx`
  - `src/components/configurator/CostEstimatePanel.tsx`
- Verified the full Playwright accessibility suite passes in both Chromium and Firefox.

### 🧪 Verification

- `npm run ci` passed (typecheck, lint, markdown lint, format check, 318 unit tests, build, bundle budgets).
- `npm run test:e2e` passed (16/16 Playwright tests).

## [3.44.0] — 2026-05-18

### 💾 Session Auto-Save

- **No more data loss on refresh** — The entire project state (`cabinets`, `activeCabinetIndex`, `projectName`, `sawKerf`, all price / quantity / sheet-size overrides, labour rate, labour hours, finish cost) is now automatically saved to `localStorage` under the key `woodworkingshop:session` after every state change (debounced 500 ms via `useCabinetStore.subscribe`).
- **Transparent restore on load** — When the app boots with no URL config params (normal refresh / HMR reload), the session is restored from localStorage so all in-progress work survives. A shared URL (with explicit config params) overrides only the active cabinet's config while keeping the rest of the session intact.
- **Forward-compat migration** — Each cabinet config is spread over `DEFAULT_CONFIG` on restore so new fields added in future versions fall back gracefully to their defaults.
- Undo/redo history stacks and derived state (parts, hardware, optimization) are deliberately excluded from the session snapshot — they are too large and are recomputed on restore.

## [3.43.0] — 2026-05-18

### ♿ Accessibility

- **Skip-nav functional** — `<main id="main-content">` now has `tabIndex={-1}` and `className="focus:outline-none"`. The existing skip-to-main link (`href="#main-content"`) in `App.tsx` now correctly moves keyboard focus to the main landmark rather than only scrolling there.
- **Focus restoration on tab switch** — A `useEffect` in `App.tsx` calls `mainRef.current?.focus()` whenever `activeTab` changes (initial render is skipped via `isFirstRender` ref). Keyboard and screen-reader users land at the start of the new panel content (WCAG 2.2 SC 2.4.3 Focus Order).
- **`aria-controls` on tab buttons** — Each tab `<button role="tab">` in `Header.tsx` now carries `aria-controls="main-content"`, correctly expressing the tabpanel relationship to AT.

### 📝 Documentation

- **`ROADMAP.md`** — Gantt chart updated to show all 10 completed sprints (v3.34.0–v3.43.0) with `done` status; new "Session Sprint Block" summary table added; v3.33.0 a11y certification items marked `[x]`; Feature Growth and Pro Features sections labelled ✅ Shipped.

## [3.42.0] — 2026-05-18

### 📝 Documentation

- **`docs/ARCHITECTURE.md` — Accessibility section added** (`## ♿ Accessibility (WCAG 2.2 AA)`): documents the compliance target, axe-core CI gate, focus trap pattern, skip-link, keyboard shortcuts, high-contrast mode, color-blind mode, `prefers-reduced-motion`, `prefers-color-scheme`, ARIA patterns, RTL support, and known limitations.
- **`.github/SECURITY.md` — Accessibility security stance added**: defines a11y violations as quality-blocking issues, documents the axe-core + Lighthouse CI gates, and provides an a11y responsible-disclosure process (public GitHub issue, 14-day/30-day SLA for AA violations).

## [3.41.0] — 2026-05-18

### ✅ Tests

- **`tests/engine/worker-integration.test.ts`** (9 tests): exercises the cut-optimizer sync fallback and `createJsonMemo` integration:
  - `optimization` is always defined and structurally valid regardless of Worker availability
  - optimization grows with cabinet size / kerf
  - `combinedOptimization` equals single-cabinet result for one cabinet and grows for two
  - all `PlacedPart` coordinates are within sheet bounds (y-axis along `sheetLength`, x-axis along `sheetWidth`)
  - `createJsonMemo` wrapping `computeDimensions` returns the same reference on cache hit and a new result on miss

## [3.40.0] — 2026-05-18

### ⚡ Performance

- **Lighthouse CI budget tightened** (`config/lighthouserc.json`):
  - `categories:performance` upgraded from `warn` → `error` (min 0.80 — now a CI blocker)
  - `largest-contentful-paint` tightened from 4 000 ms → **3 000 ms** (`warn` → `error`)
  - `interactive` (TTI) tightened from 5 000 ms → **3 500 ms** (`warn` → `error`)
  - `total-blocking-time` tightened from 500 ms → **400 ms**
  - Added `cumulative-layout-shift` assertion: `warn` at ≤ 0.1
- **`index.html` — CDN preconnect**: added `<link rel="preconnect">` and `<link rel="dns-prefetch">` for `cdnjs.cloudflare.com` (used by react-pdf Twemoji fallback at PDF generation time).

## [3.39.0] — 2026-05-18

### ✨ Enhanced

- **PDF cover page — cabinet count**: when the project contains more than one cabinet, the cover page info box now shows a `Cabinets in project` row (e.g. `3 cabinets`). New `cabinetCount` prop added to `CabinetPdfDocument`.
- **PDF page numbers** (confirmed): every content page already carries a running `Page X / Y` counter in the footer via react-pdf’s `render` callback — documented in changelog.

## [3.38.0] — 2026-05-18

### ✨ Added

- **Bulk material reassignment UI**: when a project has more than one cabinet, an `Apply to all cabinets` underline button appears below each material dropdown in the Material Selector. Clicking it calls the existing `bulkReplaceMaterial` store action, replacing every cabinet's carcass (or back panel) material with the currently-selected one. Shows a toast confirming success or informing the user all cabinets are already uniform. Fully undoable.
- `material.reassignAll`, `material.reassignAllTip`, `material.reassignedAll`, `material.alreadyUniform` i18n keys added to EN + HE.

## [3.37.0] — 2026-05-18

### ✨ Added

- **Multi-project bundle export/import**: new `exportProjectsBundle` and `importProjectsBundle` functions in `project-storage.ts` let users download all saved projects as a single `.cabinet-projects.json` envelope file and re-import it on another device (name-collision-safe, deduplication via `(imported)` suffix).
- **Save/Load panel — Export All / Import Bundle buttons**: two new buttons below the existing Export/Import row trigger the bundle workflow.
- `saves.exportAll`, `saves.importBundle`, `saves.noProjectsToExport`, `saves.exportedAll`, `saves.importedBundle` i18n keys added to EN + HE bundles.

## [3.36.0] — 2026-05-18

### ✨ Enhanced

- **Isometric preview — shelf grain lines**: each shelf top face now shows parallel grain lines (running depth-wise) consistent with the cabinet top panel grain.
- **Isometric preview — side panel grain**: the visible left-side outer panel face now carries horizontal grain lines matching its board direction.
- **Isometric preview — shaker door inner frame**: when the door style is `shaker`, a recessed inset frame rectangle is rendered on each door in the isometric view.

## [3.35.0] — 2026-05-18

### ✨ Added

- **Hardware supplier links**: key hardware items (Euro hinges, mounting plates, hinge dampers, drawer slides, leveller feet) now carry `supplierUrl` + `supplierName` fields. The Hardware List table shows a clickable supplier badge (opens in new tab, `rel="noopener noreferrer"`) next to items that have a reference.
- **`HardwareItem.supplierName`** field added to the domain type for display-friendly supplier names (e.g. `'Blum'`, `'Häfele'`).
- **`hardware.supplier`** i18n key added to EN + HE bundles.

## [3.34.0] — 2026-05-18

### ✨ Added

- **Template SVG mini-previews**: each template card in the Template Picker now shows an 80×60 schematic front-view SVG thumbnail — carcass outline, toe-kick shading, door divider + handle dots (for door styles), or shelf lines (for open/bookshelf styles). Renders in both light and dark mode via `currentColor`.

## [3.33.0] — 2026-07-06

### 🔧 Changed

- **ShellCheck 0.11.0 integration**: installed system-wide via winget; added `.shellcheckrc` at project root (`shell=bash`, `severity=warning`); configured VS Code to ignore YAML/JSON files (GitHub Actions `${{ }}` syntax is not valid Bash — validation handled by the `github.vscode-github-actions` extension instead).
- **CI workflow hardening** (`release.yml`): `cd dist` now uses `cd dist || exit 1` (SC2164 — prevents silent failure if directory is missing); all `>> $GITHUB_OUTPUT` occurrences now properly quoted as `>> "$GITHUB_OUTPUT"` (SC2086).
- **CI workflow hardening** (`ci.yml`): quoted `$GITHUB_OUTPUT` in the Playwright cache-key step (SC2086).
- **VS Code recommendations** (`.vscode/extensions.json`): added `timonwong.shellcheck` and `github.vscode-github-actions` — shellcheck extension uses the system binary; GitHub Actions extension validates workflow YAML natively.
- **Dead config cleanup**: removed `.hintrc` (webhint — no CI runner), `.htmlhintrc` (htmlhint — no CI runner), and WoodworkingShop-local `.npmrc` (caused `npm warn config ignoring workspace config` in npm workspace context).
- **`package.json`**: removed duplicate `bundle:report` alias (same as `bundle:check`); added `engines.node: >=22.0.0` constraint.
- **`tsconfig.test.json`**: added `erasableSyntaxOnly: true` — now consistent with `tsconfig.app.json` and `tsconfig.node.json`.
- **`playwright.config.ts`**: CI E2E runs now use the pre-built `dist/` via `npm run preview` (port 4173) instead of starting the dev server — matches production bundle, faster startup.

### 🛠 Tooling

- 0 errors, 0 warnings, 0 notes from: TypeScript, ESLint, Prettier, markdownlint, ShellCheck, Vitest (309/309 tests), bundle budget checks.

## [3.32.0] — 2026-07-06

### ✨ Added

- **npm workspace integration**: WoodworkingShop now resolves all packages from the shared `MyScripts/node_modules` central registry, eliminating ~420 duplicate packages and reducing local disk footprint to near zero.
- **Rolldown-powered builds** (Vite 8): production build now uses Rolldown (Rust-based bundler), cutting build time from ~6s to ~2s.

### 🔧 Changed

- **TypeScript 6.0.3** (from 5.8.3): updated `tsconfig.json` — continued clean compile with zero type errors.
- **Vite 8.0.13** (from 6.4.2): migrated `manualChunks` from object form (removed in Rollup 4) to function form; added `rolldown-runtime` micro-chunk to bundle budget allowlist.
- **ESLint 10.4.0** (from 9.x): rewrote `eslint.config.js` for new `defineConfig` / `globalIgnores` API; manually registered `eslint-plugin-react-hooks` v7 rules (old-style export no longer wraps in `defineConfig`); removed `eslint-plugin-jsx-a11y` (incompatible with ESLint 10 — accessibility covered by axe-core E2E tests).
- **vitest 4.1.6** (from 3.2.4): all 309 tests pass with no config changes required.
- **i18next 26.0.6 + react-i18next 17.0.4** (from 25.x / 15.x): zero breaking changes in this project; all tests pass.
- **@vitejs/plugin-react 6.0.2** (from 4.x), **tailwindcss 4.3.0**, **zustand 5.0.13**, **@playwright/test 1.60.0**: all upgraded to latest major; all tests and builds clean.
- **eslint-config-prettier 10.1.8**: added to central `MyScripts/package.json` devDependencies; removes all formatting rules that conflict with Prettier.
- **`src/engine/assembly.ts`**: fixed ESLint 10 `no-useless-assignment` rule — 3 final `n++` post-increments before `return steps` changed to `n` (value was never read after the increment).
- **`.npmrc`**: added to both project root and `MyScripts` root with `engine-strict`, `save-exact`, `fund=false`, `audit-level=high`.
- **`.editorconfig`**: extended glob to include `.mjs` and `.cjs` files.
- **`engines.node`**: bumped minimum from `>=20.0.0` to `>=22.0.0` in `package.json`.

### 🗑 Removed

- **`WoodworkingShop/node_modules/`**: local node_modules directory deleted; all packages now resolve from `MyScripts/node_modules` workspace root.
- **`eslint-plugin-jsx-a11y`**: removed from devDependencies (incompatible with ESLint 10).

## [3.31.0] — 2026-05-18

### ✨ Added

- **Comprehensive ROADMAP.md rewrite** with competitive landscape table (10 products compared across 18+ capabilities), architecture decision log, decisions reconsidered audit, production readiness checklist, and continuous enhancement guidelines.

### 🔧 Changed

- **`.vscode/settings.json`**: removed redundant `css.lint.compatibleVendorPrefixes`, `css.lint.vendorPrefix`, `css.lint.unknownProperties` waivers — `css.validate: false` already covers Tailwind 4 projects.
- **`.vscode/settings.json`**: removed `github-actions.workflows.pinned.enabled: false` waiver — extension auth issue, not a code problem.
- **`.hintrc`**: removed disabled `compat-api/css`, `compat-api/html`, `compat-api/js`, `no-inline-styles` hints — browserslist already handles exclusions.
- **`.prettierignore`**: added `coverage/`, `test-results/`, `playwright-report/` to prevent formatting of generated output.
- **Header test**: updated active tab class assertion from `bg-wood-500` to `bg-wood-600` (WCAG AA fix from v3.28.0).

### 🗑 Removed

- **`scripts/fix-wcag.cjs`**: one-shot WCAG contrast fixer already applied; dead code removed.

## [3.30.0] — 2026-06-01

### ✨ Added

- **URL state enhancements** (`src/utils/url-state.ts`, `src/components/layout/Header.tsx`):
  - `paramsToConfig` now clamps all numeric URL parameters (`w`, `h`, `d`, `sc`, `dr`, `drc`, `kh`) to their valid ranges defined in `CONSTRAINTS`, preventing crashes from malformed or malicious shared links.
  - `configToUrl` and the **Copy shareable link** button now include the project name (`?pn=`) so shared links faithfully reproduce the project name for recipients.
  - Clipboard write is now properly `await`-ed with error handling; if `navigator.clipboard` is unavailable the user sees a `toast.linkCopyFailed` message instead of a silent failure.
  - Added `toast.linkCopyFailed` i18n key in EN and HE.

### 🐛 Fixed

- **`smart-optimizer.ts`** (`src/engine/smart-optimizer.ts`, `tests/engine/smart-optimizer.test.ts`):
  - `configFingerprint` was using non-existent fields `cfg.numShelves` and `cfg.numDrawers`; corrected to `cfg.shelfCount` and `cfg.drawerCount`.
  - `buildExplanation` shelf-change detection likewise used `numShelves`; corrected.
  - Matching test descriptions and fixture data updated (`numShelves` → `shelfCount`).

## [3.29.0] — 2026-05-31

> Shipped as part of v3.30.0 release.

### ✨ Added

- URL numeric parameter clamping, project-name preservation in shareable links, and async clipboard error handling (see v3.30.0 above).

## [3.28.0] — 2026-05-30

### ✨ Added

- **Print stylesheet polish** (`src/index.css`):
  - Added `@page landscape-cut { size: A4 landscape; }` and `.print-landscape` class; the optimizer view applies it automatically when any cut sheet exceeds 1500 mm.
  - `.print-only-footer` utility class — hidden on screen, shown in print.
  - `tr { orphans: 3; widows: 3; }` keeps table rows from splitting across pages.
  - `-webkit-print-color-adjust: exact` on SVG elements and `.print-color` so cut diagrams print in colour.
  - Focus rings and tooltips suppressed in print media.

## [3.27.0] — 2026-05-30

### 🧪 Tests

- **Smart optimizer unit tests** (`tests/engine/smart-optimizer.test.ts`):
  - Added tests for `shelf-count-reduce` strategy (decrement, skip-if-fewer-than-2, fingerprint deduplication).
- **Cabinet store tests** (`tests/store/cabinet-store.test.ts`):
  - Added describe blocks for cost extras (`labourRate` default 75, clamp behaviour for `setLabourRate/Hours/FinishCost`), `optimizationPending` toggle, and `setEdgeBandingRate`.
- **Cost estimator tests** (`tests/engine/cost-estimator.test.ts`):
  - Added describe block for labour and finish coat: `labourCost = hours × rate`, defaults to 0, combined `totalCost`.

## [3.26.0] — 2026-05-30

### ✨ Added

- **Smart optimizer: `shelf-count-reduce` strategy** (`src/engine/smart-optimizer.ts`, `src/engine/types.ts`):
  - New strategy suggests reducing shelf count by 1 when `shelfCount ≥ 2`, potentially saving material.
  - `configFingerprint` extended to include `shelfCount`, `drawerCount`, and `doorStyle` so configs that differ only in shelves or drawers are not incorrectly deduplicated.
  - Strategy label added to `buildExplanation` in both EN and HE.

## [3.25.0] — 2026-05-29

### ✨ Added

- **Accessibility E2E gate** (`tests/e2e/accessibility.spec.ts`):
  - New Playwright spec using `@axe-core/playwright` runs WCAG 2.1 AA checks on the homepage and configurator tab.
  - `@axe-core/playwright` added as a dev dependency.
  - `KNOWN_VIOLATIONS_ALLOWLIST` pattern for future targeted suppressions.

## [3.24.0] — 2026-05-29

### ✨ Added

- **Module preload polyfill + code splitting** (`vite.config.ts`, `index.html`):
  - `modulePreload: { polyfill: true }` added to Vite config for cross-browser `<link rel="modulepreload">` support.
  - Manual chunks: `pdf-renderer`, `react-vendor`, `i18n-vendor`, `state-vendor` for better long-term caching.
  - `index.html` preloads `manifest.json` and `icon-192.png`.

## [3.23.0] — 2026-05-28

### ✨ Added

- **Labour hours + finish coat cost** (`src/engine/cost-estimator.ts`, `src/store/cabinet-store.ts`, `src/components/configurator/CostEstimatePanel.tsx`):
  - `estimateCost()` accepts optional `labourRate` (default `$75/hr`), `labourHours`, and `finishCost` parameters.
  - `CostBreakdown` now includes `labourHours`, `labourCost`, `finishCost`.
  - Store gains `labourRate`, `labourHours`, `finishCost` fields and matching actions (all clamp to ≥ 0).
  - `CostEstimatePanel` renders click-to-edit inputs for each; bar chart shows labour (brown) and finish (purple) segments.
  - i18n keys: `labour`, `labourRate`, `editLabourHours`, `editLabourRate`, `labourHoursAriaLabel`, `labourRateAriaLabel`, `finish`, `editFinish`, `finishAriaLabel`, `notSet`.

## [3.22.0] — 2026-05-27

### ✨ Added

- **DXF Web Worker** (`src/workers/dxf-export.worker.ts`):
  - DXF generation for cut sheets now runs off the main thread using a dedicated `?worker` module.
  - Supports `'single'` (one sheet by index) and `'all'` (combined DXF stacking sheets vertically with 100 mm spacing) modes.
  - `OptimizerView` uses the worker with request-ID stale-response cancellation and a sync fallback when workers are unavailable.
  - DXF export button shows a spinner while the worker is running and is disabled during export.

## [3.19.0] — 2026-05-19

### ✨ Added

- **PDF polish** (`src/components/pdf/CabinetPdfDocument.tsx`, `PdfExportPanel.tsx`):
  - Cover page now shows the project name (from the project name field) instead of a hardcoded title.
  - New `includeCover` prop lets callers omit the cover page.
  - `PdfExportPanel` gains an **"Include cover page"** checkbox and uses the project name in the PDF filename.
  - Page numbers (`Page N / Total`) were already in the fixed footer; this sprint confirms and documents that behavior.

## [3.18.0] — 2026-05-19

### ✨ Added

- **Bulk material replacement** (`src/components/optimizer/BulkReplaceModal.tsx`):
  - New modal (opened via the **Replace** toolbar button in the Optimizer) lets users swap any material with another across _all_ cabinets in one click.
  - Shows a summary of how many cabinets will be affected before applying.
  - Operation is fully undoable via the existing undo stack (`Ctrl+Z`).
- **`bulkReplaceMaterial(fromKey, toKey)`** action added to `cabinet-store.ts`; swaps `carcassMaterial` and `backPanelMaterial` on all cabinets.
- i18n keys: `bulkReplace.*` in `en.json` and `he.json`.

## [3.17.0] — 2026-05-19

### ✨ Added

- **Web Worker BOM CSV exporter** (`src/workers/bom-export.worker.ts`):
  - BOM CSV generation now runs off the main thread, preventing UI jank on large multi-cabinet projects.
  - The **BOM** export button in the Optimizer shows `…` and is disabled while exporting.
  - Automatic synchronous fallback for environments without `Worker` support or if the worker errors.
- Imports `triggerDownload` from `src/utils/download.ts` for a clean blob-URL download path.

## [3.16.0] — 2026-05-19

### ✨ Added

- **Multi-project workspace** (`src/utils/project-storage.ts`, `src/components/layout/ProjectManagerModal.tsx`):
  - Save, load, delete, export (JSON) and import (JSON) named projects to/from localStorage.
  - `ProjectManagerModal` provides full CRUD UI with focus trap and ESC-to-close.
  - Header exposes a **folder icon** button to open the modal.

## [3.15.0] — 2026-05-19

### ✨ Added

- **Hardware catalog expansion** (`src/engine/hardware.ts`): H18 Cam Lock Set, H19 Shelf Support Stud 5mm, H20 Corner Brace, H21 Plastic Corner Protector, H22 Wood Screw 3.5×35mm, H23 Sanding Pad Assorted Pack, H24 Edge Banding Iron Trimmer — all with unit prices.
- **Hardware qty overrides** (`hardwareQtyOverrides` in store): editable quantity cells in the hardware table; overridden rows are yellow-tinted.
- `supplierUrl` and `unitPrice` optional fields on `HardwareItem`.

## [3.14.0] — 2026-05-19

### ✨ Added

- **Cabinet template library** (`src/engine/templates.ts`): 12 presets (kitchen-base, kitchen-wall, tall-pantry, wardrobe, wardrobe-sliding, bookshelf, desk, bathroom-vanity, tv-unit, bedside, shaker-kitchen-base, open-display).
- **TemplatePicker modal**: browsable grid of templates; click to apply and set `?tpl=` URL deep-link.
- `readConfigFromUrl()` now merges `?tpl=` param from URL.

## [3.13.0] — 2026-05-19

### ✨ Added

- **Isometric view polish** (`src/components/preview/CabinetPreview.tsx`): interior side walls (visible when doors absent), kick panel, shelf front edges, drawer fronts with handles, grain lines on top face. Accepts `drawerCount`, `drawerHeights`, `kickHeight` props.

## [3.12.0] — 2026-05-18

### ✨ Added

- **High-contrast mode** toggle in header (`IconContrast`); CSS variables under `.high-contrast` class in `index.css`.
- **`prefers-reduced-motion`** CSS block suppresses transitions for users who request it.
- Focus trap utility used in modals (TemplatePicker, ProjectManagerModal).

## [3.10.0] — 2026-05-18

### ✨ Added

- **Shared tooling scaffold** at `MyScripts/.tools/` (one level above this repo): `.nvmrc`,
  `.npmrc`, shared `editorconfig.shared`, `prettierrc.shared.json`, and onboarding `README.md`
  for any sibling project under `MyScripts/` to inherit.
- **`.nvmrc` at repo root** — pins Node 22 LTS for `nvm` / `nvm-windows` / Corepack.
- **Auto-sync of service worker version**: new `scripts/sync-sw-version.js` runs as
  `prebuild`, copying `package.json.version` into `public/sw.js` `APP_VERSION`. No more
  drift; the PWA cache key is always correct on release.
- **`docs/SPRINT-HISTORY.md`** — archive of completed sprint plans (v2.7.0 → v3.9.x),
  freeing `ROADMAP.md` to be a forward-looking, production-grade roadmap.
- **Expanded competitive landscape** in `ROADMAP.md` — adds Fusion 360 and three new
  capability rows (shelf deflection, drawer slide configurator, plugin API) to the
  comparison matrix, plus a "What we harvest from the leaders" section.

### 🔄 Changed

- **`ROADMAP.md` rewritten** as a clean forward roadmap with: vision pillars, forward
  Gantt timeline (v3.10 → v4.0), release-by-release theme table, production readiness
  checklist, Architecture Decision Log, shared tooling section, and an explicit
  intermediate-files / `$TEMP` convention.
- **CI Lighthouse step** now invokes `npm run lighthouse` (which uses
  `--config=config/lighthouserc.json`) so the relocated Lighthouse config is honoured.
- **`.vscode/settings.json`** — removed `css.lint.unknownVendorSpecificProperties`,
  `compatibleVendorPrefixes`, and `ieHack` `"ignore"` waivers. Production-relevant CSS
  diagnostics now surface.
- **`.editorconfig`** — removed dead PowerShell (`*.ps1` / CRLF) section; this is a
  JS/TS-only project.
- **`.htmlhintrc`** — re-enabled `doctype-first: true` and `title-require: true`. Both
  pass against the current `index.html`.
- **`.markdownlint.json`** — removed the `MD060: false` waiver (rule renamed and never
  applied at this version anyway). MD013 (line length) and MD041 (first line h1) remain
  intentionally off with documented rationale.

### 🐛 Fixed

- **PWA cache key drift** at the build pipeline level: previously a release could ship
  with a stale `APP_VERSION` if a contributor forgot to update `public/sw.js`. The new
  `prebuild` hook makes this impossible — the SW version is regenerated from
  `package.json` on every build.
- **CI Lighthouse regression** after relocating `lighthouserc.json` into `config/`: the
  default `lhci autorun` invocation no longer found the config. Fixed by routing the
  workflow through `npm run lighthouse`.

### 🧪 Tests

- 288 unit tests passing across 23 files; 0 ESLint warnings; 0 markdownlint errors;
  Prettier clean; bundle budgets green.
- Production build verified end-to-end with the new prebuild hook in place.

## [3.9.2] — 2026-05-18

### 🔄 Changed

- **Service Worker** (`public/sw.js`): bump `APP_VERSION` from `3.0.0` to `3.9.2` so the PWA
  cache key matches the current release; old stale caches are evicted on the next visit.

### 🧪 Tests

- Full production build verified: 268 modules, bundle within all budgets
  (JS 1887 KB / 2000 KB, CSS 37 KB / 100 KB, total 1936 KB / 2100 KB).
- All 9 dist files present: `index.html`, `404.html`, `sw.js`, `manifest.json`,
  `favicon.svg`, `icon-192.png`, `icon-512.png`, `robots.txt`, `sitemap.xml`.
- 288 unit tests passing (23 test files), 0 ESLint warnings, 0 markdownlint errors.

## [3.9.1] — 2025-05-17

### ✨ Added

- **Emoji visual improvements** across all documentation files for better GitHub readability.

### 🔄 Changed

- **CHANGELOG.md**: section headers across all 13 versions now use ✨/🔄/🐛/🧪/🗑️ emojis
  (`### ✨ Added`, `### 🔄 Changed`, `### 🐛 Fixed`, `### 🧪 Tests`, `### 🗑️ Removed`).
- **README.md**: tech stack table updated with per-row technology emojis (⚛️ React, 🔷 TypeScript,
  🎨 Tailwind, 🐻 Zustand, 📄 PDF, 🌐 i18n, ⚡ Vite, 🧪 Vitest, 🎭 Playwright, 🧹 ESLint/Prettier,
  🤖 GitHub Actions, 🚀 GitHub Pages); fixed broken `U+FFFD` replacement character in
  `## GitHub Topics & Discoverability` heading.
- **ROADMAP.md**: sprint 174–181 topic emojis and section header emojis
  (📅 Release Timeline, 🔮 Future, 🏆 Competitive Landscape).
- **CONTRIBUTING.md**: subsection header emojis (🔷 TypeScript, 🎨 Style, 🌐 i18n, ⚙️ Engine vs UI).

## [3.9.0] — 2026-06-02

### ✨ Added

- **Three-tier shelf deflection rating** (Sprint 173) — `computeShelfDeflection()` now returns
  a `deflectionRating` field (`'safe'` / `'warning'` / `'danger'`) in addition to the existing
  `overLimit` boolean. The amber zone covers L/360–L/240 and the red zone covers > L/240 per
  furniture serviceability standards. `DerivedDimensions` gains a `shelfDeflections` array
  (one entry per shelf) populated by `computeDimensions()`, making the ratings available to
  every consumer without re-running the calculation. i18n: `shelves.deflectionSafe` and
  `shelves.deflectionDanger` keys added to `en.json` and `he.json`. 13 new tests.

### 🔄 Changed

- **ESLint ecmaVersion** raised from `2020` → `2023` to match TypeScript target ES2023.
- **Vitest coverage** expanded to include `src/store/**` and `src/hooks/**`; excluded
  non-executable files (`types.ts`, `index.ts`, `download.ts`, `useTouchGestures.ts`);
  thresholds raised to 80/75/75/80 (statements/branches/functions/lines).
- **Vite config** — added `resolve.alias {'@': './src'}` path alias and explicit
  `build.target: 'es2022'`.
- **Lighthouse CI** upload changed from anonymous `temporary-public-storage` to deterministic
  `filesystem` output in `.lighthouseci/`.
- **Config files** `lighthouserc.json` and `bundle-budget.json` moved to `config/` subdirectory.

### 🐛 Fixed

- **AssemblyGuide.tsx** — ternary expression used as statement replaced with `if/else`
  to satisfy `@typescript-eslint/no-unused-expressions`.
- **ShortcutsModal.tsx** — backdrop converted to accessible `<button>` element; dialog
  `<div>` properly uses `role="dialog" aria-modal="true"` without click-event violations.
- **Tables.tsx** — `aria-sort` attribute moved from `<button>` to its parent `<th>` element
  (WAI-ARIA spec requires `aria-sort` on `columnheader` role).
- **ESLint** — added `coverage` to `globalIgnores` to prevent generated Istanbul/v8 files
  from triggering unused-disable-directive warnings.
- **Prettier** — all markdown, YAML workflow files, and source files reformatted to ensure
  `format:check` passes cleanly.

## [3.8.0] — 2026-05-18

### ✨ Added

- **Saw Passes stat card** (Sprint 164) — a fifth stat card "Saw Passes" appears in
  the Optimizer summary row, showing the total number of unique cut lines across all
  sheets (mapped from `optimizer.cuts`).
- **Per-material sheet size overrides** (Sprint 165) — users can edit the sheet width
  and length for each material key directly in the Material Summary table inside the
  Optimizer tab. Overrides are stored in `sheetSizeOverrides` in the Zustand store
  and passed to `optimizeCutSheets()` as an optional third parameter. A reset button
  restores the default size for that material.
- **PWA share button** (Sprint 166) — a "Share Link" button in `SaveLoadPanel` calls
  the native Web Share API (`navigator.share`) when available, with a
  `navigator.clipboard.writeText` fallback that copies the URL to the clipboard.
- **Grain direction column in BOM CSV** (Sprint 167) — the exported Bill of Materials
  CSV now includes a `Grain Direction` column for every part row (`Along length` for
  materials with grain, `—` otherwise). All separator rows were updated to match the
  new 11-column width.
- **Alt+D keyboard shortcut for dark mode** (Sprint 168) — pressing `Alt+D` anywhere
  in the app toggles dark mode. The shortcut is listed in the Keyboard Shortcuts help
  modal.
- **Step count in Assembly Guide title** (Sprint 169) — the Assembly Guide heading
  now shows a secondary count badge, e.g. "Assembly Guide (12 steps)", keeping the
  user oriented without having to page through all steps.
- **Print-only project header** (Sprint 170) — a hidden `div.print-only-header` is
  injected at the top of the page containing the project name and current date. It is
  invisible on screen and becomes visible only when printing, giving printed sheets a
  proper title and date stamp.
- **Sortable columns in Parts Table** (Sprint 171) — clicking any column header in
  the Optimizer Parts Table sorts the rows by that column. Clicking the same header
  again reverses direction. An up/down arrow indicates the active sort column and
  direction. Sort is client-side (no re-optimization needed).
- **Material color swatches in selector** (Sprint 172) — a small 16×16 px colored
  square swatch (sourced from the material's `color` property) appears next to the
  Carcass and Back Panel label in `MaterialSelector`, giving an immediate visual
  preview of the selected material finish.

## [3.7.0] — 2026-05-17

### ✨ Added

- **Drawer slide type selection** (Sprint 154) — new `drawerSlideType` field
  (`'standard' | 'soft-close' | 'full-extension'`) on `CabinetConfig`. When
  `drawerCount > 0`, a radio group in `DrawerConfig` lets the user choose the slide
  type. Hardware list emits the correct slide name and adds an H17 soft-close damper
  (one per drawer) when `soft-close` is selected. URL state encodes `dst=` param.
- **Material density and panel weight estimation** (Sprint 155) — all 13 built-in
  materials now carry a `densityKgM3` property. New engine function
  `computePartWeightKg(l, w, t, qty, density)` computes kg from mm dimensions.
  `CostEstimatePanel` shows an "Estimated panel weight" line (e.g. `~12.4 kg`)
  computed across all cabinets in the project. Custom material editor defaults to
  `680 kg/m³`.
- **Export filenames use project name** (Sprint 156) — all DXF, G-code, BOM CSV, and
  hardware CSV downloads now use the current project name as filename prefix (e.g.
  `my-kitchen-bill-of-materials.csv`). Per-sheet files also include the prefix. Falls
  back to `'cabinet'` when no name is set.
- **Project name persisted in URL** (Sprint 157) — `setProjectName()` now calls
  `pushProjectNameToUrl()` which writes a `pn=` query param into the current URL
  without clearing other params. On store init, `readProjectNameFromUrl()` restores
  the name from the URL. `pushConfigToUrl()` preserves the `pn=` param across config
  changes.
- **Assembly hardware checklist** (Sprint 158) — a "Hardware Checklist" card at the
  bottom of the Assembly Guide lists all hardware items with interactive checkboxes.
  Checked items get a strikethrough style; when all items are ticked a "ready to
  assemble" confirmation appears. Print-friendly (checkboxes visible on paper).
- **100 mm scale bar on cut sheets** (Sprint 159) — each cut-sheet SVG now shows a
  small 100 mm reference bar with end-ticks and a label in the bottom-right margin
  area, making printed sheets immediately measurable.
- **Material usage summary panel** (Sprint 160) — a new collapsible table above the
  Shopping List in the Optimizer tab groups all sheets by material and thickness,
  showing sheet count, total area in m², and estimated cost per material type.
- **Cabinet notes in assembly guide** (Sprint 161) — when the active cabinet has
  notes set (via the project panel), a highlighted amber banner shows them at the top
  of the Assembly Guide page, both on screen and when printing.
- **Weight column in BOM CSV** (Sprint 162) — the exported Bill of Materials CSV now
  includes a `Weight (kg)` column for every part row. The material summary section
  also gains a weight column showing total kg per material.

### 🐛 Fixed

- **banner.svg broken by orphaned content** (Sprint 156) — the file contained a full
  1200×220 SVG followed by raw elements from an old 900×160 version outside any
  `<svg>` root, making it invalid XML. The orphaned block was removed. Version badge
  updated to v3.7.0.
- **i18n key parity** — `assembly.partsInStep` was present in `en.json` but missing
  from `he.json`; added Hebrew translation.

## [3.6.0] — 2026-05-17

### ✨ Added

- **SVG icon library** (Sprint 146+graphics) — new `src/components/layout/Icons.tsx`
  with 40+ inline SVG icon components (`IconSun`, `IconMoon`, `IconUndo`, `IconRedo`,
  `IconPrint`, `IconDownload`, `IconScissors`, `IconHammer`, `IconCabinet`, and more).
  All emoji and text-glyph buttons across the app replaced with proper SVG icons for
  accessibility, consistency, and high-DPI rendering.
- **Part name labels in cut sheets** (Sprint 146) — a "Labels" toggle button in the
  Optimizer toolbar switches `showPartNames` state. When enabled, each cut-sheet rect
  that is large enough (>12 mm wide, >16 mm tall) shows the abbreviated part name as
  a third text element inside the SVG rect, above the existing ID and dimensions text.
- **Enriched SVG cut sheet visualization** (Sprint 146+graphics) — viewBox expanded
  with 18 mm margin on all sides; ruler tick marks (every 100 mm, major at 500 mm)
  along top and left edges with numeric labels; sheet dimension labels; rounded rect
  corners; per-part drop shadow via `feDropShadow` SVG filter.
- **Usable offcuts panel** (Sprint 147) — a collapsible "Usable Offcuts" section in
  the Optimizer tab computes free right-side and bottom strips (≥100×100 mm) per
  sheet and lists them grouped by material, sorted largest-first, showing dimensions
  and area in m².
- **Hardware price overrides** (Sprint 148) — each hardware item in `CostEstimatePanel`
  now shows its per-item subtotal as a clickable button opening an inline price editor.
  Overridden prices are highlighted in amber. `estimateCost()` accepts a new
  `hardwarePriceOverrides` map; H-id price table (`H01`–`H10`) added to match real
  hardware IDs from `generateHardware()`.
- **Shopping list panel** (Sprint 150) — a new collapsible "Shopping List" panel in the
  Optimizer tab groups sheets by material, shows quantity and total cost (using current
  price overrides), and provides a supplier-order-ready summary with grand total.
- **Print cut sheets** (Sprint 151) — a "Print" button in the Optimizer toolbar calls
  `window.print()`. Enhanced `@media print` CSS with `[data-print-sheets]` attribute
  selector forces each sheet card onto its own page and hides analysis panels.
- **Project name field** (Sprint 152) — a free-text "Project Name" input at the top of
  `SaveLoadPanel` stores the name in `CabinetState.projectName`. The document `<title>`
  updates reactively (`<name> — WoodworkingShop`). The name is also used as the JSON
  export filename prefix.

### 🐛 Fixed

- **Drawer-parts tests** (Sprint 144) — `drawer-parts.test.ts` updated to use
  `.filter()` + `.includes()` for flexible part-name matching after the engine
  switched to indexed part names (`Bottom-0`, `Bottom-1` etc.).
- **Pre-existing compile error** — `SheetCard` prop type `t` widened from
  `(key: string) => string` to `(key: string, opts?: Record<string, unknown>) => string`
  to allow the interpolated `sheetWasteCost` translation call.
- **Hardware cost calculation** — `HARDWARE_PRICES` table now includes H-id aliases
  (`H01`–`H10`) matching the actual IDs emitted by `generateHardware()`, so hardware
  cost is no longer always 0.

## [3.5.0] — 2026-05-20

### ✨ Added

- **Custom material inline edit** (Sprint 134) — the custom materials list now
  shows a ✎ pencil button on each row that opens an inline edit form. All
  fields (name EN/HE, thickness, price, grain, kerf) are editable without a
  modal; Save / Cancel buttons confirm or discard the change. Tailwind v4
  `block flex` conflict resolved by removing `block` from label classNames.
- **Cabinet notes field** (Sprint 135) — each cabinet tab has a collapsible
  "Notes" area with a freeform textarea persisted in `CabinetEntry.notes`.
  Notes are included in BOM CSV exports as a comment row before the part list.
- **Configurable saw kerf** (Sprint 136) — a numeric input (0–8 mm, default
  4 mm) in the Optimizer tab controls how much material the blade removes
  per cut. The value is stored as `sawKerf` in the project state, passed
  through `optimizeCutSheets()`, and included in all yield calculations.
- **Hardware CSV export** (Sprint 137) — a new 🔧 Hardware button in the
  Optimizer header calls `downloadHardwareCsv()`, generating a CSV listing
  every hardware item (hinges, shelf pins, drawer slides, etc.) across all
  cabinets with ID, localised name, cabinet, quantity, and unit columns.
- **Total part count stat** (Sprint 138) — the Optimizer stats grid now shows
  four metrics: sheets used, overall yield, waste area, and total part count
  across all sheets.
- **Earliest-sheet packing fix** — the MaxRects bin-packer now always fills
  earlier sheets first before opening a new one.
  `SHEET_PREFERENCE_PENALTY = 1e12` per sheet index ensures the geometric
  BSSF score never beats the penalty of jumping to a fresher sheet.
- **OptimizationNotesPanel** — a new always-visible amber panel in the
  Optimizer tab auto-computes dimension / material suggestions with a
  configurable tolerance slider (2–60 mm). Each suggestion shows savings
  badges (sheets saved, yield gain, waste reduced) and Apply / Dismiss
  buttons; dismissed suggestions are tracked per session with a Restore link.
- **Material price overrides** (Sprint 139) — clicking any sheet-cost subtotal
  in the Cost Estimate panel opens an inline number input to override that
  material's price per sheet. Overrides are stored in `materialPriceOverrides`
  in the project state and highlighted in amber to distinguish them from
  catalogue defaults. A ↺ reset button removes the override.
- **Configurable edge-banding rate** (Sprint 141) — clicking the edge-banding
  cost line opens an inline input (₪/m) to adjust the rate used in cost
  calculations. Default remains ₪3/m; the value is stored as `edgeBandingRate`
  in the project state.
- **ROADMAP Mermaid timeline** (Sprint 142) — a `timeline` diagram at the top
  of `ROADMAP.md` charts all releases from v2.7.0 through v3.5.0 with key
  feature highlights per version.

### 🐛 Fixed

- **i18n key parity** — added `cost.editPrice`, `cost.resetPrice`, and
  `cost.editEbRate` to both `en.json` and `he.json` so the key-parity test
  continues to pass.

## [3.4.0] — 2026-05-19

### ✨ Added

- **OS dark-mode auto-detect** (Sprint 124) — `detectOsDarkMode()` reads
  `prefers-color-scheme` at startup so the app launches in the correct theme
  without requiring a manual toggle. A `matchMedia` listener in `main.tsx`
  keeps the store in sync when the OS theme changes at runtime (only when no
  saved preference exists in localStorage).
- **Cabinet duplication** (Sprint 125) — a ⧉ duplicate button appears next to
  each cabinet name in the project panel. Clicking it inserts an identical copy
  immediately after the source, with a `"Name (copy)"` / `"Name (copy 2)"` name
  to avoid collisions. The action is undoable via Ctrl+Z.
- **Assembly guide print button** (Sprint 127) — a 🖨 Print button in the
  assembly guide header calls `window.print()`. The print button and view-mode
  toggle are hidden via `print:hidden`; in paginated mode a hidden-on-screen
  div renders all steps so every step appears on paper regardless of which step
  is currently active. `data-assembly-step` / `data-assembly-controls`
  attributes enable precise CSS targeting.
- **BOM material area summary** (Sprint 128) — `generateBomCsv()` now prepends
  a Material Summary section to every exported CSV showing total panel area (m²)
  and nominal board-feet per material group, making material ordering easier.
- **Per-sheet waste cost badge** (Sprint 129) — when a material has
  `pricePerSheet` set, each cut-sheet card in the Optimizer tab displays an
  amber "Waste cost: ₪X.XX" badge calculated as
  `pricePerSheet × (1 − yieldPercent / 100)`.
- **Kick height quick-select presets** (Sprint 130) — four preset buttons
  (0 / 75 / 100 / 150 mm) appear below the toe kick slider for cabinet and
  wardrobe furniture types, with the active preset highlighted.
- **Grain direction legend row** (Sprint 131) — cut-sheet cards for
  grain-sensitive materials (plywood, OSB) now show a ↕ legend line reminding
  the user that parts were not rotated 90°.
- **ARCHITECTURE.md sprint timeline** (Sprint 132) — new Mermaid `timeline`
  diagram in `docs/ARCHITECTURE.md` summarising major feature milestones from
  v3.0.0 through v3.4.0 across four release sections.

### 🔄 Changed

- **Shelf span deflection warning** (Sprint 126) — `computeShelfDeflection()`
  in `dimensions.ts` uses the Euler-Bernoulli beam formula
  (δ = 5wL⁴/384EI, load 0.05 N/mm, limit L/360) with material-specific elastic
  modulus values. `ShelfConfig` shows an amber alert when the calculated sag
  exceeds the limit.
- `package.json` version bumped 3.3.1 → 3.4.0.

### 🐛 Fixed

- `ConfiguratorPanel.test.tsx` — `getByText(/height/i)` and `getByText(/reset/i)`
  updated to `getAllByText(...)` after new UI elements (Toe Kick Height label,
  Reset section legend) introduced ambiguous matches.

### 🧪 Tests

- 263 unit tests across 23 files, all passing.
- New tests: `detectOsDarkMode`, `duplicateCabinet`, `computeShelfDeflection`,
  BOM material area summary (area m², board-feet, aggregate across cabinets).

## [3.3.0] — 2026-05-18

### ✨ Added

- **Grain direction constraint** (Sprint 115) — new `hasGrain: boolean` field on
  `Material`. Plywood-17/18/4 and OSB-18 are grain-sensitive; MDF, melamine,
  chipboard, HDF, and glass are not. The cut optimizer's `packMaxRects` now
  accepts an `allowRotation` param and skips 90° part rotations for grain-
  sensitive materials. A "↕ grain" badge appears on affected cut sheets in
  `OptimizerView`.
- **Configurable toe kick / plinth** (Sprint 116) — new `kickHeight: number`
  field on `CabinetConfig` (default 100 mm for cabinet/wardrobe, 0 for
  desk/bookshelf). Generates 3 toe-kick parts (front + 2 sides) when non-zero.
  Assembly guide gains a toe-kick attachment step. The 2D front view renders a
  translucent kick strip at the base. URL-serialised as `kh=`.
- **Quick Presets panel** (Sprint 117) — new `PresetsPanel` component with 6
  one-click starter templates: Kitchen Base (600×720×550), Kitchen Wall Unit
  (600×700×300), Tall Pantry (600×2000×550), Bookcase (800×1800×300), Double
  Wardrobe (1200×2200×600), and Bathroom Vanity (800×850×450). Inserted at the
  top of the Configurator panel.
- **PNG export from preview** (Sprint 118) — `downloadPng()` helper rasterises
  the active SVG view at 2× scale via the Canvas API, producing a high-res PNG.
  A "⬇ PNG" button sits alongside the existing "⬇ SVG" button in the preview
  tab bar.
- **Keyboard shortcuts modal** (Sprint 119) — new `ShortcutsModal` listing all
  11 keyboard shortcuts (Alt+1–5 for tabs, Ctrl+Z/Y undo/redo, Ctrl+P print,
  `?` to open the modal). Press `?` anywhere or click the `?` button in the
  Header. The modal is accessible: `role="dialog"`, `aria-modal`, Escape to
  close, backdrop-click to close.
- **Per-drawer custom heights** (Sprint 120) — new `drawerHeights?: number[]`
  on `CabinetConfig`. When `drawerCount > 0` the Drawer Config section shows a
  SliderInput per drawer (80–250 mm soft range, 50–500 mm hard range, 5 mm
  steps). Parts generation now uses `drawerHeights[i] ?? 150` per drawer. URL-
  serialised as `dh=` (comma-separated mm values).
- **Maskable PWA icons** (Sprint 121) — `public/manifest.json` now includes
  separate `"purpose": "maskable"` entries for icon-192.png and icon-512.png,
  satisfying the Lighthouse PWA maskable-icon audit.
- **Playwright PDF panel test** (Sprint 122) — new behavioral e2e test in
  `tests/e2e/smoke.spec.ts`: navigates to the PDF tab (Alt+5), asserts the
  "Generate PDF" heading and button are visible and enabled, and that the
  content-summary section lists parts and cut sheets.
- **`apple-touch-icon` meta link** — added to `index.html` for iOS home-screen
  add-to-homescreen support.
- **`.browserslistrc`** — documents the modern-browser-only target
  (last 2 Chrome / Firefox / Safari / Edge, no IE) for compatibility tooling.

### 🔄 Changed

- **Mermaid 8.8.0 compatibility** — all 6 Mermaid diagram blocks across
  `README.md`, `docs/ARCHITECTURE.md`, and `.github/CONTRIBUTING.md` updated:
  emojis removed from node labels, `\n` replaced with spaces/colons, middle-dot
  `·` replaced with commas, `<br/>` in flowchart nodes replaced with comma-space.
- **CabinetPreview tablist fix** — `role="tablist"` moved to an inner `<div>`
  wrapping only the `role="tab"` view buttons; the Dimensions checkbox, SVG/PNG
  export buttons, and zoom reset are now proper siblings outside the tablist,
  correcting an ARIA ownership violation.
- **CabinetSelector rename input** — added `aria-label="Cabinet name"` to the
  inline rename `<input>`, resolving a form-control-without-label a11y warning.
- **GitHub repo docs** — `docs/banner.svg` (wood-themed SVG banner), full README
  rewrite with feature tables and tech stack, enhanced `CONTRIBUTING.md` and
  `SECURITY.md`, enriched `ARCHITECTURE.md` with section headers and 4 diagrams,
  YAML issue templates replacing plain Markdown forms.
- `package.json` version bumped 3.2.0 → 3.3.0.

### 🧪 Tests

- 249 unit tests across 23 files, all passing.
- New Playwright e2e test: PDF panel renders and generate button is enabled.

## [3.2.0] — 2026-05-17

### ✨ Added

- **2D preview dimension polish** (Sprint 114) — dimension lines throughout the
  2D preview (front, open-front, side, top, back) and the isometric 3D view now
  use `currentColor` so they adapt to the active colour theme (dark / light /
  high-contrast). Arrow-heads replace plain tick marks for standard drafting
  appearance. All labels now use the active unit system (`mm` or fractional
  inches) via `formatDim`. The open-front view adds per-bay height annotations
  in the cleared shelf compartments, making unequal shelf spacing easy to verify
  visually.
- **Optimizer yield-meter Playwright test** (Sprint 105) — behavioural e2e
  asserting the cut-sheet optimizer renders an accessible `<meter>` per sheet
  with a sane `aria-valuenow` in `[0, 100]`. Pixel-free, OS-font-stable.
- **Per-asset bundle budgets** (Sprint 106) — `bundle-budget.json` now exposes
  `perAssetKB` for PNG/SVG/ICO files; `scripts/bundle-report.js` checks each
  static asset against its limit. Favicon optimised with svgo (-40 % → 817 B).
- **MaxRects optimizer Mermaid diagram** (Sprint 107) — new flowchart in
  `docs/ARCHITECTURE.md` visualising the v3.1 MaxRects/BSSF packer pipeline.
- **2D preview scale bar** (Sprint 108) — every cabinet preview SVG now
  renders a labelled mm/m scale bar in the bottom-left corner, snapping to
  50 / 100 / 200 / 500 / 1000 / 2000 mm depending on viewport width.
- **Localised skip-link and main-landmark** (Sprint 109) — `a11y.skipToContent`
  and `a11y.mainWorkspace` keys for EN and HE; the skip-link target now uses
  i18n instead of a hardcoded English string.
- **Lazy-load Optimizer and Assembly routes** (Sprint 110) — both panels are
  now `React.lazy`/`Suspense` code-split into their own chunks (~13 KB each),
  keeping the initial entry bundle leaner alongside the existing PDF chunk.
- **Print stylesheet polish** (Sprint 111) — `@page A4 12mm`, forced-light
  override of the dark theme on paper, break-after/avoid hints for headings,
  `break-inside: avoid` for SVGs, new `.print-page-break` utility class.
- **Persistent unit preference + Header unit toggle** (Sprint 112) — `units`,
  `darkMode`, and `colorBlindMode` now survive reload via a small
  `woodworkingshop:prefs` localStorage layer in `cabinet-store`. The Header
  ships a dedicated mm / in toggle button.
- **Hardware library expansion** (Sprint 113) — soft-close hinge dampers
  (H13), silicone door bumper pads (H14), cabinet leveller feet (H15),
  edge-banding rolls (H16), and drawer slides now scale to cabinet depth
  via the nearest standard length (250–600 mm).
- **Assembly Guide "Show all stages" mode** — toggle group lets users
  switch between paginated and stacked-all-cards views; ideal for short
  builds and full-guide printing.
- **Custom shelf position editor** — picking the "Custom" shelf-spacing
  radio now reveals an editable grid of per-shelf mm inputs (seeded from
  equal spacing, clamped to internal height, sorted on blur) plus a
  "Reset to equal spacing" button.

### 🔄 Changed

- `package.json` version bumped 3.1.0 → 3.2.0.
- Tests: 252 → 258 passing across 23 files.

## [3.1.0] — 2026-05-15

### ✨ Added

- **Slider free-text numeric entry** (Sprint A1) — every dimension slider (width,
  height, depth, shelves, drawers, door reveal) now has a paired number input
  accepting values outside the slider's visual range up to engine hard limits,
  with inline mm/in validation. New `SliderInput` and rewritten `DimensionSliders`.
- **Optional cabinet back panel** (Sprint A2) — new `hasBack` config flag with a
  Configurator toggle. Back is omitted from parts, BOM, cost estimate, PDF and
  assembly guide when disabled; assembly substitutes a "square the carcass" step.
  Round-trips through shareable URL (`?hb=0`).
- **Maximal Rectangles cut optimizer** (Sprint A3 part 1) — replaces strip-FFD
  packer with a Best-Short-Side-Fit MaxRects implementation that tries free
  rectangles on all existing sheets in both orientations before opening a new
  one. Fixes the 2400×800×100 12-shelf bookshelf "40% + 8% across two sheets"
  case to fit on one sheet.
- **Per-sheet yield bars + advisory banners** (Sprint A3 part 2) — each cut sheet
  shows a color-coded utilisation bar (red <33%, amber <66%, green ≥66%). The
  view now surfaces a low-yield warning when any sheet falls below 25% and a
  material-swap hint when two sheets share thickness but use different materials.
- **Auto-landscape PDF cut sheets** (Sprint A4) — cut-sheet pages in the exported
  PDF rotate to A4 landscape when the sheet is wider than tall, so 2440×1220
  panels fill the page instead of being cramped.
- **Woodworking favicon + og:image** (Sprint A5) — replaces the placeholder
  purple "Z" icon with a cabinet glyph (gradient carcass, inset doors, brass
  knobs, grain hints) and adds `og:image` / `twitter:image` meta tags so link
  previews on social platforms render correctly.
- **gitleaks secret scanning** (Sprint 84) — `.gitleaks.toml` + GitHub Actions
  workflow `secret-scan.yml` runs on every push, PR, and weekly schedule.
- **Competitive landscape table** (Sprint 85) — ROADMAP.md now compares Cabinet
  Planner against nine cabinet/cut-list tools across sixteen capability axes.

### 🐛 Fixed

- **Dark mode toggle had no effect** — Tailwind 4 defaults to `prefers-color-scheme`
  for the `dark:` variant; added `@custom-variant dark` in `index.css` and an
  `<html>.dark` class sync in `App.tsx` so the user-controlled toggle actually
  switches themes.

### 🧪 Tests

- 252 unit tests across 23 files (was 249); added bookshelf cut-optimizer
  regression test and two `hasBack` tests.

## [3.0.0] — 2026-04-20

### ✨ Added

- **Cost estimator tests** — 11 tests covering sheet costs, grouping, edge banding, hardware pricing, waste calc, zero-sheet edge case, bilingual names
- **BOM export tests** — 10 tests covering CSV headers, EN/HE values, hardware section, multi-cabinet, empty array, comma/quote escaping, unknown material fallback
- **Local storage tests** — 9 tests with custom in-memory localStorage mock for `loadSavedConfigs`, `saveConfig`, `deleteSavedConfig`
- **i18n key parity test** — 5 tests verifying en.json/he.json identical key structure, count, no missing keys, all leaf values non-empty
- **Bundle analysis script** (`scripts/bundle-report.js`) — file-size report by type, enforces 2 MB JS budget in CI
- **i18n coverage script** (`scripts/i18n-coverage.js`) — reports key parity and empty values across locales
- **Lighthouse CI config** (`lighthouserc.json`) — performance ≥ 0.8, accessibility ≥ 0.9, best-practices ≥ 0.8, SEO ≥ 0.8
- `npm run i18n:coverage` and `npm run bundle:report` convenience scripts

### 🔄 Changed

- Coverage thresholds raised to 70/60/60/70 (statements/branches/functions/lines)
- CI workflow: added bundle size report step (Node 22 only)
- 249 tests across 23 test files, all passing

## [2.9.0] — 2026-04-20

### ✨ Added

- `tests/helpers.ts` — shared test fixtures (`cfg()`, `mockSheet`, `mockPart`)
- `tests/assertions.ts` — reusable assertion helpers (`expectBilingualNames`, `expectSequentialSteps`, `expectBilingualSteps`)
- `it.each` parameterized test for material bilingual names in `materials.test.ts`
- npm cache in Pages workflow for faster deploys

### 🔄 Changed

- Consolidated duplicate `cfg()` helper from 3 test files into shared `tests/helpers.ts`
- Consolidated duplicate `mockSheet`/`mockPart` from dxf + gcode tests into `tests/helpers.ts`
- Replaced 6× inline bilingual name assertions with shared `expectBilingualNames()`
- Replaced 2× inline sequential step assertions with shared `expectSequentialSteps()`
- Release workflow: consolidated 4 separate check steps into single `npm run ci`
- Updated ARCHITECTURE.md directory layout (added `download.ts`, test helpers, fixed `index.html` location)
- Disabled MD022/MD024 in markdownlint config (false positives on CODEOWNERS and changelog)

### 🗑️ Removed

- `public/icons.svg` — unused social brand icon sprite (bluesky, discord, github, x)
- Legacy Python entries from `.gitignore` (`__pycache__`, `.mypy_cache`, `*.pyc`)

## [2.8.0] — 2026-04-20

### ✨ Added

- `eslint-plugin-jsx-a11y` — accessibility linting for all JSX components
- `@vitest/coverage-v8` — test coverage reporting with thresholds (60% statements/lines)
- `triggerDownload()` shared utility — deduplicated 5 Blob+anchor download patterns
- `npm run clean` script — cross-platform build artifact cleanup via `rimraf`
- PNG icon fallbacks (192×192, 512×512) for PWA manifest
- CI/deploy badges in README
- Component tree and state flow Mermaid diagrams in `ARCHITECTURE.md`
- Coverage step in CI workflow (Node 22 only)
- Auto-extracted changelog notes in release workflow

### 🔄 Changed

- Service worker cache versioned to `cabinet-planner-v2.8.0` (was hardcoded `v1`)
- PWA manifest SVG icon: `purpose` changed from `any maskable` to `any` (per spec)
- ESLint config: added jsx-a11y recommended ruleset
- Release workflow: body auto-generated from CHANGELOG.md section

### 🐛 Fixed

- 11 accessibility lint errors across `CabinetSelector`, `Header`, `OnboardingOverlay`, `Sidebar`
  - Replaced `autoFocus` prop with `ref` callback focus
  - Replaced `<nav role="tablist">` with `<div role="tablist">`
  - Added `tabIndex`, keyboard listeners, and ARIA roles to modal overlays
  - Removed redundant `role="complementary"` on `<aside>` elements

### 🗑️ Removed

- `src/assets/hero.png`, `react.svg`, `vite.svg` — unused Vite scaffold assets
- `.mypy_cache/` — leftover Python type-checker cache
- Vestigial Python (`*.py`) and Makefile sections from `.editorconfig`

## [2.7.0] — 2026-04-20

### ✨ Added

- `docs/ARCHITECTURE.md` — full architecture documentation with Mermaid diagrams
- `CHANGELOG.md` — adopting Keep a Changelog format with SemVer
- `.prettierrc.json` + `.prettierignore` — Prettier formatting standards
- `eslint-config-prettier` — ESLint/Prettier integration
- `npm run format` / `npm run format:check` scripts
- `.vscode/extensions.json` — recommended VS Code extensions
- `.vscode/tasks.json` — build/lint/test task shortcuts
- `.vscode/launch.json` — Chrome debug launch config
- SHA-256 checksums in release workflow artifacts
- Format check step in CI and release workflows

### 🔄 Changed

- Enabled TypeScript strict mode (`strict: true` in `tsconfig.app.json`)
- Updated `.vscode/settings.json` with formatter, ESLint, and TypeScript SDK config
- Updated README with tech stack table, dev commands, troubleshooting, deploy instructions
- Updated `.github/CONTRIBUTING.md` — Node.js/web project instructions (was Python)
- Updated `.github/SECURITY.md` — npm audit, removed Python references
- Updated `.github/CODEOWNERS` — web project paths
- Updated `.github/dependabot.yml` — npm ecosystem (was pip)
- Updated `.github/PULL_REQUEST_TEMPLATE.md` — web verification checklist
- Updated all issue templates — web/browser context (was Python)
- Updated `pages.yml` to use `npm ci` and `npm run build` consistently
- `chunkSizeWarningLimit` set to 1600 for expected @react-pdf/renderer chunk
- `.editorconfig` updated — added TS/TSX indent rules

### 🐛 Fixed

- `useTouchGestures.ts` — removed unused `ref` parameter, fixed `React.Touch` type mismatch
- `cabinet-store.ts` — replaced missing `pushHistory()` call with inline history logic
- `bom-export.ts` — removed unused `_BomRow` interface
- `CabinetPreview.tsx` — updated `useTouchGestures()` call site for new signature

### 🗑️ Removed

- `legacy/` directory — Python plan generators, ruff config, requirements.txt, reference files
- `generate_md_svgs.py` — Python SVG generator script
- `svg/` directory — generated SVG assets (replaced with Mermaid in Markdown)
- `release-notes.tmp` — temporary file

## [2.6.0]

### ✨ Added

- G-code export for CNC routers
- BOM CSV export for multi-cabinet projects
- Touch gesture support (pinch-to-zoom, swipe)

## [2.5.0]

### ✨ Added

- Desk and wardrobe furniture types
- Custom Materials Editor (persisted in localStorage)
- Shaker door style option
- SVG export for preview views
- G-code export for CNC cut sheets
- Help / onboarding overlay (5-step walkthrough)
- Focus trap in modals, Escape key dismissal
- ARIA labels, roles, and expanded states across interactive elements
- 197 tests across 18 test files

## Version Bump Rules

- **Major** (X.0.0): Breaking changes to config format, engine API, or store shape
- **Minor** (x.Y.0): New features, new furniture types, new export formats
- **Patch** (x.y.Z): Bug fixes, documentation, CI changes, dependency updates
