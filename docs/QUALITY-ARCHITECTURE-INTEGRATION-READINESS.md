# Quality, architecture and integration readiness

Date: 2026-12-29

## 1. Executive summary

The Design System has a usable repository implementation, a private React
package scaffold, explicit CSS/token exports, generated theme files, a live
catalogue and repeatable repository checks. It is not ready for production
release or a design-approved external adoption.

The evidence supports a limited recommendation: **proceed to Step 16
packaging readiness work with conditions**, but do not publish, implement
owner-pending mappings or claim production/accessibility readiness. Step 16
should resolve the package contract and distribution prerequisites. Step 17
should add only repository- and consumer-specific integration after those
prerequisites are confirmed. Step 18 should perform external and AiD
end-to-end validation.

## 2. Scope and inspection method

Inspected repository evidence includes [package.json](../package.json),
[src/index.ts](../src/index.ts), component and pattern sources, CSS/theme
exports, tests, build configuration, README and canonical architecture/
governance documents. Validation included generator checks, `npm test`,
`npm run build`, and `npm pack --dry-run --json`.

The local AiD repository at
`/Users/mjoaooliveira/GITHUB-Local/aid` was available and was inspected.
Evidence examined includes [AGENTS.md](../../aid/AGENTS.md),
[docs/design-system.md](../../aid/docs/design-system.md),
the `@factory/ui` package and design-system capability/specification records.
No modifications were made in that repository.

Verified facts are distinguished from recommendations and assumptions.
The assessment does not use the AiD repository as evidence that the external
Design System package is already connected or approved.

## 3. Current architecture and implementation evidence

The canonical implementation is framework-neutral:

- [`tokens.css`](../tokens.css) contains foundations, semantic roles,
  theme palettes and compatibility aliases.
- [themes/](../themes/) contains generated official and compatibility exports.
- [src/components/](../src/components/) contains Button, Input, Search,
  Select, Badge, Card, Dialog and Table.
- [src/patterns/](../src/patterns/) contains seven compositions.
- [src/index.ts](../src/index.ts) provides named public exports and prop types.
- [src/styles/components.css](../src/styles/components.css) provides
  namespaced component CSS.
- [src/catalogue/main.tsx](../src/catalogue/main.tsx) mounts bounded public
  library entries beside static catalogue specimens.

The package is private at `0.1.0`. It has ESM JavaScript, declarations,
explicit CSS/theme subpath exports and React peer dependencies. A dry-run
pack lists 39 package files, including the declarations and CSS/theme assets.

The existing architecture preserves source authority and compatibility:
tokens are canonical, theme files are generated, semantic roles are
separated from theme primitives, and proposal/legacy/pending statuses are
documented. This structure is a good implementation foundation; it is not an
approval mechanism.

## 4. Engineering quality assessment

**Overall: Ready with conditions.**

### Verified strengths

- The public API has named exports and declaration output.
- Consumer API type-check coverage is configured in
  [tests/consumer-api.tsx](../tests/consumer-api.tsx).
- Component CSS is namespaced; tests confirm it does not redefine global
  element or root selectors.
- Components use native elements where practical: button, input, native
  select, table and native dialog.
- Input and Select associate labels, helper/error text and validation state.
  Search preserves its native search semantics.
- Table uses table headers and captions/empty content contracts.
- Patterns compose primitives without owning application data or business
  rules.
- Component unit tests cover 28 cases; 21 repository tests also passed.
- Library, catalogue and consumer type-check builds pass.
- Theme and app-preview generators pass their `--check` modes.
- `npm pack --dry-run` demonstrates that declarations and required CSS/theme
  assets are included.

### Genuine engineering gaps

1. **Distribution governance is unresolved.**
   The package name, registry, maintainer, publish permissions, CI release
   automation and deprecation policy are pending. No stable release contract
   exists.
2. **Peer support is bounded, not a complete policy.**
   React/React DOM are `>=18 <20`, but only React 18.3.1 and 19.2.0 smoke
   coverage are recorded. The minimum supported bundler/framework matrix is
   not approved.
3. **Consumer import behavior is only repository-typed.**
   No packed artifact has been installed into an authorized external
   application. CSS collision, theme propagation, bundler, SSR and asset
   behavior remain external-consumer evidence gaps.
4. **Component coverage is deliberately partial.**
   Standalone Link and Navigation remain missing or specimens. Select/Dialog
   behavior requires actual consumer testing, and no application shell or
   complete overlay system is claimed.
5. **Dialog implementation has an explicit native-dialog support dependency.**
   Unsupported environments receive an error. Its real focus entry, focus
   return, outside/Escape behavior and consumer integration need a complete
   browser and AT matrix.
6. **No release notes or compatibility policy are established.**
   Semantic versioning, breaking-change handling and legacy export migration
   need an owner decision before stable adoption.

These are package/validation gaps, not a reason to expand the component
catalogue. The smallest Step 16 scope is package contract, artifact and
consumer prerequisite work.

## 5. Accessibility and UI quality readiness

**Overall: Gap identified.**

### Implemented and verified in bounded scope

- Native button/input/select/table/dialog elements and visible labels.
- Unit tests for names, disabled/loading states, required fields and
  helper/error descriptions.
- Repository browser smoke concepts and narrow-viewport evidence are recorded,
  including theme selection and component mounts.
- Catalogue tests verify metadata, navigation and bounded structural behavior.

The design-system repository does not itself run a browser accessibility suite
in the current validation evidence. It has no claim of WCAG conformance.

### Implemented but not adequately verified

- Keyboard and focus behavior for Select, Dialog and custom navigation.
- Focus entry/return, Escape/outside-close policy and portal context.
- Narrow layout, zoom/reflow, forced colors and reduced motion.
- Cross-theme component states and non-colour status semantics.
- Real screen-reader behavior.
- Contrast for approved and interaction-state pairs.

### Not implemented or unknown

- An organization-approved WCAG target and conformance method.
- A supported browser and assistive-technology matrix.
- Actual consumer accessibility acceptance evidence.
- Complete accessible Link/Navigation contracts.
- Documented font/script/zoom evidence and font-asset licensing.

### Minimum acceptance criteria

Before a consumer integration is accepted:

- [ ] The owner-approved target and test matrix are recorded.
- [ ] Names, relationships and labels are verified in the actual consumer.
- [ ] Button, input, select, table and dialog keyboard/focus behavior passes
      executable tests.
- [ ] Visible focus is verified in supported themes and modes.
- [ ] Approved text/surface and interaction pairs meet the agreed contrast
      rule; low-use exceptions are explicitly approved.
- [ ] Status is not colour-only.
- [ ] Narrow viewport, zoom/reflow and reduced motion pass the agreed matrix.
- [ ] External consumer or explicit exception evidence is recorded.

These criteria do not require a new broad accessibility audit; they are the
finite release gate.

## 6. Independent library packaging readiness

**Overall: Ready with conditions.**

Evidence is sufficient to begin packaging work:

- React peer dependencies and ESM entry are declared.
- `dist/index.js`, declarations and `dist/styles.css` build successfully.
- Canonical CSS and two official theme subpaths are explicit exports.
- Legacy theme exports remain available.
- Consumer API type-check coverage exists.
- A dry-run pack includes runtime, types and CSS assets.

Conditions before independent distribution:

- Decide package name/scope and owner.
- Select an approved private registry and authentication model.
- Confirm supported React, TypeScript and bundler ranges.
- Approve an initial prerelease vs stable API policy.
- Define theme/mode exports and import order.
- Resolve CSS collision and token inheritance behavior in a real application.
- Define font and brand-asset delivery.
- Decide release automation and semantic-version compatibility.
- Perform an actual packed-artifact install and rendering pilot.

The current private manifest prevents accidental publication. This is a
governance-ready starting point, not independent-library completion.

## 7. AiD repository and agent integration readiness

**Overall: Ready with conditions, with repository-specific integration pending.**

The AiD repository is accessible and has an existing design-system of its
own. It uses `@factory/ui` with source TypeScript exports, Tailwind and
`tokens.css`; public and backend component homes are defined in
[AGENTS.md](../../aid/AGENTS.md). It also has `docs/design-system.md`,
implementation specs and a live `/design-system` route with browser/integration
tests.

Repository-specific findings:

- The AiD package is private and source-consumed, not a consumer of
  `carlsberg-aid-design-system`.
- No verified external-package dependency or canonical reference was found
  between the repositories.
- AiD agent guidance is partly expressed through `AGENTS.md`, repository
  specs and component exports. There is no evidence yet of automatic discovery
  of a versioned external Design System package.
- AiD's design guide and capability tests establish a separate existing
  system. It must not be overwritten or silently duplicated.
- The external library may only be referenced after an integration owner
  resolves ownership, versioning and canonical-source boundaries.

Minimum AiD integration prerequisites:

- Choose a canonical source and explicit compatibility boundary.
- Define how versioned external token/component artifacts are referenced.
- Add agent-readable links and usage instructions, not duplicated values.
- Preserve AiD's existing `@factory/ui` API and design requirements unless
  a migration is approved.
- Add a working consumer test that proves agent-authored UI imports/uses the
  approved package or references.
- Validate the integration in the AiD browser and build environment.

No AiD agents or implementation were modified during this assessment.

## 8. Standalone application and AI coding assistant readiness

**Overall: Gap identified.**

An independent developer has useful repository documentation and a documented
React API, but no authorized package installation, registry or external
consumer proof. The code can express components and theme IDs, while the
guidelines explain source authority and prohibit invented mappings.

Minimum capabilities for Step 17:

- Install the versioned package from an approved registry.
- Import components and CSS/token/theme subpaths.
- Apply one approved theme ID to a consumer root or scoped container.
- Use current public types and declarations.
- Follow stable usage examples and source/approval status.
- Obtain update and migration guidance.
- Access agent-readable instructions that point to versioned canonical docs,
  without copying source values.
- Prevent AI assistants from bypassing components or inventing raw style
  values through package API and repository instructions.

The existing [AI Design System Guidelines](AI-DESIGN-SYSTEM-GUIDELINES.md)
are a strong basis but still need a versioned package usage contract and
verified external-consumer examples.

## 9. Governance and design approval status

**Overall: Blocked for design approval and production release.**

Verified status:

- Canonical token structure is implemented.
- [Group](../themes/carlsberg-group/THEME.md) and
  [AiD Modern](../themes/aid-modern/THEME.md) remain proposals.
- Core colour and semantic mappings are legacy/unapproved.
- Malty 3.0 foundation, revision, linked collection, node override and
  role-pair decisions remain unresolved.
- The foundations approval and pilot authorization documents remain pending
  owner decisions.
- Accessibility targets, named owners and consumer authorization are not
  established.
- Package owner, registry and release governance remain pending.

Engineering readiness must remain separate from design approval. Component
implementation or tests do not approve tokens, themes or visual recipes.
No status in this assessment authorizes a token change or theme implementation.

## 10. Identified gaps, risks and dependencies

| Area | Status | Evidence | Risk/dependency |
| --- | --- | --- | --- |
| Component implementation quality | Ready with conditions | Component sources/tests/build | Requires external API and behavior validation |
| Repository build reproducibility | Ready | `npm test`, `npm run build` pass | PATH-dependent environment only; Node is expected in normal setup |
| Accessibility | Gap identified | Component contracts/tests; no conformance evidence | Owner target, matrix and consumer testing required |
| Independent package scaffold | Ready with conditions | Package exports, declarations, packed dry run | Registry, owner and support policy unresolved |
| External packed-artifact consumer | Gap identified | Consumer API type-check only | No installed/rendered external application evidence |
| AiD repository integration | Gap identified | AiD repository inspected; separate `@factory/ui` system | Canonical-source and versioning decision required |
| Standalone developer adoption | Gap identified | README and guidelines exist | No registry, release or external example |
| AI agent adoption | Not assessed / Gap identified | Agent instructions exist in AiD | External package discovery and validation mechanism unresolved |
| Malty/theme approval | Blocked | Reconciliation and approval records | Pinned source, role pairs and owner decisions required |
| Release governance | Blocked | Private package and architecture pending decisions | Registry, owners, support and compatibility policy |

## 11. Recommended minimum actions for Step 16

Step 16 should be limited to independent library packaging and package
contract decisions:

1. Assign package owner, registry and release permissions.
2. Approve package name/scope, `0.1.0` prerelease policy and semantic version
   and compatibility rules.
3. Confirm supported React/TypeScript/bundler matrix and publish target.
4. Define canonical CSS import order and theme/mode propagation contract.
5. Decide whether declarations and generated theme CSS remain as subpath
   exports and include font/brand assets if required.
6. Add a repeatable packed-artifact smoke script or fixture for an existing
   authorized application.
7. Document install, import, theme, override and rollback guidance.
8. Keep design token and component visual mappings unchanged until separately
   approved.

Step 16 is packaging work; it does not itself authorize design implementation,
theme approval or production release.

## 12. Recommended minimum actions for Step 17

After Step 16 prerequisites are approved:

1. Integrate only the package contract with the AiD repository, if authorized,
   without duplicating canonical sources.
2. Add versioned AI-agent instructions and references for discovery of
   approved tokens, themes, components and patterns.
3. Establish which existing AiD components remain local and which external
   package contracts are adopted.
4. Integrate an independent authorized application using the same package
   version and document setup, theme and compatibility behavior.
5. Add consumer build, runtime, accessibility and CSS-isolation smoke checks.
6. Record differences and exceptions; do not silently substitute pending
   mappings or invent missing components.
7. Preserve existing AiD behavior and application-specific components while
   establishing the shared boundary.

## 13. End-to-end acceptance criteria for Step 18

Consumer A — AiD:

- [ ] AiD consumes an identified, versioned shared package or an approved
      source reference.
- [ ] Existing agents discover canonical package and usage instructions.
- [ ] A representative agent-created change uses approved foundations,
      components and patterns without divergent duplicate styling.
- [ ] AiD builds and browser integration tests pass.
- [ ] Theme, modes and behavior are documented and validated.

Consumer B — independent application:

- [ ] A separate application installs or consumes the artifact without the
      AiD repository or infrastructure.
- [ ] Components, tokens and theme imports resolve and render.
- [ ] A developer or AI coding assistant can follow canonical usage guidance.
- [ ] Updates and compatibility are understandable and tested.
- [ ] CSS/theme isolation and release rollback are demonstrated.

Both paths require:

- [ ] Named design/brand, accessibility and engineering approvals for in-scope
      values and behavior.
- [ ] Actual accessibility evidence against an agreed target.
- [ ] Consumer-specific validation in representative supported environments.
- [ ] Release, deprecation and source-change governance.
- [ ] Recorded exceptions and a finite production scope.

## 14. Explicit Definition of Done for Step 15

Step 15 is complete when this assessment:

- is based on actual design-system and AiD repository evidence;
- distinguishes implementation, verification, approval and accessibility;
- identifies package and integration gaps and dependencies;
- leaves all implementation, mappings, themes and agents unchanged;
- provides finite minimum actions for Steps 16–18;
- states a clear proceed/defer recommendation; and
- identifies unresolved owner and consumer evidence.

This document meets those conditions. It does not complete Steps 16–18.

## 15. Readiness matrix

| Area | Status | Step 16/17/18 consequence |
| --- | --- | --- |
| Component library implementation | Ready with conditions | Step 16 can package; Step 18 needs external behavior evidence |
| Build and repository tests | Ready | Re-run and extend with release/consumer gates |
| Public API/declarations | Ready with conditions | Resolve support policy and stable API contract |
| Independent package distribution | Gap identified | Blocking Step 16 completion until owner/registry policy exists |
| External consumer validation | Blocked | Cannot complete Step 18 without authorized consumer |
| Accessibility/UI quality | Gap identified | Blocking design/consumer release, not repository assessment |
| Theme and Malty governance | Blocked | No theme or mapping implementation is authorized |
| AiD repository integration | Ready with conditions | Step 17 needs canonical-source and versioning decisions |
| AiD agent discovery | Gap identified | Requires repository-specific integration design and evidence |
| Standalone application consumption | Gap identified | Requires registry and an external consumer |
| AI coding assistant guidance | Ready with conditions | Existing guidelines need versioned package examples and discovery |
| Release governance | Blocked | Blocking publishing and stable adoption |

## Final recommendation

The project **can proceed to Step 16 subject to clearly recorded
prerequisites**: assign a package owner and registry, define the support and
theme contract, and preserve all unapproved design states. Step 16 should
remain packaging-only and must not publish or promote themes.

Step 16 cannot become independent-library completion until an external
packed-artifact pilot is available. Step 17 should remain gated by that
consumer evidence and named integration decisions. Step 18 requires both
consumers, owner-approved design/accessibility evidence and explicit release
authorization.
