# Changelog

All notable changes to `@meddleware/access-gate-ui` are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versioning follows
[Semantic Versioning](https://semver.org/). Before 0.2.0, breaking changes ship as patch releases.
Releases before 0.1.37 are recorded in the git history only.

## [Unreleased]

- CI: the green-CI read is pinned to the web-foundation commit that refuses a tag on a commit that is not on main, even when the CI fallback would pass (workspace FU-0361).
- Dependencies: an override gives postcss-html (stylelint's HTML/Vue syntax, development only) htmlparser2 ^12, so domutils is 4.1.2 and the high advisories of 2026-12-24 no longer fail the audit.

## [0.1.60] - 2026-12-20

### Added

- The footer shows the app version, the network and the on-chain package version (from the generated deployment record of `@meddleware/access-gate-client`).
- A new pass starts with the Kopimi placeholder name and description (paraphrased, not a licence); the fields stay editable.

### Changed

- Platform packages moved to their latest releases (`@meddleware/access-gate-client` 0.0.20, `@meddleware/ui` 0.1.52, `@meddleware/design-tokens` 0.1.19, `@meddleware/web-utils` 0.0.10, `@meddleware/frontend-config` 0.0.24, `@meddleware/wallet-adapter` 0.0.29).
- A release reads the green CI result of the tagged commit instead of running the CI again, and GitHub no longer pushes to the private registry. CI cancels superseded runs and skips docs-only pushes.

## [0.1.59] - 2026-12-19

### Changed

- Published from the GitHub organisation `meddleware-hq`: the repository moved, so the release signature, provenance and registry namespace follow. No code change.

## [0.1.58] - 2026-12-17

### Changed
- The runtime image moves to static-server 0.1.16 (Go 1.26.12): the 0.1.14 base carried five fixable HIGH stdlib advisories (CVE-2026-97044, -97047, -97048, -97049, -97053) that failed the release scan of the previous version. The previous tag of this app was published to the registries without its signature and is not deployed.

## [0.1.57] - 2026-12-17

### Added
- Each gate card has "Download gate settings (JSON)" (FU-0186): the gate's on-chain configuration (price, recipient, uses, soulbound, pause and freeze state, the pass's default look, policy, locked commission) in a documented, versioned file (`meddleware.access-gate-settings/1`, published at meddleware.dev/schemas), with every u64 exact. Public chain state only; built when pressed, nothing stored or sent. An e2e downloads and reads it.

## [0.1.56] - 2026-12-10

- Moves to the republished testnet packages (`@meddleware/access-gate-client` 0.0.17, `@meddleware/sealed-storage-client` 0.0.30, FU-0244), `@meddleware/frontend-config` 0.0.21 with the documentation lint on, and Playwright 1.66 (FU-0152); the CI font step no longer needs python3.

## [0.1.55] - 2026-12-10

- The gate settings button says it applies to **new** passes ("New passes: keep spent passes as receipts" / "New passes: remove when their credits reach zero"): from `access_gate` 0.0.15 each pass keeps the auto-burn setting it was minted with. Released with the mainnet record wave.

## [0.1.54] - 2026-12-05

### Added
- The footer carries the trading disclosure a company's website must show ("Meddleware is a trading name of Meddleware Ltd, registered in
  England and Wales, company no. 17599393. Registered office: …" and a contact address), from `AppToolShell` in `@meddleware/ui` 0.1.49.

### Changed
- `@meddleware/ui` ^0.1.49 and `@meddleware/design-tokens` ^0.1.16.

## [0.1.53] - 2026-11-27

- Documentation pass (workspace documentation standard): every file has a header and line-level comments, every declaration a doc comment; `CONTRIBUTING.md` is new. The files synced from `@meddleware/frontend-config` now carry that package's commented templates (`npx mw-sync --write`). The npm-publish workflow's "not configured" warning had a garbled word ("--provenanceing") and now reads "npm publishing is not configured". The built bundle is unchanged apart from one header comment in `index.html`.

## [0.1.52] - 2026-11-20

- Wording (copy standard, 2026-11-20): a pass is called a pass, not an NFT (the create form and the settings: Pass name, Pass image URL, Pass description, "Soulbound (passes cannot be transferred)", "Remove a pass when its credits reach zero"), and the platform fee, not the commission. New page description.
- CI: `HOME=/root` is set on the browser-test command only, not the whole job, so the runner no longer warns that it cannot read
  `/root/.docker/config.json`.
- `overrides.chrome-launcher: ^1.2.3`: Lighthouse CI (`@lhci/cli` 0.16.1, the newest) still asks for chrome-launcher 0.13, which pulls
  the deprecated `rimraf` 3, `glob` 7 and `inflight`; 1.2.3 drops them and Lighthouse CI runs unchanged (checked locally). Remove the
  override when `@lhci/cli` moves to chrome-launcher 1.

## [0.1.51] - 2026-11-19

- **Security:** the image is built on static-server 0.1.13 (Go 1.26.11), which fixes CVE-2026-97054 (HIGH, `net/http`) found in
  the 0.1.12 server by the release scan.

## [0.1.50] - 2026-11-19

- Shared packages for the storage rule (D134): nothing is stored before the visitor acts (`@meddleware/ui` remembers the colour
  mode only when asked, `wallet-adapter` keeps a chosen network for the tab only, the docs theme stores no colour mode, expired upload
  records are swept); `e2e/storage.spec.ts` checks it on every build.

## [0.1.49] - 2026-11-12

### Changed

- The header shows the company mark (the Kopimi "K") beside the tool name (`@meddleware/ui` 0.1.41 `AppToolShell`).
- The favicon set (SVG, ICO, Apple touch icon, 192 and 512 icons, web manifest named "Access Gate") now comes from `@meddleware/frontend-config` 0.0.8 (`meddlewareApp({ name })`); the app's own `public/favicon.svg` and its icon link tag are removed.
- Dependencies: `@meddleware/ui` ^0.1.41, `@meddleware/frontend-config` ^0.0.8, `@meddleware/web-utils` ^0.0.4.
- CI and release workflows set `DO_NOT_TRACK=1`.

### Added

- Tests: the header shows the mark; sources and the production build name no third-party font, CDN or tracker, ship no font files and carry the brand icon set (run over `dist/` in CI after the build).

## [0.1.48] - 2026-11-07

### Changed

- The page title and description say "Access Gate" and "Meddleware" (they said "Access Gate Operator" and "MeddleWare" and called the page an operator console); the package description no longer says "operator".
- Where gates are not available (a network without a recorded deployment) the notice says so in plain words instead of naming the `access_gate` contract; a build whose gate rules the contract would refuse tells a person that creating gates is unavailable, and writes the technical cause to the console only.
- The settings of a gate are a list (one item per setting) instead of loose `div` rows.
- The standalone page is the shared `AppToolShell` of `@meddleware/ui` ^0.1.40; the network comes from `selectBuiltNetwork` and `useNetwork().explorerNetwork` of `@meddleware/wallet-adapter` ^0.0.22, so the peer range is now `>=0.0.22 <0.2.0` (the dashboard needs `^0.0.22`). `AccessGateView` is exported unchanged.
- Internal: Vite, Vitest and TypeScript configuration come from `@meddleware/frontend-config` ^0.0.7 (`meddlewareApp`, `vueTestConfig`, the `vue-app` tsconfig base); the audit gate and the licence notices run its `mw-audit-gate` and `mw-third-party-licenses` (the local copies are deleted); `mw-sync --check` and an inline-script check against the Content-Security-Policy (`check:csp`, also in the Dockerfile) run in CI; `@meddleware/web-utils` ^0.0.3.
- Tests for the shell, the settings list, the plain-language configuration notice and the wording of every template.

## [0.1.47] - 2026-11-06

### Changed

- Takes `@meddleware/ui` ^0.1.39 (the tab list items use `role="none"`) and the Dependabot merges of 2026-11-06: image bases `static-server` 0.1.12 and a refreshed `node` build image, and newer dev tools.

## [0.1.46] - 2026-11-06

### Changed

- Image base `static-server` 0.1.12 and the dev tools of the Dependabot groups merged on 2026-11-06.
- `CreateGateForm` reads the deployment's gate policy through computeds, so the template type-checks the same under every `vue-tsc` (3.3.14 treats a bare imported binding in a template as a possible ref).

## [0.1.45] - 2026-11-05

### Security

- CI and the image build scan the production bundle for the e2e harness (`check-prod-bundle` from `@meddleware/frontend-config`), CI proves a production build with `VITE_E2E=1` is refused, and `src/e2e*.ts` is no longer in the published package.

### Changed

- Dependency alignment: `@meddleware/ui` ^0.1.38 (form-field edge contrast, sticky-offset and focus-not-obscured fixes), `@meddleware/design-tokens` ^0.1.13, `@meddleware/web-utils` ^0.0.2 and `@meddleware/frontend-config` ^0.0.2 (the shared sweep now also checks that focus is not hidden behind fixed content).

## [0.1.44] - 2026-10-31

- Tool wallet factory, ui fields and cards, accessibility gates

## [0.1.43] - 2026-10-30

- Dependency updates (minor and patch groups) and workflow action bumps. No source change.

## [0.1.42] - 2026-10-30

- Point the developer-docs and indexer links at the machine zone (ADR-0005); current @meddleware packages.

## [0.1.41] - 2026-10-24

### Changed

- Ships its own `robots.txt` (Content Signals `search=yes, ai-input=yes`) and `llms.txt` instead of static-server's defaults.

## [0.1.40] - 2026-10-24

### Fixed

- The "Add unlockable content" link opens `sui-sealed-storage.meddleware.co.uk`; the old `sui-seal.` host was removed with the rename (ADR-0003).

## [0.1.39] - 2026-10-22

### Changed

- Image base: static-server 0.1.11 (Go 1.26.10 standard library, CVE-2026-111943, so the scan-before-sign gate passes)

## [0.1.38] - 2026-10-20

### Changed

- **Image build: native, no QEMU.** The build stage is `FROM --platform=$BUILDPLATFORM node:…-slim`: the
  output is architecture-independent static files, so the release no longer emulates arm64 and
  `docker-publish.yml` no longer has the `docker/setup-qemu-action` step (a privileged binfmt step). The
  runtime stage still starts from the multi-arch static-server image and only receives `COPY`.
  Proof (rootless podman): the 0.1.37 sources with only this Dockerfile change give a served tree (`/app/public`, the lockfile and `THIRD_PARTY_LICENSES`) with the same
  SHA-256 as the published 0.1.37 image (`sha256:712a7ee4…`), for every file of the amd64 image,
  and for every file the build stage produces in the arm64 image (the static-server binary comes from the base
  image, which rootless podman 4.9 resolves to the host architecture for the final stage; BuildKit does not).
  No file differs.
- Also ships what merged since 0.1.37: the Node 26 build baseline (`node:26-slim`, `@types/node`), the
  static-server 0.1.9 base image, and the dependency updates in `package-lock.json`.

## [0.1.37] - 2026-10-18

### Added

- The configured gate policy is validated with the client's `validateGatePolicy` when the view mounts. An
  invalid `VITE_GATE_*` combination (pause blocks decryption or access without freeze-requires-unpaused,
  `E_POLICY_COMBINATION`) shows a configuration error, disables Create and builds no transaction, instead of
  a create that aborts in the wallet (audit F12). `config.ts` exports `gatePolicyError` and `GATE_POLICY_ERROR`.
- Tests: `config.test.ts` (policy rule, abort messages for codes 15 and 16), `create-gate-form.test.ts`,
  `design-tokens-used.test.ts` (custom properties exist; `--warning` is never a text colour, F14) and
  `env-example.test.ts` (every `VITE_*` the code reads is in `.env.example` and the Dockerfile, F15).

### Changed

- Dependencies: `@meddleware/access-gate-client` ^0.0.9 (abort codes 15 and 16 in `abortMessage`),
  `@meddleware/design-tokens` ^0.1.10, `@mysten/sui` ^2.36.0, `@mysten/wallet-standard` ^0.21.34.
- Image base: static-server 0.1.8 (`sha256:e32cf42b…4000`).
- `npm-publish.yml` `verify` calls `node-ci.yml` (type-check, all linters, tests, build, licences), as the
  image release does (audit F19).
- `README.md` and `.env.example` document the policy dependency and list `VITE_NETWORK`.

### Fixed

- The warning badge on a gate card is drawn in `--warning-text` (4.86:1 on the light canvas), not the
  `--warning` fill (2.0:1) (audit F14).
