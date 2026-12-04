# Plan: Forensic Audit & Onboard `Mailora_Runner` User Documentation (`2026-12-03`)

## Goal

Perform a forensic audit of `https://github.com/vibdocs/Mailora_Runner.git`, register and sync it into `docs.vib.tools` via `config/projects.json`, verify full build/SEO/Pagefind/link integrity, and inspect the rendered Hub card and `/mailora-runner/` docs routes in headless Chromium.

## Inspected Files

- `config/projects.json`
- `src/utils/vibtoolsConfig.ts`
- `src/content.config.ts`
- `notes/MANIFEST.md`
- Upstream `https://github.com/vibdocs/Mailora_Runner.git` (`.vibtools/docs.config.json`, `.vibtools/icon.svg`, `.vibtools/apps/*`, `README.md`, and all `19` Markdown files under `docs/`)

## Forensic Audit Summary (Pre-Sync)

- **Repository & Branch:** Public repo `https://github.com/vibdocs/Mailora_Runner.git`, single clean commit `7499f07` on `main`.
- **Frozen `.vibtools/docs.config.json` Schema Compliance:** **PASS (100%)** — valid `schemaVersion: 1`, `$schema: "https://docs.vib.tools/schemas/vibtools-docs.schema.json"`, `docsType: "users"`, `slug: "mailora-runner"`, `title: "Mailora Runner"`, `category: "Desktop Apps"`, `version: "1.1.13"`, `accentColor: "#D91111"`, `docsPath: "docs"`, `logoPath: ".vibtools/icon.svg"`, `branch: "main"`, `ctaLabel: "Get License"`, `ctaUrl: "https://vib.tools/"`. Zero unknown keys (`additionalProperties: false` satisfied); resolves cleanly for `portalType: "users"` and is skipped on `portalType: "developer"`.
- **Logo Asset (`.vibtools/icon.svg`):** **PASS** — `1,214` bytes (`<= 2 MB`), pure vector `<svg>` with `<linearGradient>` + `<path>`, zero `<script>`, `<foreignObject>`, inline event handlers, or external URLs.
- **Docs Tree (`docs/`, `19` Markdown files, `~4,145` words):** **PASS** — 5 cleanly structured sections (`getting-started`, `guides`, `workflows`, `settings`, `help`) plus root `docs/index.md`; `19/19` files have valid YAML frontmatter (`title`, `description`, `order`, `draft: false`) and H1 headings; `0` duplicate titles; `0` broken relative links; `0` raw HTML tags in docs; `0` image references; `0` copy-paste leftovers (`GoldMailer`/`GM2.2`/`CalGrid`/`ReadBox`/`TODO`); `0` hardcoded secrets/tokens.
- **Cross-File Consistency:** Version (`1.1.13`/`v1.1.13`) and slug (`mailora-runner`) match across `.vibtools/docs.config.json`, `.vibtools/apps/app.config.json`, `.vibtools/apps/installer.ps1`, `.vibtools/apps/changelog.md`, `README.md`, and `docs/index.md`.
- **Non-Blocking Findings / Advisories:**
  1. `accentColor` in `.vibtools/docs.config.json` is `#D91111` (red, matching GoldMailer Runner), whereas `.vibtools/icon.svg` uses blue gradients (`#1784d9` / `#3857d4` / `#2466d6` / `#3838ce`). Valid hex, cosmetic brand-color contrast note only.
  2. `docs/index.md` contains 1 ` ```mermaid ` fenced diagram block (rendered as syntax-highlighted code block unless Mermaid rendering is enabled).
  3. `.vibtools/apps/app.config.json` lists an external third-party download host (`https://dl.ha4k.in/mailora/v5.0.0/mailora.zip`) for the `Mailora Core` dependency (not synced into `docs.vib.tools`, noted for operator awareness).
  4. `docs/` contains bare URLs (`https://ivib.cc`, `https://vib.tools/`, `https://get.vib.tools/mailora-runner`, `https://wa.me/8801795470603`) — all legitimate Vib Tools / support endpoints; no broken links.

## Implementation Steps

1. **Register repository in `config/projects.json`:**
   - Run `npm run add-project -- --url https://github.com/vibdocs/Mailora_Runner.git` so `config/projects.json` appends the bare Git URL (`.vibtools/` auto-discovery mode).
2. **Sync, test, build, and verify:**
   - Clear `node_modules/.astro` (if needed) and run `npm test && STRICT_SYNC=1 npm run verify` to sync all `5` projects (`calgrid`, `readbox`, `gm2-2-runner`, `goldmailer-runner`, `mailora-runner`), generate `src/generated/manifest.json` and `public/logos/mailora-runner.svg`, build all static HTML/`.md`/`llms.txt`/sitemap/Pagefind outputs, and confirm `0` broken links or SEO/asset errors.
   - Run `compile_applet`, `lint_applet`, and `restart_dev_server`.
3. **Live Browser Verification (`playwright-cli`):**
   - Inspect `/` (`1440x900`) to confirm `5` project cards, `Mailora Runner` card (`v1.1.13`, SVG logo, `Desktop Apps`), `CategoryTabs` filtering (`Desktop Apps` -> `4`, `Email & Collaboration` -> `1`, `All` -> `5`), and `SearchModal` results for `Mailora`.
   - Inspect `/mailora-runner/` and an inner page (`/mailora-runner/getting-started/installation/`) to confirm docs layout, sidebar navigation, CTA link (`Get License`), rendered SVG logo, and `0` console errors/warnings.
4. **Update durable log:**
   - Update this note with final verification results and append a dated entry to `project/CHANGELOG.md`.

## Progress & Results

- Completed forensic audit of `https://github.com/vibdocs/Mailora_Runner.git` (commit `7499f07`, `main`): `.vibtools/docs.config.json` 100% compliant with frozen schema (`schemaVersion: 1`, `docsType: "users"`, `slug: "mailora-runner"`, `version: "1.1.13"`, `logoPath: ".vibtools/icon.svg"`), `19/19` docs files with valid frontmatter/H1/relative links, `0` secrets/leftovers/broken links; noted 3 non-blocking advisories (`accentColor: "#D91111"` red vs blue SVG icon, 1 `mermaid` fenced code block in `docs/index.md` rendered as code, third-party `dl.ha4k.in` dependency host in `.vibtools/apps/app.config.json`).
- Registered `https://github.com/vibdocs/Mailora_Runner.git` in `config/projects.json` via `npm run add-project -- --url https://github.com/vibdocs/Mailora_Runner.git`.
- Synced `mailora-runner` (`19` pages, `public/logos/mailora-runner.svg`, `v1.1.13`, `Desktop Apps`, CTA `Get License -> https://vib.tools/`).
- Verified `npm test` (`35/35` pass), `lint_applet` (`tsc --noEmit`), `compile_applet`, and `STRICT_SYNC=1 npm run verify` (`107` HTML files, `16` required assets, `5` projects, `105` Pagefind pages, `0` broken internal links).
- Verified live in Playwright Chromium (`1440x900`): `/` shows `5` projects with `Mailora Runner` (`v1.1.13`, SVG logo rendered, `0` broken images, `overflow: false`), CategoryTabs (`Desktop Apps: 4`, `Email & Collaboration: 1`, `All: 5`), SearchModal `"Mailora"` (`60` result/sub-result links targeting `/mailora-runner/`), `/mailora-runner/` (`Mailora Runner | Vib Tools`, `Get License` CTA, `5` sidebar groups), `/mailora-runner/getting-started/installation/`, and `0` console errors/warnings.
