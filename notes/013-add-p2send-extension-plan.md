# Plan: Onboard `p2send-extension` (`p2 send`) User Documentation (`2026-12-15`)

## Goal

Register and sync `https://github.com/vibdocs/p2send-extension.git` (`p2 send`, slug `p2-send`, `docsType: "users"`) into `docs.vib.tools` via `config/projects.json`, verify full build/SEO/Pagefind/link integrity, and inspect the rendered Hub card and `/p2-send/` docs routes in headless Chromium.

## Inspected Files

- `config/projects.json`
- `notes/MANIFEST.md`
- Upstream `https://github.com/vibdocs/p2send-extension.git` (`main`, commit `b40bc58`: `.vibtools/docs.config.json`, `.vibtools/logo.png` [`5,701` bytes], `docs/` [`34` files including `MANIFEST.md`/`README.md` normalized during sync; `0` broken/escaping links])

## Implementation Steps

1. **Register repository in `config/projects.json`:**
   - Run `npm run add-project -- --url https://github.com/vibdocs/p2send-extension.git` to append the bare Git URL (`.vibtools/` auto-discovery mode).
2. **Sync, test, build, and verify:**
   - Clear `node_modules/.astro` and run `npm test && STRICT_SYNC=1 npm run verify` to sync all `8` projects, confirm `p2-send` docs/logo/llms/sitemap/Pagefind outputs and `0` broken internal links.
   - Run `compile_applet`, `lint_applet`, and `restart_dev_server`.
3. **Live Browser Verification (`playwright-cli`):**
   - Inspect `/` (`1440x900`) to confirm `8 projects`, `p2 send` card (`v3.0.1`, logo, `Browser Extensions`), `CategoryTabs` (`Browser Extensions` -> `1`, `All` -> `8`), and `SearchModal` results for `"p2 send"`.
   - Inspect `/p2-send/` to confirm docs layout, sidebar navigation, CTA (`Get License -> https://vib.tools/`), logo rendering, and `0` console errors/warnings.
4. **Update durable log:**
   - Update this note with verified results and append a dated entry to `project/CHANGELOG.md`.

## Progress & Results

- Registered `https://github.com/vibdocs/p2send-extension.git` in `config/projects.json` via `npm run add-project -- --url https://github.com/vibdocs/p2send-extension.git`.
- Synced `p2-send` (`p2 send`, `v3.0.1`, `Browser Extensions`, `22` active pages after normalizing `MANIFEST.md`/`README.md`, `/logos/p2-send.png`, `#2563EB` accent, CTA `Get License -> https://vib.tools/`).
- Verified `npm test` (`35/35` pass), `lint_applet` (`tsc --noEmit`), `compile_applet`, and `STRICT_SYNC=1 npm run verify` (`163` HTML files, `16` required assets, `8` projects, `161` Pagefind pages, `0` broken internal links).
- Verified live in Playwright Chromium (`1440x900`): `/` shows `8` projects (`p2 send` card + logo rendered, `0` broken images, `overflow: false`), CategoryTabs (`Browser Extensions: 1`, `All: 8`), SearchModal `"p2 send"` (`50` hits targeting `/p2-send/`), `/p2-send/` (`p2 send — User Documentation | Vib Tools`, `Get License` CTA, `5` sidebar groups), and `0` console errors/warnings.
