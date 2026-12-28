# Carlsberg AI-assisted Delivery Design System: architecture

Date: 2026-12-21; token, component and catalogue architecture updates: 2026-12-23; React library and pattern implementation: 2026-12-28
Status: canonical token structure, catalogue metadata, private React/Vite library and bounded application patterns are implemented in this repository; theme values, production recipes and release governance remain unapproved
Scope: evolve this catalogue into a reusable system with two supported themes:
**Carlsberg Group** and **Carlsberg AiD Modern**.

Since the original assessment, the catalogue has added official proposal
options/exports and a layered canonical token contract, and this repository has
added a private React + TypeScript library with live catalogue integrations.
Existing stylesheet consumers, legacy IDs and application previews remain
available. No external application has been migrated or the package published.

## 1. Current architecture

### Repository inventory

This project began as a framework-free static site and is now a hybrid
repository containing the preserved catalogue and a private React + TypeScript
component library. The local package/build infrastructure does not establish
external distribution or a governed release.

```text
.
├── .gitignore
├── README.md
├── package.json
├── index.html
├── main.js
├── styles.css
├── styles 2.css
├── tokens.css
├── app-theme-previews.css
├── scripts/
│   ├── generate-theme-tokens.cjs
│   └── generate-app-theme-previews.cjs
├── tests/
│   ├── catalogue.test.cjs
│   └── tokens.test.cjs
├── docs/
│   ├── CATALOGUE-ARCHITECTURE.md
│   ├── TOKEN-ARCHITECTURE.md
│   ├── COMPONENT-ARCHITECTURE.md
│   └── COMPONENT-LIBRARY-ARCHITECTURE.md
├── src/
│   ├── components/
│   ├── patterns/
│   ├── styles/components.css
│   ├── catalogue/main.tsx
│   └── index.ts
└── themes/
    ├── aid.css
    ├── aid-modern.css
    ├── malty.css
    ├── carlsberg-group.css
    ├── carlsberg-global.css
    ├── connected-worker.css
    ├── portfolio-hub.css
    ├── aid-modern/
    │   └── THEME.md
    └── carlsberg-group/
        └── THEME.md
```

An OS-generated `.DS_Store` also exists and is ignored. Every text source file
above was inspected, including generated output. Byte comparison verified that
[`styles 2.css`](./styles%202.css) and
[`themes/connected-worker.css`](./themes/connected-worker.css) are identical.

### Runtime and generation paths

The catalogue loads, in order:

1. [`tokens.css`](./tokens.css): canonical shared foundation candidates,
   official theme mappings, semantic roles and compatibility aliases.
2. [`app-theme-previews.css`](./app-theme-previews.css): generated, scoped adapters
   for two application CSS snapshots.
3. [`styles.css`](./styles.css): catalogue shell, foundations, component specimens
   and theme-specific demonstrations.
4. [`main.js`](./main.js): changes root `data-theme` and updates every existing
   `data-mode` attribute when the appearance selector changes.

There are two independent generation paths:

```text
tokens.css
  └── generate-theme-tokens.cjs
        └── themes/{aid-modern,carlsberg-group,aid,malty,carlsberg-global}.css

themes/{connected-worker,portfolio-hub}.css
  + hand-maintained mappings and corporate primitives in the generator
  └── generate-app-theme-previews.cjs
        └── app-theme-previews.css
```

The portable token outputs are generated; the Connected Worker and Portfolio
Hub stylesheets remain application snapshots requiring Tailwind processing in
their original applications. The two theme directories contain detailed
source-backed proposals, not approved CSS contracts.

### Current theme definitions

| Dropdown label | `data-theme` | Implementation | Appearance |
| --- | --- | --- | --- |
| Carlsberg Group | `carlsberg-group` | Official proposal; generated export | Light compatibility mapping |
| Carlsberg AiD Modern | `aid-modern` | Official proposal; generated export | Existing light/dark compatibility mapping |
| Legacy: Carlsberg AiD system | `aid` | Legacy alias and generated export | Light and dark |
| Legacy: Malty Global | `malty` | Legacy generated export | Light only |
| Legacy: Carlsberg Global | `carlsberg-global` | Legacy alias and generated export; also accepts `carlsberg` | Light only |
| Connected Worker | `connected-worker` | Mapped application preview | Light and dark |
| Portfolio Hub | `portfolio-hub` | Mapped application preview | Light and dark |

The initial root remains `data-theme="aid" data-mode="light"` for compatibility.
Selecting an official proposal changes only the catalogue preview; it does not
persist selection, update other applications, or restore from the URL. Existing
aliases `carlsberg-group` and `aid-modern` map to preserved values, not newly
approved palettes. The appearance control remains available for light-only
themes; its help text explains which previews remain light.

### Catalogue and component previews

[`index.html`](./index.html) is one document with anchor navigation. It contains:

- Foundations: colour, type, shape, spacing and motion.
- Specimens: primary/secondary/quiet/disabled buttons; text input, textarea and
  checkbox; panels; text/status badges; layout and a two-row data table.
- AID-specific workspace cards, progress indicators and lifecycle/status/AI tags.
- A fixed Carlsberg Global hero, action buttons and content-card demonstration.
- Usage snippets and downloads for the two official proposals, retained legacy
  exports and combined tokens.

The AID demonstrations explicitly retain their own nested theme. The corporate
demonstration likewise stays on Carlsberg Global regardless of root selection.
These are illustrative HTML/CSS, not exported components. Most controls have no
application behavior, and the sample navigation tabs are spans, not functional tabs.

### Inspected references and evidence limits

| Reference | What was actually inspected | What it establishes |
| --- | --- | --- |
| Local Connected Worker snapshot | Complete stylesheet and its duplicate | Application roles, Sora/Manrope font stacks, light/dark palettes, utility and accessibility rules; external `--cb-*` and elevation dependencies |
| Local Portfolio Hub snapshot | Complete stylesheet | Montserrat, neutral workspace palette, tags, 16px workspace radii, shadows, blur and application-specific overrides |
| Sibling Portfolio Hub `src/styles.css` | Byte comparison with the local snapshot | Exact content match at assessment time, not an independently approved brand specification |
| Sibling CarlShare `src/design-system/carlsberg-design-system-b1d4f8/` | Complete stylesheet, export entry, Button and Card implementations | Corporate primitives, Carlsberg Sans stack, 2px component radii, type/motion scales and React component patterns |
| Sibling AID `packages/ui/src/tokens.css` | Initial dark foundations and light-mode override block | A separate Inter-based, neutral-black direction; not a full audit of that application |
| Sibling AID `docs/application-experiences.md` | Complete document | Agents currently offer three experiences and copy versioned token snapshots |
| Shared Malty 3.0 Figma page | Browser accessibility snapshot of the editor and layer/page inventory | The file exposes Foundations, Themes and component pages, including Carlsberg and Malty brand-colour sections |

The sibling paths are local inspection references, not portable dependencies.
The corporate stylesheet identifies a February 2017 Carlsberg Group guide as
its source; that guide itself was not inspected. Its font URLs were read, but
font availability and redistribution rights were not verified.

Figma colour variables, typography measurements, full component variants and
theme mappings were **not** extracted or verified. The editor reported a
connection issue. No claim of Malty 3.0 conformance follows from this inspection.
Other running application pages were not audited.

Ant Design and the Carlsberg Digital Style Guide are designated references in
the source policy below, but neither was inspected for this assessment. No
version, URL, component specification or brand value from either is asserted
as verified. The older guide cited by the corporate CSS must not be assumed
to be the Carlsberg Digital Style Guide.

## 2. Current implementation assessment

### What should be retained

- The static catalogue is inexpensive to run, understandable and easy to share.
- CSS custom properties already separate component styling from many visual values.
- `data-theme` and `data-mode` provide a useful framework-neutral integration API.
- Standalone exports include shared tokens and do not require a framework runtime.
- Generated-file headers and `--check` commands discourage hand-edited output.
- Corporate aliases already acknowledge backward compatibility.
- Labels, semantic table headings, focus outlines, progress ARIA, reduced-motion
  and reduced-transparency handling provide a useful starting point.
- Documentation explicitly distinguishes examples from production components
  and acknowledges contrast and source-verification limits.

### Gaps, inconsistencies and technical debt

| Area | Evidence and consequence | Incremental response |
| --- | --- | --- |
| Five choices versus two intended themes | Three portable definitions and two preview adapters overlap conceptually | Establish two official choices; retain old artifacts as explicitly legacy during migration |
| Mixed ownership | `themes/` contains generated outputs and source snapshots | Separate input references from supported distribution files |
| Literal duplication | `styles 2.css` equals the Connected Worker snapshot | Retain one reference copy after links and compatibility are checked |
| Incomplete common contract | AID defines chart colours 4/5, tags, progress, blur and card shadow; the others do not provide the same public set | Declare required shared roles, optional extensions and complete defaults |
| Competing design sources | Corporate radii are 2px in the external package, 4px/12px in current Global tokens, and 12px in Connected Worker; font stacks also differ | Record explicit approval and provenance per chosen role |
| Preview-only semantics | The adapter maps success to `--leaf`/`--success` and warning to `--gold`/`--warning`, then synthesizes 12% backgrounds | Do not certify these foreground/background combinations as accessible component tokens |
| Lost application details | The preview generator copies root/dark declarations and fonts, not component, topbar, shadow, utility or accessibility behavior | Keep preview scope explicit; extract approved shared behavior separately |
| CSS responsibilities mixed | Global `body`, headings, controls, `.primary`, `.success` and catalogue shell live beside component styles | Isolate distributable, namespaced components from catalogue-only presentation |
| Hard-coded foundations | Many sizes, gutters, font sizes, letter spacing, breakpoints and motion choices live in specimen CSS | Promote reusable decisions when approved; do not tokenize every incidental demo value |
| Specimen accuracy | Body text computes to 15px although the specimen says “Body / 16”; the declared 1280px content token is not used by the 1040px catalogue main column | Correct or label specimens; distinguish catalogue canvas from application container |
| Typography incomplete | Heading font is only explicitly mapped by adapters; display specimens use `strong` and inherit body font | Define separate body/display roles and test actual consumers |
| Modes inconsistent | Portable AID uses `data-mode`; snapshots use `.dark`; external AID uses `:root.light` and defaults to dark | Normalize supported outputs without altering source snapshots |
| Appearance scope implicit | The JS updates all `[data-mode]` nodes, including fixed demonstrations | Make specimen mode behavior explicit before adding independent previews |
| CSS boundary risk | `[data-theme="aid-modern"]` and legacy `[data-theme="aid"]` specimen selectors remain ancestor selectors, not nearest-theme boundaries; optional variables can inherit from outer themes | Test nested isolation and reset the full supported contract |
| Primitive duplication | Corporate hex values are repeated in portable tokens and the preview generator | Give approved primitives one source and generate aliases |
| Brittle extraction | Both generators use regular expressions; one requires an exact selector set and the other expects flat, line-start blocks | Preserve their current limited contract; add fixture failures or remove scraping from the official path |
| Raw snapshots not portable | Tailwind directives, `@source "../src"`, application selectors and undefined external variables cannot be loaded as standalone themes | Keep them as references rather than official consumer entry points |
| Known accessibility limitations | README and tag specimen acknowledge low-contrast stage labels and Run treatment | Require measured, approved accessible role pairs before official release |
| No governed release contract | A private `0.1.0` package manifest and build exist, but there is no published artifact, approved source/version policy, consumer compatibility policy or release workflow | Confirm package ownership, registry, provenance, compatibility policy and release governance before publication |

The live catalogue was inspected through the shared browser. At the time of
that initial inspection it had five options; it now has two official theme
proposals, three legacy choices and two application previews. The inspected
stylesheet order, font roles, 15px body size and catalogue width matched the
source. This was an inspection, not a full visual or accessibility certification.

### Existing tests and validation

The initial assessment's baseline checks passed. After introducing the layered
token contract and exports, the current validation was rerun with the installed
Node executable at `$HOME/.nvm/versions/node/v26.13.1/bin/node`:

```sh
node --test tests/*.test.cjs
node scripts/generate-theme-tokens.cjs --check
node scripts/generate-app-theme-previews.cjs --check
```

The initial token-only baseline had **5 tests**. The catalogue architecture
adds structural/status and theme-selector checks; rerun the combined suite and
generator checks for current results. `node` is not on the default shell PATH
in some environments, so use the installed executable path when needed.

Tests cover generated-file equality, selected required properties, theme-option
presence, portable download links and absence of raw global/Tailwind rules in
the adapter output. They do not prove complete token coverage, alias resolution,
contrast, theme isolation, UI behavior, responsive correctness or visual parity.
There is no checked-in browser test suite or CI in this directory.

## 3. Target design system architecture

### Architectural direction

Build **one system with two skins**, not two component libraries:

1. **Carlsberg Group:** traditional corporate visual direction defined by
   CarlShare, within Malty 3.0 shared foundations and approved base theme
   principles; validated and adapted using Connected Worker.
2. **Carlsberg AiD Modern:** modern, clean, neutral and black-oriented visual
   direction defined by Portfolio Hub, within Malty 3.0 shared foundations and
   approved base theme principles. The Portfolio Hub CSS validates and informs
   adaptation; older AID implementations provide context, not overriding authority.

Those identities are the requested target. Their exact token values, fonts and
mode defaults remain subject to the confirmations in section 10.

### Formal source authority

The following allocation of authority is supplied by the product owner. It is
an accepted source-selection policy, **not verification or approval of every
value found in those sources**. Authority is scoped by property; there is no
single reference that wins for all branding, behavior and implementation questions.

| Source | Authoritative scope | Boundaries and verification state |
| --- | --- | --- |
| Malty 3.0 | Shared foundations and approved base theme principles for both themes | Actual property values and relevant Carlsberg/Malty nodes must be verified; the inspected editor inventory is not a token extraction |
| CarlShare | Traditional Carlsberg Group visual direction within those foundations | Inspected corporate CSS and sample components are implementation evidence; app-specific deviations are not automatically approved shared rules |
| Portfolio Hub | Carlsberg AiD Modern visual direction within those foundations | The inspected CSS is evidence of the current application, not proof that every workaround or value is approved for the system |
| Connected Worker CSS | Application reference for validating and adapting the Group direction | Does not override Malty foundations or CarlShare direction; Sora/Manrope, 12px radius and mode rules remain candidate adaptations |
| Portfolio Hub CSS | Application reference for validating and adapting the Modern direction | Implements the designated visual direction, but app-specific selectors, lifecycle semantics and overrides do not become foundations by copying |
| Ant Design | Reference for component functionality, interaction patterns and state coverage | Not a source of Carlsberg colours, typography, radii, shadows, spacing tokens or branding; not a decision to adopt its component library |
| Carlsberg Digital Style Guide | Additional applicable brand guidance, including approved brand assets and usage constraints | Exact edition and applicable rules pending inspection; a conflict with Malty or theme direction must be escalated, not resolved by assuming recency or supremacy |

Separate source identity from evidence: Portfolio Hub has directional authority,
while a particular Portfolio Hub CSS declaration is a candidate implementation
of that direction. Likewise, the inspected CarlShare corporate package and the
Connected Worker application adaptation are not interchangeable authorities.

### Evidence status and property register

- **Verified:** directly observed in an identified source at a recorded location.
  This verifies the observation, not its approval, accessibility or fitness for
  the target system.
- **Inferred:** a plausible semantic mapping or adaptation derived from observed
  evidence, without direct source confirmation. Never publish as an approved value.
- **Pending confirmation:** no verified authoritative value, unresolved conflict,
  or a product/brand decision still requires approval.

A property may have verified candidate evidence while its **target value remains
pending**. Each eventual token, component rule or approved exception must record
its property/role, shared-or-theme scope, source ID and version/node/selector,
observed value, evidence status, target approval status, conflict/decision ID
and approver. Unsupported optional properties must be explicitly classified,
not silently borrowed from another theme. Existing section 2 values describe
the current implementation only.

| Design property or rule | Shared or theme-specific | Authoritative source | Current evidence and target status | Conflict-resolution rule |
| --- | --- | --- | --- | --- |
| Primitive scales and semantic role structure | Shared structure; palette members may be theme-specific | Malty 3.0 foundations and base theme principles | Local `--ds-*` roles verified; their equivalence to Malty is **pending confirmation** | Verify Malty roles first; preserve old names through adapters where semantics match, not forced renaming |
| Group brand palette and primary expression | Group-specific | CarlShare within Malty principles; Digital Style Guide where applicable | Corporate greens and supporting colours **verified in CSS**; official target mappings **pending confirmation** | Malty owns base principles; review CarlShare candidates and applicable brand rules; escalate disagreement |
| Modern palette, surfaces and primary expression | Modern-specific | Portfolio Hub within Malty principles | Portfolio neutral/blue-grey surfaces **verified**; translating “black-oriented” into different values would be **inferred**; target **pending confirmation** | Portfolio Hub takes precedence over older AID styling; a black-versus-blue-grey discrepancy goes to design approval, not automatic substitution |
| Body/display font families and fallback coverage | Shared roles; theme-specific families | Malty typography principles; CarlShare for Group; Portfolio Hub for Modern; applicable brand guide | Group Sans, Connected Worker Sora/Manrope, Portfolio Montserrat and older AID Inter **verified as candidates**; target **pending confirmation** | Directional owner selects within Malty constraints; application fallbacks need explicit acceptance and licensing checks |
| Type sizes, hierarchy, weights, line heights and tracking | Shared hierarchy/scales; approved theme expression | Malty foundations; theme owner for documented visual adaptations | Several local scales **verified**; Malty scale and shared mapping **pending confirmation** | Do not merge competing scales; record a named exception if authoritative theme treatment differs |
| Spacing, sizing, touch targets and density | Shared foundation; explicit density variants only if approved | Malty foundations; interaction/accessibility constraints | Portable four-pixel rhythm and older AID differences **verified**; authoritative target **pending confirmation** | Validate the Malty scale; distinguish application-specific spacing from shared rules; do not average |
| Grid, containers, gutters and responsive breakpoints | Shared responsive model; optional documented pattern variants | Malty layout foundations; application references for validation | Catalogue, corporate and app breakpoints differ and are **verified in CSS**; shared values **pending confirmation** | Compare content/reflow behavior; obtain an explicit shared breakpoint decision, not a union of existing media queries |
| Control/card radii and border widths | Shared role meanings; theme-specific values where approved | Malty shape principles; CarlShare or Portfolio Hub direction | 2px, 4px/12px, 12px and 16px candidate radii **verified**; target **pending confirmation** | Use source-owned component context; no averaging or assumption that the last imported file wins |
| Elevation, transparency and decorative effects | Shared elevation semantics; theme-specific expression | Malty foundations plus theme direction | Corporate elevations and Portfolio shadow/blur rules **verified**; portable mappings partly **inferred**, target **pending confirmation** | Distinguish required depth cues from optional brand effects; retain reduced-transparency alternatives |
| Motion durations, easing and reduced-motion behavior | Shared interaction principles; theme differences only by explicit exception | Malty motion foundations; Ant Design for behavior reference | Local timings **verified**, authoritative scale **pending confirmation**; Ant Design not inspected | Verify Malty timings; use Ant Design to check interaction coverage, never copy its visual tokens |
| Focus, hover, pressed, disabled, busy and selected treatment | Shared behavior/state model; theme-specific visual pairs | Malty foundations; Ant Design functionality reference; theme owner for visuals | Some local states **verified**, full state mapping **pending confirmation** | Specify common behavior first, then approved per-theme tokens; never infer accessibility from matching appearance |
| Status/validation colours, backgrounds and contrast pairs | Shared meanings; theme-specific visual pairs | Malty semantic principles plus applicable accessibility target and theme direction | Current tags **verified**; adapter 12% backgrounds are **inferred**; approved pairs **pending confirmation** | Brand/chart colours do not automatically become statuses; measure and approve pairs; escalate failing candidates |
| Chart palette, ordering and non-colour encodings | Shared categorical roles/order; theme-specific colours | Malty data foundations; theme owner for palette adaptation | Different current orders **verified**; unified contract **pending confirmation** | Confirm a stable semantic ordering and labels/patterns; do not equate category order with lifecycle status |
| Navigation, forms, tables, dialogs and component interactions | Shared functionality, anatomy and state contracts | Malty component principles; Ant Design functionality/interaction reference | Basic local specimens **verified**; full contracts **pending confirmation**, Ant Design not inspected | Resolve behavior against documented user tasks and accessible semantics; keep branding controlled by theme tokens |
| Icons, logos, imagery and illustration usage | Shared icon semantics; theme-specific brand assets | Malty icon principles; applicable Digital Style Guide and theme direction | Assets/usage permissions not established; **pending confirmation** | Obtain approved assets and usage/licensing evidence; do not synthesize or redistribute proprietary assets |
| Light/dark palettes, support and default appearance | Shared mode mechanism; theme-specific support/values | Malty supported principles plus explicit product/brand decision | Current mode implementations **verified**; support/default for the two official themes **pending confirmation** | Existing `.dark` support is evidence, not approval; do not generate missing palettes or treat Modern as dark-only |
| Accessibility conformance and enterprise browser support | Shared release standard | Explicit product/accessibility approval, informed by applicable standards and Malty; Ant Design is not certification | Existing aids and known contrast warnings **verified**; target/matrix **pending confirmation** | Keep WCAG 2.2 AA a proposal until confirmed; no reference library can waive a measured defect |
| Lifecycle, stage, AI badges and workflow compositions | Optional shared patterns, not universal business rules | Approved consuming-product semantics; Malty/theme rules govern presentation | AID/Portfolio labels and colours **verified**; cross-product applicability **pending confirmation** | Preserve application meaning; adopt into the system only with explicit reusable scope and accessible visuals |

For any additional property not listed here, classify its ownership and status
before defining its target value. Absence of a source is not permission to invent
one, borrow Ant Design defaults, or promote a CSS workaround to an official rule.

### Conflict-resolution protocol

1. **Identify the exact property and context.** Separate foundation, theme
   expression, interaction behavior and application-specific pattern; record the
   component/state/mode and source version or node.
2. **Collect competing evidence.** Record each observed value and source scope,
   distinguishing literal source values from inferred adapter mappings. A newer
   file timestamp, stylesheet order or generated output grants no authority.
3. **Apply scoped authority.** Malty owns shared foundations/base principles;
   CarlShare owns Group direction; Portfolio Hub owns Modern direction.
   Application CSS validates adaptations. Ant Design informs behavior only.
   The Digital Style Guide supplies applicable brand constraints after inspection.
4. **Do not silently reconcile.** If sources disagree within that allocation,
   identify a verified in-scope rule or mark the target pending. Do not average
   values, choose “closest”, or overwrite one reference with another. Conflicting
   Malty/brand-guide rules require the designated brand/design approver.
5. **Raise a bounded decision.** Present the competing evidence, proposed choice,
   rationale, accessibility/behavior impact and affected consumers. Design/brand
   owners approve visual/foundation decisions; product and engineering owners
   confirm interaction scope, compatibility and distribution. The actual named
   approvers remain to be assigned.
6. **Record and implement only approved resolution.** Capture the decision ID,
   approver/date, source versions, accepted value and exceptions. Update editable
   sources, generated artifacts, documentation and tests in the same bounded
   implementation change, with intentional visual differences reviewed.
7. **Preserve unresolved behavior.** Continue unrelated work if safe, but block
   publication of the affected new official property. Keep existing exports and
   UI unchanged; a documented legacy value may remain for compatibility without
   being labelled an approved target value.

This register is initially documentation, not a requirement for a new service,
framework or elaborate approval application.

Use the existing static HTML, vanilla JavaScript, CSS variables and Node
maintenance approach. Do not introduce React, a monorepo, a token service,
Storybook or a large build system merely to consolidate themes.

### Layers and ownership

| Layer | Responsibility | Must not contain |
| --- | --- | --- |
| Primitives | Approved palettes, type scales, spacing and other raw foundations with provenance | Product workflows or unverified invented values |
| Semantic theme roles | Complete mappings for each supported theme/mode | Application-specific selector overrides |
| Shared component recipes | Markup, state, keyboard and accessibility contracts; token-driven CSS | Separate behavior implementations per theme |
| Patterns | Navigation, forms, data views and workflow compositions | Business rules disguised as universal foundations |
| Catalogue | Documentation shell and executable specimens | The only copy of production component CSS |
| Distribution/adapters | Standalone CSS, combined CSS, optional stack-specific mappings | A second editable definition of the design values |
| Agent guidance | Selection, integration, validation and escalation instructions | Authority to invent missing values or change product behavior |

Keep CSS as the initial token source format. Separate source files when useful,
but assemble them deterministically into the existing distribution paths.
A small theme manifest should own IDs, labels, supported modes, output names
and source/version metadata, not duplicate token values. Machine-readable JSON
token interchange can be generated later if an actual tool requires it.

Shared public names should retain the `--ds-*` namespace wherever semantics
match. Raw primitives can be theme-specific internally; application components
should normally use semantic roles, not raw green/black values.

### Minimum official contract

Document and validate:

- Surface, text, border, input, focus and interactive-state roles.
- Primary, secondary, quiet and destructive action pairs and states.
- Status foreground/background/border roles, distinct from brand and chart roles.
- Body, heading, display and code typography roles.
- Spacing, container/gutter, shape, elevation, layering and motion roles.
- Categorical data roles with consistent ordering and non-colour alternatives.

This is a proposed role inventory, not approval of any new numeric value.
Existing optional AiD/Group tokens stay compatible until their replacement or
pattern-extension status is agreed. The role/layer contract is now present in
[`tokens.css`](./tokens.css), with evidence and migration rules in
[`docs/TOKEN-ARCHITECTURE.md`](./docs/TOKEN-ARCHITECTURE.md); its color and
semantic mappings remain proposals.

## 4. Shared foundations vs theme-specific rules

| Shared across both themes | Theme-specific expression |
| --- | --- |
| Component anatomy, semantic HTML and public APIs | Approved body/display font families and weights |
| Action hierarchy and destructive-action safeguards | Brand palettes and semantic colour mappings |
| Keyboard, pointer, touch and focus behavior | Surface, border, shadow and decorative treatment |
| Meaning of status, lifecycle and data roles | Approved radius values and display treatment |
| Validation, help, loading, empty and error patterns | Approved light/dark values and brand assets |
| Responsive/reflow and content hierarchy principles | Brand illustration, logo and hero expression where appropriate |
| Accessibility requirements and reduced-motion behavior | Controlled theme-level visual overrides, not different workflows |
| Implementation, documentation and testing standards | Documented theme-specific optional patterns |

Prefer one spacing and sizing system rather than silently carrying each
application's unrelated scale. The retained legacy `--ds-space-*` scale is 4,
8, 12, 16, 24, 32, 48 and 64px; this does not establish an approved shared
foundation. The inspected external AID scale starts at 6, 10, 14 and 18px.
Selecting the common scale requires approval, not automatic blending.

Target WCAG 2.2 AA as a proposed release baseline: measure text, control and
focus contrast in their actual states; test zoom/reflow, keyboard use and
non-colour status cues. A branded palette is not an accessible status palette.
Any exception must be explicit, reviewed and not presented as conformant.

Do not equate “Modern” with a dark mode. A neutral identity may have light and
dark appearances. The current Portfolio/AID catalogue values are largely
blue-grey; the sibling AID source also contains true neutral-black surfaces.
Portfolio Hub is authoritative for the Modern direction; the older AID source
does not override it. Any proposed neutral-black adaptation that differs from
Portfolio Hub still requires an explicit design decision, not a rename.

## 5. Theme selection and application mechanism

### Product selection

For new applications, ask the requester to choose **Carlsberg Group** or
**Carlsberg AiD Modern** during planning. Reuse an approved recorded choice.
Record system version, theme ID, mode policy and source in the application's
specification or execution plan. Do not silently choose in autonomous runs.

This remains a once-per-application product decision. An end-user theme
switcher is optional application scope, not a requirement imposed by the system.
Changing an existing application's theme requires authorization.

### Technical contract

Retain root/container `data-theme` and separate `data-mode` attributes. The
catalogue and generated exports now expose `carlsberg-group` and `aid-modern`
as official proposal IDs; `carlsberg-global`, `carlsberg` and `aid` identifiers
remain supported. These names do not indicate that token values are approved.
Import token-only CSS separately from component/base CSS so adopting tokens
does not unexpectedly restyle all HTML.

For applications that render on a server, apply the chosen theme before first
paint and keep server/client attributes consistent. If an application offers
saved user preferences, its own settings layer owns persistence and bootstrap.
The design system need not introduce a storage service.

Each supported theme must define a complete base contract. Each declared mode
must have an intentional `color-scheme`. Nested previews must reset relevant
roles rather than inherit another theme's optional font/shadow/status choices.
The catalogue should enable only supported appearances and clearly label
fixed-theme specimens.

### Legacy compatibility

`carlsberg-group` already exists as an alias of today's Global theme and is now
also the official proposal ID. Do not repurpose it with new values in a
compatible release. The current export preserves those values until an
approved mapping is introduced at an explicit breaking boundary or through a
versioned migration.

Preserve old IDs and filenames during migration. Do not blindly alias
`aid`, `malty` and `portfolio-hub` to Modern, or Connected Worker to Group:
their current values differ. Existing consumers should remain pinned to their
old exports until they opt into the new system. The eventual main dropdown can
offer only the two official themes while old specimens remain under a clearly
labelled legacy/reference view.

## 6. Component standardization strategy

The shared component contract is documented in
[`docs/COMPONENT-ARCHITECTURE.md`](./docs/COMPONENT-ARCHITECTURE.md). It is an
architecture proposal, not design approval. Steps 9–11 established the
private React/Vite package, eight bounded core components, seven
application-level compositions, namespaced recipes, public types and live
catalogue mounts. This is repository implementation evidence only: remaining
contracts and pending token values are not thereby approved, and no external
application has been migrated.

Extract the useful common rules from the existing stylesheet, not whole
application CSS snapshots. Use namespaced component selectors to avoid
collisions with host applications; retain current catalogue selectors through
temporary compatibility rules where needed.

For every standardized component, document:

- Purpose, anatomy, variants, sizes and token dependencies.
- Native element/ARIA choice, accessible name and keyboard behavior.
- Default, hover, pressed, focus-visible, disabled, busy and invalid states
  where applicable.
- Responsive behavior, long content and localization considerations.
- Same behavior under both themes; intentional visual differences only.
- An executable specimen and evidence of the relevant tests.

Suggested implementation order:

1. Buttons/links, text/textarea/select/checkbox fields, form feedback and focus.
2. Panels/cards, badges/status, progress and typography.
3. Navigation/tabs and tables, then relevant empty/loading/error patterns.
4. Additional enterprise patterns only when a consumer needs them.

A static span styled as a tab must remain labelled a specimen until actual
tab behavior exists. A workflow stage badge is a pattern with business context,
not a requirement that every enterprise application adopt AID's lifecycle.
Corporate marketing hero/quote/brand-strip patterns should remain optional.

Keep framework-neutral behavior contracts as the source of truth. The React
adapter and its application-level compositions are bounded implementations;
applications may continue to use their established accessible primitives.
The package must not fork the common theme or interaction rules. Remaining
work is evidence/approval for visual recipes and complete behaviors, plus
external consumer integration and release governance—not an initial React
scaffold.

### Validation to add incrementally

- Complete role presence/type checks and unresolved-reference/cycle detection.
- Deterministic output checks for every supported theme and mode.
- Browser checks for computed styles, runtime switching and nested isolation.
- Light/dark and theme round-trip tests, including no style leakage.
- Component keyboard/focus/state tests and responsive/long-content checks.
- Contrast checks on approved role pairs and representative component states.
- Visual regression baselines for representative specimens in both themes.

Keep today's focused tests as regression coverage while extending them. Do not
rewrite a flexible CSS parser unless extraction requirements outgrow the
documented simple subset; removing application-CSS scraping from the official
generation path may eliminate that need.

## 7. AI-assisted development integration

The inspected AID agent guidance currently offers three themes and ships copied
CSS snapshots. The local design-system repository has no equivalent agent entry
point. Updating the official catalogue alone will not update those instructions
or existing application copies.

Propose one concise `AGENTS.md` here pointing to:

- The two supported theme choices and a machine-readable theme manifest.
- Approved foundation/token documentation and source provenance.
- Shared component recipes and executable examples.
- Integration instructions for plain CSS and, only where needed, stack adapters.
- Required validation and the process for reporting a missing component/token.

Agent workflow:

1. Confirm or recover the application's approved experience.
2. Resolve a readable, versioned system source; stop if it is unavailable.
3. Inspect the selected theme and existing application components.
4. Use semantic roles and shared component behavior; do not generate a
   lookalike from the theme name or copy catalogue-shell CSS into production.
5. Test the chosen theme/modes and relevant states; document approved deviations.
6. Record the system version and validation evidence in the handoff.

Agents must not treat a reference snapshot, a generated file or a Figma layer
name as authority for unverified design decisions. New raw values belong in
reviewed sources, not in generated output or isolated screen overrides.

During migration, update AID's own selection documentation, bundled snapshots
and local skill overrides together after the two-theme release is approved.
Preserve recorded choices for existing applications. Do not edit imported skill
collections as the sole integration mechanism; those can be replaced on update.

## 8. Repository structure and incremental destination

The token structure is intentionally incremental: retain the existing
catalogue hierarchy and root [`tokens.css`](./tokens.css) as the canonical
source. The Vite/React package adds bounded component and pattern adapters with
catalogue mounts without moving token ownership or replacing existing
generated exports. The current structure is:

```text
.
├── README.md
├── DESIGN_SYSTEM_ARCHITECTURE.md
├── package.json                       # private React/Vite package
├── index.html
├── main.js
├── styles.css
├── vite.config.ts
├── vite.library.config.ts
├── tsconfig.json
├── tsconfig.library.json
├── tokens.css                         # canonical layered source
├── app-theme-previews.css             # generated application adapters
├── src/
│   ├── index.ts                       # public component and pattern exports
│   ├── components/                    # eight bounded React components
│   ├── patterns/                      # seven application-level compositions
│   ├── styles/components.css          # namespaced component recipes
│   └── catalogue/main.tsx             # mounts public exports in catalogue
├── docs/
│   ├── CATALOGUE-ARCHITECTURE.md        # information hierarchy/status/agent guidance
│   ├── TOKEN-ARCHITECTURE.md
│   ├── COMPONENT-ARCHITECTURE.md
│   └── COMPONENT-LIBRARY-ARCHITECTURE.md
├── themes/
│   ├── aid-modern.css                 # generated official proposal export
│   ├── carlsberg-group.css            # generated official proposal export
│   ├── aid.css                        # retained legacy export
│   ├── malty.css                      # retained legacy export
│   ├── carlsberg-global.css           # retained legacy export
│   ├── aid-modern/THEME.md            # source-backed proposal
│   └── carlsberg-group/THEME.md       # source-backed proposal
├── scripts/
│   ├── generate-theme-tokens.cjs
│   └── generate-app-theme-previews.cjs
└── tests/
    ├── catalogue.test.cjs
    └── tokens.test.cjs
```

Connected Worker and Portfolio Hub stylesheets remain application snapshots
under `themes/`. Do not split token sources or move reference CSS. The private
component package is a bounded repository implementation, not a published
release or a replacement for the existing catalogue and exports. Its package
manifest declares React and React DOM peer dependencies `>=18 <20`; bounded
smoke checks cover React 18.3.1 and 19.2.0, but the full support range is not
approved or verified. Vite builds the library and catalogue, TypeScript emits
declarations, and consumer API types are checked. External package consumption
and release remain pending.
[`docs/TOKEN-ARCHITECTURE.md`](./docs/TOKEN-ARCHITECTURE.md) documents the
implemented layers, status semantics, provenance and compatibility. A
changelog/version marker and automated release check should precede publishing
an approved version. [`docs/CATALOGUE-ARCHITECTURE.md`](./docs/CATALOGUE-ARCHITECTURE.md)
defines the catalogue hierarchy, lifecycle labels, example metadata,
traceability and AI-agent usage. The catalogue remains a proposal and specimen
gallery with bounded implemented library entries; status metadata does not
approve a theme or imply production readiness.

## 9. Migration strategy from the existing implementation

| Phase | Change | Status / exit condition and preservation rule |
| --- | --- | --- |
| 0. Baseline | Inventory, generated checks and source comparisons | Completed; current token tests and generator checks pass |
| 1. Define structure | Add shared foundation candidates, theme primitives, semantic roles, status metadata and compatibility aliases | Implemented in root `tokens.css`; values and mappings remain unapproved |
| 2. Expose official proposals | Add official IDs, standalone exports, catalogue options/downloads and retain legacy exports | Implemented; 5 token tests and both generator checks pass |
| 3. Verify and resolve | Verify exact Malty values/source versions; approve colors, role pairs, typography, modes, responsive behavior and accessibility target | Not complete; record evidence/conflicts and owner approvals, never fabricate values |
| 4. Define component contract | Specify shared behavior/anatomy/accessibility, semantic/component token needs and theme styling boundary | Framework-neutral contract documented in `docs/COMPONENT-ARCHITECTURE.md`; implementation must preserve its pending decisions |
| 4A. Define catalogue architecture | Organize the catalogue, define entry statuses and example metadata, preserve theme/source traceability and state agent-consumption rules | Architecture and structural metadata documented in `docs/CATALOGUE-ARCHITECTURE.md`; static page remains illustrative and theme values remain proposals |
| 5. Implement shared recipes | Add recipes and migrate catalogue specimens incrementally | Steps 9–11 provide a private React/Vite package, eight bounded core components, seven application-level compositions and live catalogue mounts. Theme mappings and recipes remain proposals; comprehensive behavior/accessibility evidence and design approval remain future work |
| 6. Integrate agents and pilot | Publish versioned guidance and update AiD bundles; validate a consumer flow per theme | Pending; no external application has been migrated, and no versioned package has been published |
| 7. Deprecate deliberately | Retire duplicate inputs, old previews or aliases only after usage review and a documented transition | Future; breaking changes explicit, prior release retained, rollback verified |

Do not combine a visual redesign, framework migration and public-name
replacement into one change. Preserve a legacy artifact or release for rollback.
When changing tokens intentionally, review screenshots and accessibility results
alongside the value diff; regenerated snapshots alone are not sufficient.

## 10. Decisions that require confirmation

The two target theme names, shared-system goal and scoped source authority in
section 3 are supplied requirements. Their policy does not need to be chosen
again. Exact source versions, property values and the decisions below remain
**pending confirmation**; current implementation evidence is not target approval.

| Decision | Evidence or conflict | Recommendation for confirmation |
| --- | --- | --- |
| Source versions and named approvers | Authority is assigned, but Malty values were not extracted and the Digital Style Guide/Ant Design were not inspected | Supply applicable editions/nodes and assign design, brand, accessibility, product and engineering decision owners |
| Group typography | Carlsberg Sans in the corporate package, Montserrat in current Global tokens, Sora/Manrope in Connected Worker | Approve display/body stacks, multilingual fallbacks and licensed hosting |
| Modern typography and palette | Portfolio owns direction and uses Montserrat/blue-grey neutrals; older AID has Inter/neutral blacks | Confirm target mappings and any explicit black-oriented adaptation; older AID does not override Portfolio authority |
| Shared shape and density | 2px corporate components, 4px/12px Global, 12px Connected Worker, 16px Portfolio, 10px/22px external AID fields/panels | Choose intentional values and allowed theme differences rather than averaging |
| Shared spacing/type scales | Portable four-pixel rhythm differs from external AID spacing | Approve one shared scale and hierarchy, with documented exceptions only where justified |
| Theme IDs and compatibility | `carlsberg-group` is already a live alias | Confirm IDs and release boundary before any alias changes |
| Supported modes and default | Modes differ today; “black-oriented” does not determine default appearance | Specify modes/default per theme; do not derive unapproved dark/light palettes |
| Responsive layout breakpoints | Catalogue uses 420/600/760px rules, inspected corporate CSS uses 900px, and Connected Worker has application-specific rem breakpoints | Verify Malty layout guidance; approve a shared breakpoint/reflow contract rather than copying all existing values |
| Status and chart policy | Some current tag combinations have known contrast issues; chart ordering differs | Approve accessible semantic pairs and a stable categorical ordering |
| Component library strategy | A private React/Vite library with bounded components and patterns now exists; external distribution and consumer integration do not | Confirm API ownership, CSS contract, adapter and dependency policy, and release governance; do not infer adoption of Ant Design |
| Accessibility and browser support | Modern CSS is used without a documented support matrix | Confirm WCAG 2.2 AA target, supported enterprise browsers and required forced-colour/reduced-motion behavior |
| Distribution and governance | A private package/build exists, but there is no published artifact or governed release workflow | Confirm source-control home, maintainer, registry, provenance, release/version policy and migration from copied CSS to package consumption |
| Legacy theme compatibility | Current IDs, aliases, files and copied consumer snapshots may be in use; their future guarantee is not established by references | Preserve them now; confirm deprecation window, version boundary and opt-in migration before any breaking change |
| Legacy/reference visibility | Seven options currently expose useful comparisons: two official, three legacy and two application previews | Keep only the two official proposals in the primary group; retain legacy/reference access during an agreed transition period |
| Agent rollout | AID currently advertises three experiences with copied exports | Coordinate the two-choice guidance and token release; preserve existing application decisions |

**Next step:** continue source verification and resolve the pending design and
delivery decisions; then authorize the external consumer pilot and accessibility
and visual validation needed for a governed release. The repository library and
catalogue implementation already exist, but this assessment does not approve
design values or authorize external integration, publication or production use.
