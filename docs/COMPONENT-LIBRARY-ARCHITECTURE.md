# React component library architecture

Status: repository implementation established for the private React + TypeScript
library, bounded component set, application patterns and live catalogue mounts;
design approval, external consumer integration, package ownership and release
governance remain pending.
Scope: architecture, evidence boundaries and roadmap for the reusable library
and its integrated catalogue preview. Implementation does not approve theme
values, establish production readiness or authorize external publication.

## 1. Recommendation

Keep one design system with two separately specified theme proposals. Maintain
the bounded React + TypeScript adapter that realizes the existing
framework-neutral component contracts, and keep the catalogue in this
repository as the library's integrated documentation and preview surface. The
catalogue should render the library's exported components rather than parallel
visual mocks.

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

The repository began as a static catalogue and now includes:

- The preserved catalogue structure at `index.html`, styled by `styles.css`
  and controlled by `main.js`, plus a Vite React application build serving the
  integrated catalogue at `/` and `/design-system`. The catalogue remains a
  single page without a router dependency.
- Canonical editable token source in `tokens.css`; generated theme exports in
  `themes/`; a separate generated application-preview adapter.
- Two official theme proposals, `carlsberg-group` and `aid-modern`. Existing
  values and semantic mappings are not design-approved. Legacy exports and
  selectors are compatibility-sensitive.
- A framework-neutral component contract and a private React + TypeScript
  library exposing Button, Input, Search, Select, Badge, Card, Dialog and
  Table, plus PageHeader, KpiPanel, FilterBar, FormLayout, DataTablePattern,
  ConfirmationDialog and EmptyState.
- Vite library and catalogue builds, a public entry point, generated type
  declarations, explicit CSS/theme subpath exports, consumer API type examples,
  component and repository tests, and theme/token generator checks.
- A live catalogue that mounts the public library components and patterns for
  implemented entries while retaining static specimens and legacy views.
- No external application integration, packed-consumer release pilot,
  publication workflow, or approved package ownership/release policy.

The `/design-system` preview is hosted by this repository's integrated
catalogue. Any CoE Portfolio Hub route or other external consumer remains a
separate, explicitly authorized integration; this architecture does not change
those applications or treat a local path alias as package distribution.

## 3. Current structure and incremental destination

Keep existing paths and token ownership during migration. The package and
catalogue source now live beside the existing catalogue; retire old files only
in a separate compatibility-reviewed step.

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
│   ├── index.ts                       # public component and pattern exports
│   ├── components/                    # bounded React primitives
│   ├── patterns/                      # application-level compositions
│   ├── styles/
│   │   └── components.css             # namespaced component recipes
│   └── catalogue/
│       └── main.tsx                   # public exports mounted in catalogue
├── tokens.css                         # existing canonical token source
├── themes/                            # existing generated and reference files
├── docs/
├── scripts/
└── tests/
```

The catalogue is the documentation interface of the same repository and build,
not a separately scaffolded demo or validation application. Vite serves the
single-page catalogue at `/design-system`; no router dependency is justified.
The existing root catalogue, hierarchy, anchors, theme controls and
source/status metadata remain in place. Implemented entries mount public
components and patterns; other specimens remain illustrative. Do not move or
regenerate `tokens.css` as part of library work.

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

The implemented library is bounded to its current exported components and
patterns. It does not include a standalone Link or Navigation component, and
existing implementations do not satisfy every behavior in the framework-
neutral registry. Additional components and behavior must follow their
interaction and accessibility acceptance criteria rather than being inferred
from static specimens.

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

Replace applicable component specimens with the corresponding exported
component as implementation and validation allow. Implemented core and
application-pattern entries now mount their public exports; other specimens
remain illustrative. Keep each catalogue entry as the source-traceable
description of purpose, variants, theme coverage, token dependencies, usage
guidance, limitations and validation. Link or render examples from the same
public API consumers use. Do not maintain a second, conflicting component
contract in catalogue-only code.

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

The integrated catalogue provides the following for implemented entries;
coverage of remaining specimens and behaviors is still incremental:

- The existing navigation and stable anchors.
- A selector for the two official theme proposals that updates only theme
  attributes and styling.
- Live variants and representative states from the actual library exports.
- Concise TypeScript usage examples and links to the full component contract.
- Source, token, lifecycle, validation and limitations metadata.
- Responsive examples without inventing official breakpoints.

Keep the root catalogue and its existing content usable alongside the
integrated mounts; parity does not mean every specimen is a library component.
Do not create a second validation application. External application routes are
consumer references, not the catalogue's source of truth; do not modify them
without explicit authorization.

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

The private package currently exposes this surface (the approved distribution
name, owner and registry remain pending):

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

The private package manifest currently declares `react` and `react-dom` as
peer dependencies (`>=18 <20`), with corresponding type packages available
for development and tests. Bounded smoke checks cover React 18.3.1 and 19.2.0;
this is not evidence for every version in the declared range or an approved
support policy. Confirm the minimum and maximum React versions and test them
before publishing a support promise. Avoid imposing an external application's
TanStack, Tailwind, Radix or portfolio dependencies on every library consumer.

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
- **React compatibility:** the manifest declares `>=18 <20`; bounded smoke
  checks cover React 18.3.1 and 19.2.0. The full peer range and official
  support policy remain unverified.
- **Font and asset rights:** Montserrat is required by the current direction,
  but package-owned font distribution and brand asset rights are not
  established.
- **Complex widgets:** Select and Dialog implementations exist, but their
  presence and current tests do not prove complete keyboard, focus, portal or
  assistive-technology behavior. Navigation remains a specimen. Complete
  component-specific acceptance tests are still required.
- **Source/approval gaps:** Malty 3.0 values and theme mappings remain pending.
  The component build must not convert observations or legacy values into
  approved standards.

## 10. Incremental implementation roadmap

The original implementation sequence is retained below with current status
and bounded repository evidence. Completion of a repository phase does not
resolve design, accessibility, governance, external-consumer or release
decisions.

| Phase | Scope | Status and exit evidence |
| --- | --- | --- |
| 8A. Confirm package contract | Decide package owner/name, registry, React support policy, CSS export model, theme/mode combinations and release status | **Partial.** A private package manifest, ESM entry, CSS/theme exports and declared React peer range exist. Registry/owner, support policy, approved CSS contract, theme/mode policy and release status remain undecided. |
| 8B. Scaffold build | Add TypeScript/Vite package and integrated catalogue build while retaining root catalogue and current generators | **Implemented in-repository.** Library and catalogue builds, declaration generation and consumer API type-check are configured; build and repository tests plus token/theme-preview generator checks pass. |
| 8C. Theme bridge | Package existing canonical/generated theme CSS as explicit exports; document consumer setup without changing values | **Implemented in-repository.** Canonical token and two official theme CSS subpaths are exported and documented; browser smoke checks confirmed both themes update computed styling. Packed-artifact consumer imports remain part of the external release pilot. |
| 8D. First React primitives | Implement Button, Link, TextInput/FormField and focus behavior from existing contracts | **Partial.** Button and Input, with namespaced token-backed styling, public types and component tests, are implemented. No separate Link component exists; complete focus/accessibility acceptance and approved visual recipes remain pending. |
| 8E. Remaining core components | Implement approved Select, Navigation, Table, Card, Badge and Dialog contracts in dependency order | **Implemented to bounded repository scope.** Search, Select, Table, Card, Badge and Dialog are exported and tested; seven application-level patterns are also implemented. Navigation and a standalone Link remain specimens/contracts, and component implementations are not design-approved or fully accessibility-validated. |
| 8F. Live catalogue migration | Replace static specimens incrementally with actual exports while preserving hierarchy, IDs, sources and lifecycle labels | **Implemented for the named library entries.** Existing catalogue navigation and stable sections remain; public components and patterns mount in the integrated catalogue. Other specimens remain static, and the root catalogue has not been retired. Build, catalogue coverage tests and bounded browser checks provide repository evidence. |
| 8G. Consumer and release pilot | Consume a packed version in an authorized React application, resolve peer/asset/CSS issues, publish a versioned prerelease | **Pending.** No external application has been migrated, no packed-artifact consumer pilot or publication has been performed, and release governance remains unresolved. |

Before extending 8D/8E, record unresolved token/component roles in the
existing pending-decision register. Do not make design approval a side effect
of implementation. External consumer integration is separate from this
repository's integrated catalogue and requires the consumer owner's
authorization.

## 11. Decisions to resolve

1. Who owns the package name and release permissions; which internal npm
   registry is approved?
2. Which React versions and TypeScript declaration targets are officially
   supported? The manifest's `>=18 <20` peer range and bounded checks of
   React 18.3.1 and 19.2.0 do not by themselves settle this policy.
3. Is the initial API a proposal prerelease or a design-approved production
   contract?
4. Which exact theme/mode combinations may the first release expose?
5. Which accessibility target, browser/assistive-technology matrix and
   approval owners gate component release?
6. What CSS selector prefix, import order and consumer override policy are
   approved?
7. What authority governs font files and any Carlsberg brand assets?
8. Which external application, if any, is authorized as the first consumer
   pilot, and when is that separate integration approved?

Until resolved, keep existing tokens, theme proposals, source references,
catalogue IDs, lifecycle labels and framework-neutral component contracts
unchanged.
