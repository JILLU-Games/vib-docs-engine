# Plan: Forensic Audit of `vibtoolshq` & Sync All `.vibtools/` Users Docs (`2026-12-03`)

## Goal

Forensically audit all public repositories under `https://github.com/vibtoolshq/`, identify every repository whose `.vibtools/docs.config.json` (or `config.docs.json`) configures user-portal documentation (`docsType: "users"` / `"both"` or `targets.users`), register any not yet in `config/projects.json`, sync and build the portal, and verify all new routes in headless Chromium.

## Inspected Files & Org Scope

- `config/projects.json`
- `src/utils/vibtoolsConfig.ts`
- `notes/MANIFEST.md`
- All `12` public repositories in `https://github.com/vibtoolshq/`:
  `.github`, `AxonDesk`, `docscaffold`, `Fakex`, `Gitra`, `KronOTP`, `LicenX`, `ReadBox`, `SocketCore`, `UpdatePilot`, `vib-mcp`, `VPS-MCP`.

## Forensic Audit Matrix (`vibtoolshq` — 12 Public Repos)

| Repository | Head | `.vibtools/` | `docsType` / Targets | Users Match | Audit Status & Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `ReadBox` | `56d6a96` | `docs.config.json` | `both` (`users`, `developer`) | **YES** (already synced) | `docs/users` (`15` pages), `.svg` logo `347B`, `v0.1.0`; `3` cross-portal links cleanly routed to `developer.vibtools.io`. |
| `Gitra` | `a14fa71` | `docs.config.json` | `both` (`users`, `developer`) | **YES** (to add) | Schema 100% PASS, `docs/users` (`14` pages), `.vibtools/logo.svg` (`1,554B` clean vector), `v0.1.0`, `#6366F1`, `Developer Tools`, CTA `Open Gitra -> https://gitra.co/`, `0` broken/escaping links, `0` secrets. |
| `LicenX` | `0411919` | `docs.config.json` | `both` (`users`, `developer`) | **YES** (to add) | Schema 100% PASS, `docs/users` (`18` pages), `#AABBFF`, `License Management`, CTA `View repository -> https://github.com/vibtoolshq/LicenX`, `0` broken/escaping links, `0` secrets. Advisory: no `logoPath` (uses monogram) & no `version` field; `#AABBFF` accent has soft contrast in light mode. |
| `docscaffold` | `a41cb6d` | `docs.config.json` | `developer` | No (dev-only) | Schema PASS, `v1.0.0`, `.vibtools/logo.svg`. |
| `KronOTP` | `090f74f` | `docs.config.json` | `developer` | No (dev-only) | Schema PASS, `v2.0.0`; advisory: `logoPath` is `.vibtools/logo.webp` (unsupported by `.png`/`.svg` logo check). |
| `SocketCore` | `10bcafd` | `docs.config.json` | `developer` | No (dev-only) | Schema PASS, `v1.0.0`, `.vibtools/logo.svg`. |
| `UpdatePilot` | `661c30b` | `docs.config.json` | `developer` | No (dev-only) | Schema PASS, `v0.0.1`, `.vibtools/logo.png`. |
| `VPS-MCP` | `77b5942` | `docs.config.json` | `developer` | No (dev-only) | Schema PASS, `v0.4.0`, `.vibtools/logo.png`. |
| `Fakex` | `be3e602` | None | — | No | Has `docs/` (including user guide), missing `.vibtools/docs.config.json`. |
| `vib-mcp` | `ceffc19` | None | — | No | Has `docs/` (`cli-commands.md`, `configuration.md`), missing `.vibtools/docs.config.json`. |
| `AxonDesk` | Empty | None | — | No | Empty repository (0 commits / unborn branch). |
| `.github` | `bfa2f54` | None | — | No | Organization profile / community health repository. |

## Implementation Steps

1. **Register new matching repos in `config/projects.json`:**
   - Run `npm run add-project -- --url https://github.com/vibtoolshq/Gitra.git`
   - Run `npm run add-project -- --url https://github.com/vibtoolshq/LicenX.git`
2. **Sync, test, build, and verify:**
   - Clear `node_modules/.astro` and run `npm test && STRICT_SYNC=1 npm run verify` to confirm all `7` projects sync cleanly with zero broken links, valid SEO/JSON-LD/llms/sitemap/Pagefind outputs.
   - Run `compile_applet`, `lint_applet`, and `restart_dev_server`.
3. **Live Browser Verification (`playwright-cli`):**
   - Verify `/` (`1440x900`) shows `7 projects`, `Gitra` and `LicenX` cards, CategoryTabs (`Desktop Apps: 4`, `Email & Collaboration: 1`, `Developer Tools: 1`, `License Management: 1`, `All: 7`), and SearchModal results for `"Gitra"` and `"LicenX"`.
   - Verify `/gitra/` and `/licenx/` render cleanly with `0` broken images and `0` console errors/warnings.
4. **Update durable docs:**
   - Update this note and append a dated entry in `project/CHANGELOG.md`.

## Progress & Results

- Audited all `12` public repositories in `https://github.com/vibtoolshq/`: `3` matched `.vibtools/` `users` docs (`ReadBox` already registered, `Gitra` and `LicenX` newly eligible), `5` were `docsType: "developer"` only (`docscaffold`, `KronOTP`, `SocketCore`, `UpdatePilot`, `VPS-MCP`), and `4` had no `.vibtools/` config (`Fakex`, `vib-mcp`, empty `AxonDesk`, `.github`).
- Registered `https://github.com/vibtoolshq/Gitra.git` and `https://github.com/vibtoolshq/LicenX.git` in `config/projects.json` via `npm run add-project -- --url ...`.
- Synced all `7` projects cleanly (`Gitra`: `14` pages, `v0.1.0`, `/logos/gitra.svg`, `Developer Tools`, `Open Gitra -> https://gitra.co/`; `LicenX`: `18` pages, monogram `LX`, `License Management`, `View repository -> https://github.com/vibtoolshq/LicenX`).
- Verified `npm test` (`35/35` pass), `lint_applet` (`tsc --noEmit`), `compile_applet`, and `STRICT_SYNC=1 npm run verify` (`139` HTML files, `16` required assets, `7` projects, `137` Pagefind pages, `0` broken internal links).
- Verified live in Playwright Chromium (`1440x900`): `/` shows `7` projects with `0` broken images and `overflow: false`, CategoryTabs (`Desktop Apps: 4`, `Email & Collaboration: 1`, `Developer Tools: 1`, `License Management: 1`, `All: 7`), SearchModal (`Gitra`: `50` hits, `LicenX`: `37` hits), `/gitra/`, `/licenx/`, and `0` console errors/warnings.
