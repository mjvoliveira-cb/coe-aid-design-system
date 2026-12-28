# React component library architecture

Status: proposed; no React component library or build system is implemented
Scope: target architecture and roadmap for a reusable React + TypeScript
library and its integrated catalogue preview. This document does not approve
theme values, implement components, or change the current catalogue.

## 1. Recommendation

Keep one design system with two separately specified theme proposals. Add a
React + TypeScript adapter that realizes the existing framework-neutral
component contracts, and keep the catalogue in this repository as the library's
integrated documentation and preview surface. The catalogue should render the
library's exported components rather than parallel visual mocks.

Use Vite for both the catalogue application and library build, TypeScript for
the public API and declaration files, and plain namespaced CSS for component
recipes. Keep React and React DOM as peer dependencies. Do not add Tailwind,
Radix, Ant Design, or another runtime UI framework to the library without a
specific component requirement and an approved dependency decision.

This is a framework adapter, not a replacement for the existing component
contract. Shared anatomy, interaction, accessibility and behavior remain
defined in [`COMPONENT-ARCHITECTURE.md`](./COMPONENT-ARCHITECTURE.md); React
types and implementation details belong to the adapter.

## 2. Repository evidence and current state

The standalone repository currently has:

- A static single-page catalogue at `index.html`, styled by `styles.css` and
  controlled by `main.js`. It is served from the repository root and has no
  application router or `/design-system` route.
- Canonical editable token source in `tokens.css`; generated theme exports in
  `themes/`; a separate generated application-preview adapter.
- Two official theme proposals, `carlsberg-group` and `aid-modern`. Existing
  values and semantic mappings are not design-approved. Legacy exports and
  selectors are compatibility-sensitive.
- A framework-neutral component architecture and catalogue entries that
  describe proposals and bounded specimens, not production components.
- Node-based catalogue/token tests and token/theme-preview generation checks.
- No `package.json`, React or TypeScript source, Vite configuration, package
  exports, component tests, browser test suite, or package release workflow.

The tracked CoE Portfolio Hub reference does not currently contain the
`/design-system` route. A separate, modified feature worktree under the Hub's
temporary directory does contain a showcase route, but it aliases an adjacent
CarlShare source directory by absolute local path. That worktree is not a
portable library integration and was not modified. The design-system
repository's future preview route should therefore be hosted by its own
integrated catalogue application. Replacing the Hub route's local alias with
the published library would be a separate, explicitly authorized consumer
integration; this proposal does not change the Hub.

## 3. Target structure

Keep existing paths and token ownership during migration. Add the package and
catalogue source beside the existing catalogue, then retire old files only in a
separate compatibility-reviewed step.

```text
.
├── package.json
├── package-lock.json
├── index.html                         # catalogue application entry
├── vite.config.ts                     # catalogue development/build
├── vite.library.config.ts             # library build
├── tsconfig.json
├── tsconfig.library.json              # declaration output
├── src/
│   ├── index.ts                       # supported public exports
│   ├── components/
│   │   ├── Button/
│   │   ├── TextInput/
│   │   └── ...
│   ├── styles/
│   │   └── components.css             # namespaced component recipes
│   └── catalogue/
│       ├── main.tsx
│       ├── routes/
│       │   └── design-system.tsx      # integrated /design-system preview
│       └── entries/                   # catalogue metadata/specimen composition
├── tokens.css                         # existing canonical token source
├── themes/                            # existing generated and reference files
├── docs/
├── scripts/
└── tests/
```

The catalogue is the documentation interface of the same repository and build,
not a separately scaffolded demo or validation application. Vite's SPA
fallback can serve the integrated catalogue at `/design-system`; no router
dependency is justified while it is a single-page catalogue. Retain the
current static catalogue as a working fallback until the React preview has
equivalent sections, stable anchors, theme controls and source/status
metadata. Do not move or regenerate `tokens.css` as part of the initial
scaffold.

The listed source paths are a target, not a mandate to move current files in
one change. Preserve existing root catalogue and generated-file paths until
the corresponding migration is tested and compatibility is explicitly
reviewed.

## 4. Library API and component implementation

### Public API

- Export supported components and their public prop types by stable named
  exports from one package entry point. Keep internal helpers and file layout
  private; consumers should not import deep source paths.
- Use TypeScript types that reflect the documented component contract. Where
  appropriate, preserve native element semantics and attributes rather than
  creating parallel behavior. Define ref, controlled/uncontrolled, event and
  polymorphic-element behavior explicitly for each component before exposing
  it.
- Keep variants and size roles bounded by the approved component specification.
  Do not expose arbitrary styling hooks that let consumers bypass semantic
  roles or recreate an unreviewed theme.
- Ship component styles separately from tokens so applications opt into each
  layer. Document the required import order and theme root.

### Component boundary

Implement components incrementally from the existing registry in
`COMPONENT-ARCHITECTURE.md`. Prefer native HTML semantics for buttons, links,
inputs and selects where they meet the required behavior. A custom composite
widget must implement one complete documented interaction pattern, including
keyboard behavior, focus management and portal theme propagation.

React components must not own application routing, persistence, authorization,
business workflow or data-fetching policy. Theme switching must only change
appearance. Component behavior, state meaning and accessible relationships
remain the same in both themes.

The first implementation slice should be a small, useful primitive set
(Button, Link, TextInput/FormField and the shared focus treatment). More
complex Select, Dialog, Navigation and Table work should follow their
respective interaction and accessibility acceptance criteria rather than
being inferred from current static specimens.

### CSS isolation

Use namespaced component selectors and semantic token roles. Do not copy
catalogue shell CSS or application-wide Tailwind rules into the package.
Component selectors should avoid leaking global element styling into host
applications. Any portal-rendered content must receive the same theme scope
or explicit theme context as its trigger.

Do not introduce new visual values merely to complete the package. Existing
token values, mode mappings, measurements and specimens retain their current
evidence and approval status. If a component needs an unmapped role, record it
as a token/specification gap instead of silently adding a value.

## 5. Token and theme integration

`tokens.css` remains the canonical, framework-independent token source.
Existing generated exports remain outputs of
`scripts/generate-theme-tokens.cjs`; do not hand-edit generated theme CSS or
create duplicate token maps in TypeScript. Component CSS consumes semantic
roles, not theme palette primitives or application-specific aliases.

Consumers select a theme on the document or a scoped application container:

```html
<html data-theme="aid-modern" data-mode="light">
```

The only official theme IDs remain `carlsberg-group` and `aid-modern`.
Compatibility aliases and historical/application-reference previews remain
available according to the current architecture; they are not additional
official themes. Theme attributes and token CSS control appearance. They do
not select component behavior or require a library-owned theme switcher.

Expose theme token CSS and component CSS as separately documented package
assets, with explicit package subpath exports. Preserve the generated theme
files and current selector compatibility. Do not infer that both themes
support the same modes: Group currently has a light compatibility mapping;
AiD Modern retains current light/dark behavior, with mode policy still
unapproved. The preview must expose only the combinations supported by the
current contract and clearly label their proposal status.

Montserrat remains the required family. The package should not bundle font
files or assert weight, glyph, licensing or hosting coverage; consuming
applications provide approved assets and fallbacks under their licensing
strategy.

## 6. Catalogue and `/design-system` preview

Evolve the existing catalogue in place, preserving its hierarchy,
stable anchors, entry IDs and lifecycle metadata:

1. Foundations
2. Components
3. Patterns
4. Adoption and sources

Replace each visual component specimen with the corresponding exported
component as that component is implemented. Keep the catalogue entry as the
source-traceable description of purpose, variants, theme coverage, token
dependencies, usage guidance, limitations and validation. Link or render
examples from the same public API consumers use. Do not maintain a second,
conflicting component contract in catalogue-only code.

Preserve these lifecycle values and meanings exactly:

- `implemented-validated`: implementation exists and passed the validation
  checks recorded on the entry; it does not imply design approval or
  production readiness.
- `proposed`: documented or demonstrated, with approval or broader validation
  still outstanding.
- `pending`: evidence, decisions, implementation or a validation plan is
  incomplete.

Keep token provenance statuses (for example `verified-observation`,
`proposed`, `legacy-unapproved` and `pending`) separate from catalogue
lifecycle metadata. A successful test, live specimen or rendered theme is not
design approval, accessibility conformance, contrast compliance or
production readiness. Record bounded validation evidence on each entry.

The integrated catalogue should provide:

- The existing navigation and stable anchors.
- A selector for the two official theme proposals that updates only theme
  attributes and styling.
- Live variants and representative states from the actual library exports.
- Concise TypeScript usage examples and links to the full component contract.
- Source, token, lifecycle, validation and limitations metadata.
- Responsive examples without inventing official breakpoints.

Keep the plain root catalogue usable until the integrated page has parity.
Do not create a second validation application. The separate CoE Hub route is
an external consumer reference, not the catalogue's source of truth; do not
modify it in this architecture step.

## 7. Build, packaging and distribution

### Build recommendation

Use Vite library mode for the distributable package and a regular Vite
application build for the integrated catalogue. Keep both build targets in
this repository and have the catalogue import library source through normal
package workspace resolution, not an absolute machine-specific alias.
Generate declaration files with TypeScript's declaration emit. Avoid an
additional bundler or declaration plugin unless the native Vite + TypeScript
build proves insufficient.

Start with ESM output, since the inspected consumer is a modern Vite/React
application. Add CommonJS only if a named consumer requires it. Validate
package contents and CSS/assets through `npm pack --dry-run` and an isolated
consumer smoke test before publishing.

### Package contract

Proposed package export surface (the package name and registry remain pending):

```text
<package>                 React components and public types
<package>/styles.css      namespaced component recipes
<package>/tokens.css      canonical shared and theme token contract
<package>/themes/aid-modern.css
<package>/themes/carlsberg-group.css
```

Use an explicit `exports` map with ESM and declaration targets. Do not export
private source files, catalogue modules, application snapshots, or generated
assets accidentally. Keep CSS and theme files present in the packed artifact
and document imports in consumer setup guidance.

Declare `react` and `react-dom` as peer dependencies, with corresponding type
packages available for development and tests. The Hub reference currently
uses React 19.2.0; treat that as one observed consumer, not proof of the full
supported range. Confirm the minimum and maximum React versions and test them
before publishing a support promise. Avoid imposing the Hub's TanStack,
Tailwind, Radix or portfolio dependencies on every library consumer.

### Distribution and versioning

Prefer a private npm-compatible registry supported by the owning Carlsberg
organization. GitHub Packages is a reasonable first option if package
permissions, CI publishing and consumer authentication are confirmed. If that
infrastructure is unavailable, use the approved internal npm registry; do not
make an adjacent local directory, absolute alias or unversioned Git branch the
distribution contract.

Use semantic versioning and release notes for public component, token,
selector and CSS changes. Keep an early package in `0.x` while its API and
theme mappings remain proposals. A `1.0`/stable API requires named owners,
approved support policy, compatibility rules and an evidence-backed component
release gate. Preserve legacy CSS exports and IDs until usage and migration
plans authorize deprecation.

Package name/scope, registry, maintainer, release automation, API stability
policy, React support range and theme/mode approval are unresolved decisions;
this proposal does not silently decide them.

## 8. Testing and validation

Retain the current generation checks and Node test suite as regression gates.
Extend validation by layer:

| Layer | Proposed validation |
| --- | --- |
| Public API | TypeScript declaration build; consumer type-check against documented imports; package export-map and packed-file checks |
| Components | Focused unit tests with Vitest, React Testing Library and jsdom; test semantic output, native attributes, state transitions and event behavior |
| Interaction | Keyboard and focus tests for custom widgets; disabled/busy/invalid behavior; dialog dismissal and focus return; portal and nested-theme behavior |
| Themes | Render each supported theme/mode combination and verify computed semantic-token usage; confirm theme switching changes styles only |
| Catalogue | Stable IDs and anchors, status/source metadata, official-theme selector options, live exported component usage, and no production-ready claims without evidence |
| Browser | Narrow viewport, zoom/reflow, long content, overlay positioning and both official themes in a real browser |
| Accessibility | Automated checks as defect detectors plus manual keyboard/screen-reader review against the approved target; report exact tested scope and do not claim conformance from tooling alone |
| Release | Clean build, package dry run, dependency audit, and an isolated consumer install/build using the packed artifact |

Axe or screenshot comparison can supplement these checks after baselines and
approved role pairs exist; neither establishes accessibility or design
approval. Contrast testing requires approved foreground/background pairs and
actual states. Record browser, platform, theme/mode, package revision and
known limitations for release evidence.

The Hub may become a real consumer smoke-test target only in a separately
authorized integration task. That task should install the built/published
package, remove the local absolute alias, preserve the Hub's normal theme and
application routes, and validate that the `/design-system` route is isolated.
No Hub files are changed by this proposal.

## 9. Compatibility and risks

- **Unapproved tokens:** packaging current values can make proposals easier to
  reuse, but does not approve them. Package and catalogue documentation must
  keep that distinction visible.
- **Legacy selector compatibility:** `carlsberg-group` currently overlaps
  legacy behavior. Preserve generated outputs and aliases until an approved
  version boundary and migration plan exist.
- **Mode ambiguity:** current theme previews do not establish a shared
  light/dark policy. Keep mode independent from theme and test only declared
  combinations.
- **CSS collisions:** consumers have their own global styles and token names.
  Namespace component selectors and test against a host stylesheet; avoid
  global resets and unscoped element rules.
- **React compatibility:** the Hub's observed React version is not a support
  matrix. Peer range and declaration compatibility need explicit tests.
- **Current showcase portability:** the temporary Hub route's absolute
  CarlShare Vite alias is machine-specific and must not be copied into this
  repository's library or catalog build.
- **Font and asset rights:** Montserrat is required by the current direction,
  but package-owned font distribution and brand asset rights are not
  established.
- **Complex widgets:** select, dialog and navigation specimens do not prove
  complete keyboard, focus, portal or assistive-technology behavior. Gate
  implementation on component-specific acceptance tests.
- **Source/approval gaps:** Malty 3.0 values and theme mappings remain pending.
  The component build must not convert observations or legacy values into
  approved standards.

## 10. Incremental implementation roadmap

This sequence is proposed for approval; no step below is implemented by this
document.

| Phase | Scope | Exit evidence |
| --- | --- | --- |
| 8A. Confirm package contract | Decide package owner/name, registry, React support policy, CSS export model, theme/mode combinations and release status | Recorded decisions; no source/token changes required |
| 8B. Scaffold build | Add TypeScript/Vite package and integrated catalogue build while retaining root catalogue and current generators | Clean library/catalogue builds; existing three token/catalogue checks pass |
| 8C. Theme bridge | Package existing canonical/generated theme CSS as explicit exports; document consumer setup without changing values | Packed-artifact CSS/theme imports and both official theme previews verified |
| 8D. First React primitives | Implement Button, Link, TextInput/FormField and focus behavior from existing contracts | Types, behavior tests, both-theme browser checks and entry metadata |
| 8E. Remaining core components | Implement approved Select, Navigation, Table, Card, Badge and Dialog contracts in dependency order | Component-specific interaction and responsive acceptance evidence |
| 8F. Live catalogue migration | Replace static specimens incrementally with actual exports while preserving hierarchy, IDs, sources and lifecycle labels | Catalogue coverage tests, route/browser checks, old root page retired only after parity review |
| 8G. Consumer and release pilot | Consume a packed version in an authorized React application, resolve peer/asset/CSS issues, publish a versioned prerelease | Isolated consumer build, release evidence and documented rollback |

Before 8D/8E implementation, add unresolved token/component roles to the
existing pending-decision register. Do not make design approval a side effect
of coding. A later consumer application integration is separate from this
repository's integrated catalogue and requires its owner's authorization.

## 11. Decisions to resolve

1. Who owns the package name and release permissions; which internal npm
   registry is approved?
2. Which React versions and TypeScript declaration targets are supported?
3. Is the initial API a proposal prerelease or a design-approved production
   contract?
4. Which exact theme/mode combinations may the first release expose?
5. Which accessibility target, browser/assistive-technology matrix and
   approval owners gate component release?
6. What CSS selector prefix, import order and consumer override policy are
   approved?
7. What authority governs font files and any Carlsberg brand assets?
8. Is the modified Hub feature worktree's `/design-system` route intended as
   the first external consumer, and when is a separate integration authorized?

Until resolved, keep existing tokens, theme proposals, source references,
catalogue IDs, lifecycle labels and framework-neutral component contracts
unchanged.
