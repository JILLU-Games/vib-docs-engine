# Plan: Onboard `GoldMailer_Runner` User Documentation (`2026-12-03`)

## Goal

Register and sync `https://github.com/vibdocs/GoldMailer_Runner.git` (`GoldMailer Runner`, slug `goldmailer-runner`, `docsType: "users"`) into `docs.vib.tools` via `config/projects.json`, verify full build/SEO/Pagefind/link integrity, and visually verify the rendered Hub card and `/goldmailer-runner/` docs routes in headless Chromium.

## Inspected Files

- `config/projects.json`
- `notes/MANIFEST.md`
- Upstream `https://github.com/vibdocs/GoldMailer_Runner.git` (`.vibtools/docs.config.json`, `.vibtools/logo.png`, `docs/`)

## Implementation Steps

1. **Register repository in `config/projects.json`:**
   - Run `npm run add-project -- --url https://github.com/vibdocs/GoldMailer_Runner.git` so `config/projects.json` appends the bare Git URL (`.vibtools/` auto-discovery mode).
2. **Sync, test, build, and verify:**
   - Run `npm test && STRICT_SYNC=1 npm run verify` to sync `calgrid`, `readbox`, `gm2-2-runner`, and `goldmailer-runner`, generate `src/generated/manifest.json` and `public/logos/goldmailer-runner.png`, build all static HTML/`.md`/`llms.txt`/sitemap/Pagefind outputs, and confirm zero broken links or image/SEO issues.
   - Run `compile_applet`, `lint_applet`, and `restart_dev_server`.
3. **Live Browser Verification (`playwright-cli`):**
   - Inspect `/` (`1440x900`) to confirm `4 projects`, `GoldMailer Runner` card (`v1.1.12`, logo, `Desktop Apps`), `CategoryTabs` filtering, and `SearchModal` results for `GoldMailer`.
   - Inspect `/goldmailer-runner/` to confirm docs layout, sidebar navigation, CTA link (`Get License`), rendered logo/images, and `0` console errors.
4. **Update durable log:**
   - Update this note and append a dated entry in `project/CHANGELOG.md`.

## Progress & Results

- Registered `https://github.com/vibdocs/GoldMailer_Runner.git` into `config/projects.json` via `npm run add-project -- --url https://github.com/vibdocs/GoldMailer_Runner.git`.
- Synced `.vibtools/docs.config.json`, `.vibtools/logo.png`, and `20` documentation pages (`slug: "goldmailer-runner"`, `title: "GoldMailer Runner"`, `version: "1.1.12"`, `category: "Desktop Apps"`, `accentColor: "#d91111"`, `ctaLabel: "Get License"`, `ctaUrl: "https://vib.tools/"`).
- Caught and resolved an upstream dual-portal relative link break introduced during sync (`readbox/features/email-api.md` linking `../../dev/email-api/*.md`): added pure helper `src/utils/markdownLinks.ts` + `src/utils/markdownLinks.test.ts` (`rewriteMarkdownHref`, `resolveSiblingPortalOrigin`) and wired `astro.config.mjs` so sibling-target links escaping a product's `docsPath` route cleanly to `https://developer.vibtools.io/readbox/email-api/*` (`target="_blank"`), with Git blob fallback for repo-root files.
- Verified `npm test` (`35/35` pass), `npm run lint` (`tsc --noEmit`), `compile_applet`, `STRICT_SYNC=1 npm run verify` (`88` HTML files, `16` required assets, `4` projects, `86` Pagefind pages, `0` broken internal links), and live Playwright Chromium checks across `/`, `/goldmailer-runner/`, SearchModal (`GoldMailer` -> `20 results`), CategoryTabs (`Desktop Apps` -> `3`, `Email & Collaboration` -> `1`, `All` -> `4`), and `/readbox/features/email-api/` (`0` broken images, `0` console errors/warnings).
