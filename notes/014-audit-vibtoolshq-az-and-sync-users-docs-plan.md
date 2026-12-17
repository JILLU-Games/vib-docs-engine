# Plan: A–Z Forensic Audit of `vibtoolshq` (15 Public Repos) & Sync All `.vibtools/` Users Docs (`2026-12-17`)

## Goal

Audit every public repository in `https://github.com/orgs/vibtoolshq/repositories` (A–Z), identify every repository with `.vibtools/` config and user-portal docs (`docsType: "users"` / `"both"` or `targets.users`), register all newly eligible repositories into `config/projects.json`, sync & build the portal, and verify all new routes in headless Chromium.

## Inspected Files & Org Scope

- `config/projects.json`
- `src/utils/vibtoolsConfig.ts`
- `notes/MANIFEST.md`
- All `15` public repositories in `https://github.com/orgs/vibtoolshq/repositories` (A–Z):
  `.github`, `AxonDesk`, `docscaffold`, `EasyDesk`, `Fakex`, `Gitra`, `KronOTP`, `LicenX`, `Licora`, `LlamaGate`, `ReadBox`, `SocketCore`, `UpdatePilot`, `vib-mcp`, `VPS-MCP`.

## A–Z Audit Matrix (`vibtoolshq` — 15 Public Repos)

| # | Repository | Head | `.vibtools/` | `docsType` / Targets | Users Match | Notes |
| :- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `.github` | `bfa2f54` | None | — | No | Org profile / community health repository. |
| 2 | `AxonDesk` | Empty | None | — | No | Empty repository (0 commits). |
| 3 | `docscaffold` | `a41cb6d` | `docs.config.json` | `developer` | No (dev-only) | Schema PASS, `v1.0.0`, `.vibtools/logo.svg`. |
| 4 | `EasyDesk` | `22d216d` | `docs.config.json` | `both` (`users`, `developer`) | **YES (NEW)** | Schema PASS, `slug: "easydesk"`, `EasyDesk User Docs`, `v1.0.0`, `Desktop Automation`, `14` pages, `.vibtools/logo.png` (`58.8 KB`), `#00B8FF`, CTA `Download EasyDesk`, `0` broken/escaping links, `0` secrets. |
| 5 | `Fakex` | `be3e602` | None | — | No | Has `docs/`, missing `.vibtools/docs.config.json`. |
| 6 | `Gitra` | `a14fa71` | `docs.config.json` | `both` (`users`, `developer`) | **YES (Synced)** | Already registered; `14` pages, `v0.1.0`, `.vibtools/logo.svg`, `Developer Tools`. |
| 7 | `KronOTP` | `090f74f` | `docs.config.json` | `developer` | No (dev-only) | Schema PASS, `v2.0.0`; advisory: `.vibtools/logo.webp` unsupported by `.png`/`.svg` validator. |
| 8 | `LicenX` | `51f80b2` | `docs.config.json` | `both` (`users`, `developer`) | **YES (Synced)** | Already registered; `20` pages, `License Management`, monogram `LX` (no `logoPath`/`version`). |
| 9 | `Licora` | `4dcd541` | `docs.config.json` | `both` (`users`, `developer`) | **YES (NEW)** | Schema PASS, `slug: "licora"`, `Licora`, `v5.8.5`, `License Management`, `14` pages, `.vibtools/logo.png` (`118.3 KB`), `#2563EB`, CTA `GitHub`, `0` broken/escaping links, `0` secrets. |
| 10 | `LlamaGate` | `ac76dd3` | `docs.config.json` | `both` (`users`, `developer`) | **YES (NEW)** | Schema PASS, `slug: "llamagate"`, `LlamaGate`, `v0.1.0`, `Desktop Apps`, `13` pages, `.vibtools/logo.png` (`198 KB`), `#2563EB`, CTA `View on GitHub`, `0` broken links, `0` secrets. Notes: `12/13` pages rely on Smart Markdown H1 extraction (no YAML frontmatter); `2` escaping links (`../dev/local-setup.md` -> `developer.vibtools.io`, `../reference/configuration-reference.md` -> GitHub blob). |
| 11 | `ReadBox` | `56d6a96` | `docs.config.json` | `both` (`users`, `developer`) | **YES (Synced)** | Already registered; `15` pages, `v0.1.0`, `public/icons/readbox.svg`, `Email & Collaboration`; `3` cross-portal links cleanly routed to `developer.vibtools.io`. |
| 12 | `SocketCore` | `10bcafd` | `docs.config.json` | `developer` | No (dev-only) | Schema PASS, `v1.0.0`, `.vibtools/logo.svg`. |
| 13 | `UpdatePilot` | `661c30b` | `docs.config.json` | `developer` | No (dev-only) | Schema PASS, `v0.0.1`, `.vibtools/logo.png`. |
| 14 | `vib-mcp` | `ceffc19` | None | — | No | Has `docs/`, missing `.vibtools/docs.config.json`. |
| 15 | `VPS-MCP` | `77b5942` | `docs.config.json` | `developer` | No (dev-only) | Schema PASS, `v0.4.0`, `.vibtools/logo.png`. |

## Implementation Steps

1. **Register newly eligible repos in `config/projects.json`:**
   - `npm run add-project -- --url https://github.com/vibtoolshq/EasyDesk.git`
   - `npm run add-project -- --url https://github.com/vibtoolshq/Licora.git`
   - `npm run add-project -- --url https://github.com/vibtoolshq/LlamaGate.git`
2. **Sync, test, build, and verify:**
   - Clear `node_modules/.astro` and run `npm test && STRICT_SYNC=1 npm run verify` to sync all `11` projects and confirm zero broken links (including `LlamaGate` escaping links), valid SEO/llms/sitemap/Pagefind outputs.
   - Run `compile_applet`, `lint_applet`, and `restart_dev_server`.
3. **Live Browser Verification (`playwright-cli`):**
   - Inspect `/` (`1440x900`) to confirm `11` projects, `EasyDesk User Docs`, `Licora`, and `LlamaGate` cards + logos, CategoryTabs filtering, and SearchModal queries.
   - Inspect `/easydesk/`, `/licora/`, `/llamagate/` (plus `/llamagate/configuration/` and `/llamagate/installation/` external links) and verify `0` broken images and `0` console errors/warnings.
4. **Update durable log:**
   - Update this note with verified results and append a dated entry to `project/CHANGELOG.md`.

## Progress & Results

- Completed A–Z audit of all `15` public repositories in `https://github.com/orgs/vibtoolshq/repositories`: `6` matched `.vibtools/` `users` docs (`Gitra`, `LicenX`, `ReadBox` already registered; `EasyDesk`, `Licora`, `LlamaGate` newly eligible), `5` were `docsType: "developer"` only (`docscaffold`, `KronOTP` [advisory: `.webp` logo], `SocketCore`, `UpdatePilot`, `VPS-MCP`), and `4` had no `.vibtools/` config (`.github`, empty `AxonDesk`, `Fakex`, `vib-mcp`).
- Registered `https://github.com/vibtoolshq/EasyDesk.git`, `https://github.com/vibtoolshq/Licora.git`, and `https://github.com/vibtoolshq/LlamaGate.git` in `config/projects.json` via `npm run add-project -- --url ...`.
- Synced all `11` portal projects (`EasyDesk`: `14` pages, `v1.0.0`, `/logos/easydesk.png`; `Licora`: `14` pages, `v5.8.5`, `/logos/licora.png`; `LlamaGate`: `13` pages, `v0.1.0`, `/logos/llamagate.png`; `LlamaGate` escaping links auto-rewritten to `https://developer.vibtools.io/llamagate/local-setup/` and `https://github.com/vibtoolshq/LlamaGate/blob/main/docs/reference/configuration-reference.md`).
- Verified `npm test` (`35/35` pass), `lint_applet` (`tsc --noEmit`), `compile_applet`, and `STRICT_SYNC=1 npm run verify` (`204` HTML files, `16` required assets, `11` projects, `202` Pagefind pages, `0` broken internal links).
- Verified live in Playwright Chromium (`1440x900`): `/` shows `11` projects with `0` broken images and `overflow: false`, CategoryTabs (`Desktop Apps: 5`, `Desktop Automation: 1`, `License Management: 2`, `All: 11`), SearchModal (`EasyDesk`: `55`, `Licora`: `42`, `LlamaGate`: `43`), `/easydesk/`, `/licora/`, `/llamagate/`, and `0` console errors/warnings.
