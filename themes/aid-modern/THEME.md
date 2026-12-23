# Carlsberg AiD Modern theme: source-backed proposal

Date: 2026-12-21  
Status: discovery draft; not an approved theme or implementation contract  
Extends: [Design system architecture](../../DESIGN_SYSTEM_ARCHITECTURE.md).  
Companion: [Carlsberg Group proposal](../carlsberg-group/THEME.md).

## Purpose and boundaries

Define the missing Modern proposal for the same two-theme system, without
changing existing theme files or beginning Asset Criticality Assessment (ACA)
implementation. Montserrat, black/neutral direction, top-first navigation,
left-navigation alternative and explicitly themed search/dropdown surfaces
are requester requirements. Unavailable values and unresolved approvals stay
pending; the existence of this proposal does not authorize implementation.

## 1. How to read this specification

- **Verified observation (V):** a declaration, source structure or computed
  property actually inspected at the named location. Not design approval,
  proof of M3 equivalence, accessibility certification or proof of a loaded font.
- **Proposed adaptation (A):** a recommendation based on evidence, including
  assigning an existing concept to a new semantic role. Not an approved token.
- **Pending confirmation (P):** missing authoritative evidence, conflicting
  observations or a decision needing product/design/accessibility/engineering
  approval. No invented fallback value is supplied.
- **Requirement (R):** the requester's direction: Montserrat; modern black and
  neutrals; top navigation preferred; left navigation alternative; appropriate
  themed/tinted dropdown and search surfaces; shared foundations.

Numerical values in this document are **observations**, not newly approved
dimensions. V describes evidence; A/P describes proposed adoption. Missing M3
evidence does not make an application or current token value authoritative.

### Source authority and conflict rules

This proposal applies the requested property-scoped policy within the
[two-theme architecture](../../DESIGN_SYSTEM_ARCHITECTURE.md).
It extends, rather than replaces or edits, that document and the
[Group proposal](../carlsberg-group/THEME.md). The latter supplies the matching
specification structure, not an automatically inherited palette or size scale.

| Source | Authority | Conflict rule |
| --- | --- | --- |
| Malty 3.0 (M3) | Shared foundations, approved base theme principles and **all current colour values**, including text, surfaces, semantic states, charts and interactive pairs | Verify the actual foundation/theme role and mode. An application comment saying "Malty" is not a variable export; missing values remain P |
| Portfolio Hub local source (PH / PH-C) | Primary visual application reference for Modern | Use its neutral hierarchy, composition and state-role relationships within M3. Record divergence; neither screenshots nor app tokens override verified M3 |
| Existing AiD (AID / CAT) | Current portable theme, specimens and consumer compatibility reference | Preserve its existing public interfaces/behavior until migration is approved. It documents current implementation, not a second authority over M3 or the PH direction |
| Connected Worker (CW / CW-UI) | Cross-application validation of anatomy, states, context handling and preferences | Validate coverage, do not import green branding, typography, radius or semantic tints by convenience |
| Ant Design (ANT) | Interaction and functionality reference only | No branding, palette, token, sizing, shadow, radius, icon asset or dependency adoption. Reference coverage is not tested accessibility |
| Live Portfolio Hub page (LIVE) | Separate runtime visual/computed observation | Use only as bounded application evidence. It is not proven to run PH's local revision; differences remain explicit, not reconciled by guessing |

R defines the target direction but does not prove a source value. A conflict
between a requirement and a verified foundation must be surfaced for approval.
Recency, CSS cascade order, majority agreement and nearest-looking colours are
not conflict-resolution rules.

### Property-level authority and evidence status

Shared describes the eventual contract across Group and Modern, not a claim
that either proposal's pending measurements have already been approved.

| Property | Scope | Authority and inspected evidence | Target status / conflict routing |
| --- | --- | --- | --- |
| Colour roles, semantics, categorical order | Shared meanings; permitted theme expression | M3; PH/AID/CW exact values V as application evidence | Current M3 values/pairs/order P; C1/C8/C14 |
| Page/card/control/popup surfaces | Shared role vocabulary; Modern neutral expression | M3 colours; PH neutral stage/card/filter concepts V; R tinted controls | Role separation A; exact mappings P; C2/C3/C4 |
| Typography | Shared hierarchy; mandated Montserrat | M3 foundations; PH CSS/controls and AID font declaration V; R | Role adoption/weights/fallbacks P; C9/C10/C18 |
| Spacing/grid/breakpoints | Shared foundation | M3; AID named steps, PH shell/utility classes V | M3 equivalence and numeric breakpoint contract P; C11 |
| Control size/density | Shared behavior/size vocabulary | M3; PH responsive size classes vs CAT min-height V | Density/touch mapping P; C12 |
| Shape and borders | Shared roles; theme expression only if permitted | M3; PH/AID 16px role observations, CW alternatives V | Modern candidate A; adoption P; C5 |
| Elevation/transparency/motion | Shared depth/preferences; Modern recipe assignment | M3; PH layered shadows/preferences, AID tokens V | Context-specific candidates A; targets P; C6/C13/C16 |
| Buttons/forms/search/data | Shared anatomy, states and interaction | PH-C primary, CW-UI validation, ANT behavior | Reuse candidates A; complete accessible state matrices P |
| Navigation | Shared layout behavior; Modern neutral roles | R top-first/left alternative; PH shell V, CW context rebinding V | Preferred direction required; target header/left geometry and contract P; C4/C11 |
| Dialogs/feedback | Shared behavior; Modern surfaces | PH-C anatomy/portal roles V, ANT interaction | Visual/context/state mappings P; C7/C8 |
| Icons/imagery | Shared asset governance; contextual expression | PH-C Lucide imports/brand component V | Approved asset family/version/rights and geometry P; C17 |
| Mode support, compatibility, distribution | Shared delivery contract | Requires explicit product/engineering approval | Pending; C7/C15/C19/C20; examples are not decisions |

## 2. Source register and accessibility

Inspected on 2026-12-21. Accessibility in this heading means **source access**,
not a completed accessibility audit. Local sibling links are evidence, not
runtime dependencies or assets distributed with the theme.

| ID | Source and locator | Access and inspection | Evidence boundary |
| --- | --- | --- | --- |
| R | Request for this document | Available; requirements summarized above | Product requirements, not extracted measurements |
| M3 | [Malty 3.0 supplied Figma reference](https://www.figma.com/design/364pOAA9SI9kB856FKhdHH/Malty-3.0?node-id=4343-3042&m=dev) | **Partially accessible.** Shared editor DOM and canvas overview inspected. Themes inventory includes `Brand Theme / Colours / Malty` with mode label `malty`, separately from `Brand Theme / Colours / Carlsberg` / `carlsberg`. Selected supplied node is the Carlsberg section, not Malty. Attempting to select the Malty layer from the exposed accessibility tree timed out | No exact M3 Malty token values, state variables, typography metrics or breakpoint ranges verified. Canvas overview is not a readable variable export; no screenshot sampling or Figma application-internal state extraction |
| PH | [Portfolio Hub CSS snapshot](../portfolio-hub.css) and local application stylesheet (local source: `../../../coe-portfolio-hub/src/styles.css`) | Available; complete stylesheet inspected. Files are byte-identical at inspection. Locators below name `:root`, `.dark`, `@theme inline` and component selectors | Primary Modern visual direction; the comment "Malty foundations" is an app assertion, not M3 provenance |
| PH-C | AppShell / PageHeader (local source: `../../../coe-portfolio-hub/src/components/coe/app-shell.tsx`), Ideas catalogue (local source: `../../../coe-portfolio-hub/src/routes/ideas.index.tsx`), FilterSelect (local source: `../../../coe-portfolio-hub/src/components/ui/filter-select.tsx`), Button (local source: `../../../coe-portfolio-hub/src/components/ui/button.tsx`), Input (local source: `../../../coe-portfolio-hub/src/components/ui/input.tsx`), Select (local source: `../../../coe-portfolio-hub/src/components/ui/select.tsx`), Table (local source: `../../../coe-portfolio-hub/src/components/ui/table.tsx`), Card (local source: `../../../coe-portfolio-hub/src/components/ui/card.tsx`) | Available; component definitions, class recipes, search/filter composition and header/navigation inspected | These are sibling React/Tailwind/Radix implementations, not portable components already published from this catalogue |
| PH-O | Dialog (local source: `../../../coe-portfolio-hub/src/components/ui/dialog.tsx`), Popover (local source: `../../../coe-portfolio-hub/src/components/ui/popover.tsx`), Alert (local source: `../../../coe-portfolio-hub/src/components/ui/alert.tsx`), Toaster (local source: `../../../coe-portfolio-hub/src/components/ui/sonner.tsx`) | Available; portal/anatomy/state/surface recipes inspected | Source-level structure, not proof of keyboard/focus correctness in a running local build |
| PH-F | Root font link (local source: `../../../coe-portfolio-hub/src/routes/__root.tsx`), ThemeProvider (local source: `../../../coe-portfolio-hub/src/components/theme.tsx`), VoiceSearch (local source: `../../../coe-portfolio-hub/src/components/coe/voice-search.tsx`) | Available; font request, mode class/storage behavior and voice-search component inspected | Font request is not proof every weight/script rendered. Speech behavior is an optional application feature, not a required theme function |
| AID | [Canonical tokens](../../tokens.css), [generated AiD export](../aid.css) | Available; `[data-theme="aid"]`, dark overrides and shared `[data-theme]` rules inspected | Existing implementation evidence; no new `aid-modern` runtime selector currently defined by this proposal |
| CAT | [Catalogue CSS](../../styles.css), [HTML](../../index.html), [controller](../../main.js), [README](../../README.md) | CSS recipes and responsive rules, HTML theme choices/downloads and controller inspected; README is contextual documentation | HTML/CSS specimens, not a complete component library. Catalogue typography/layout are not product defaults |
| GEN | [Portable generator](../../scripts/generate-theme-tokens.cjs), [application preview generator](../../scripts/generate-app-theme-previews.cjs), [preview output](../../app-theme-previews.css), [tests](../../tests/tokens.test.cjs) | Generation code and existing test assertions inspected; preview maps application aliases, not full component CSS | Generated values/12% semantic background mixes are adapter output, not independently verified source values or a design approval |
| CW | [Connected Worker CSS snapshot](../connected-worker.css) and CarlShare application CSS (local source: `../../../carlshare (15) 1/src/styles.css`) | Available; theme roots, font/radius aliases, dark values, topbar context and preference rules inspected. These files are byte-identical | Implementation validation; several `--cb-*` / elevation aliases are external and not self-contained primitives in this file |
| CW-UI | CarlShare Input (local source: `../../../carlshare (15) 1/src/components/ui/input.tsx`), Select (local source: `../../../carlshare (15) 1/src/components/ui/select.tsx`), SearchableSelect (local source: `../../../carlshare (15) 1/src/components/carlshare/SearchableSelect.tsx`) | Group-discovery context plus direct reads of Input/Select trigger and SearchableSelect in this task; distinguishes input/selection/search roles | Source-level validation, not authenticated CW workflow testing. No CW values promoted to Modern authority |
| LIVE | [Shared running Portfolio Hub page](http://localhost:3000/ideas) | Available; visual screenshot, page structure and computed body/header/title/search/select properties inspected in light mode at `1152 x 720` CSS viewport | Runtime/revision not established. Its body font and some size/navigation details differ from PH-C; do not claim local source browser QA or copy displayed personal/business data |
| ANT | Official [Select](https://ant.design/components/select.md), [Input](https://ant.design/components/input.md), [Modal](https://ant.design/components/modal.md), [Button](https://ant.design/components/button.md), [Table](https://ant.design/components/table.md), [Menu](https://ant.design/components/menu.md) | Available; introductory usage and early examples inspected in this task. Documentation navigation reports `6.7.4`; URLs are rolling, not a pinned package | Value-selection vs editable-input distinction, search/clear/disabled/loading, action hierarchy, table capabilities, top/side navigation and modal flow inform coverage. No Ant visual values or example timing adopted |
| GROUP / ARCH | [Group proposal](../carlsberg-group/THEME.md), [architecture](../../DESIGN_SYSTEM_ARCHITECTURE.md) | Available; evidence taxonomy, shared-vs-theme boundary, unresolved decisions and implementation assessment consulted | Companion proposals, not approved foundations. Group's PDF-derived sizes/colours do not automatically become Modern values; no existing document is modified here |

No separate inspectable M3 variable export or packaged M3 token source was
identified in the design-system folder inventory. The local `malty.css` is
an existing generated catalogue theme, **not an export from Figma M3**.
The Carlsberg Group PDF is not added as an independent Modern colour or
component authority; any guideline promoted to a shared foundation requires
the same M3 compatibility decision for both themes.

### Snapshot identity and provenance

PH checkout HEAD at inspection: `83324052c450ce2deb9a7f53aa18e0e35bba17b2`.
Unrelated untracked files were present; no claim that the entire environment or
the shared running server is pinned to that revision. The hashes identify the
specific local files inspected, including snapshots without Git history.

| Inspected file | SHA-256 |
| --- | --- |
| PH snapshot and local stylesheet (same content) | `56fafc11a5761572de28d9bdacb64ddaebadde651d02ae1e203a9a4391082e0e` |
| PH-C AppShell | `8a3a40fc4cecea6127c07124d2298702bfdbf311e9e02cb03f55f698280d2390` |
| PH-C Ideas catalogue | `7842ae0337fc2e876245f9d5fd451b1ae1b2dbe0d642fc252567d6669d031faf` |
| AID canonical tokens | `44f9351344cf59daee9b775b15abc0be883ead13ff89add7ddda3c20f3fcdeaa` |
| AID generated export | `7f45aae9bad95f548941ad04f0eb5f266029f59dc02c17a07e642bb2e7053aa1` |
| CAT stylesheet | `595fd488e3b03e633d949d5a1db342c87958f4dddf9e780afa791e375ba3433b` |
| CW snapshot / CarlShare application CSS | `2779f264a3d8f8dd81b3f583c97544ba986f9cc49c26341ba618b9c230ed1d0b` |

### Runtime visual observation and source mismatch

LIVE visibly uses a charcoal topbar, light neutral stage, white raised cards,
strong Montserrat-looking headings, yellow current-navigation underline and
tinted search/filter fields. These are visual relationships; exact values below
come from computed styles, **not sampled pixels**.

| LIVE element | Exact computed observation | Interpretation / limit |
| --- | --- | --- |
| Body | Background `rgb(240, 242, 243)`; font `"Inter Variable", Inter, "Segoe UI", Arial, sans-serif`, `16px / 24px`, weight `400`; colour `rgb(36, 31, 27)` | Conflicts with local PH's body Montserrat/foreground rule; body is not proof all content uses the Modern font |
| Header | Background `rgb(33, 40, 51)`; foreground `rgb(215, 224, 226)`; height `80px`; Montserrat Variable stack | Confirms live neutral topbar, not exact provenance of PH's utility-class implementation |
| Page h1 | Montserrat Variable stack; `28px / 32px`, weight `900`; colour `rgb(33, 40, 51)` | Matches some PH-C title intent; does not establish a full type scale |
| First search input | Background `rgb(240, 242, 243)`; `14px / 21px`, weight `400`; height `36px`, radius `16px`, padding `0px 12px 0px 32px` | Concrete tinted-control evidence in one light context; not a universal touch target/padding |
| First native select | Same neutral fill; `12px / 18px`, weight `400`; height `36px`, radius `16px`, padding `0px 36px 0px 12px` | Closed-control evidence only; native OS popup appearance/keyboard behavior not tested |

No state-changing action was taken on business data. Dark mode, popup-open,
hover/focus, small-viewport and assistive-technology behavior were not exercised.
The browser font readiness probe is not sufficient proof of every rendered font
face; computed family declarations likewise do not prove glyph-by-glyph usage.

## 3. Coherent proposed standard

1. Use PH's black-oriented **charcoal/neutral** hierarchy as the visual
   direction, with exact approved colours supplied by M3. Observed `#212833`
   is not pure black; no new `#000000` brand primitive is invented (R, A).
2. Use Montserrat throughout working UI, controls, tables, feedback and portals,
   not only headings. Preserve semantic hierarchy rather than importing a
   marketing display treatment into every label (R).
3. Prefer neutral top navigation with separate content and action regions;
   support left navigation using the same semantic roles, not a green second
   skin. Selection, mode and navigation context are distinct concepts (R, A).
4. Use light/dark-neutral **role concepts** for page, raised card, field/search
   well, popup and inverse navigation. White cards may be observed content
   surfaces; that is not permission for plain white/black dropdowns (R).
5. Keep hierarchy restrained: readable data, consistent roundness and contextual
   depth. PH's exact `16px` radii and layered shadows are A candidates, not
   evidence that M3 specifies them.
6. Preserve shared feedback meanings, categorical chart roles and non-colour
   state cues. Yellow navigation/gate accents and business tags are not a
   universal warning or brand palette (A).
7. Leave unknown values unmapped and block their future implementation until
   verified/approved. Do not mix the Group palette with Modern simply to fill
   gaps or assume every existing AiD override should survive.

### Selection and application boundary

Current AID selection is `data-theme="aid"` with optional `data-mode="dark"`;
PH application source uses root `.dark`; the catalogue's PH adapter uses
`data-theme="portfolio-hub"` and `data-mode`. These are **existing mechanisms**,
not equivalent implementation contracts.

Propose retaining the framework-neutral theme/context mechanism (A).
This document path does not create `data-theme="aid-modern"`, rename `aid`,
remove any dropdown option, change defaults or add a runtime switcher to
future applications. Canonical ID, aliases, scope/portal inheritance and mode
policy remain P. An agent selecting an experience during application planning
does not imply end-user runtime switching.

Navigation must have its own foreground/background/indicator roles. Do not
bind a persistent charcoal header directly to a primary-action pair that
inverts in dark mode. Container-scoped themes must explicitly propagate to
body-portalled menus/dialogs; root-scoped inheritance alone does not solve
mixed-theme or inverse-context portals.

## 4. Colours and role candidates

### 4.1 Primary and secondary brand palette

All exact values in this section are V from PH/AID, **not approved M3 values**.
Keep the source name and context; final mappings are P. No full official
Modern secondary brand palette can be extracted from these implementations.

| Observed role | Exact PH evidence and locator | AID comparison | Scope / proposed mapping |
| --- | --- | --- | --- |
| Charcoal action / ink | `:root --primary`, `--ink`, `--intake-ink`: `#212833` | `--ds-primary`, `--ds-text`: `#212833` | Modern visual direction; exact M3 primary/text primitives P |
| On-charcoal action | `--primary-foreground`, `--ink-foreground`: `#ffffff` | `--ds-on-primary: #ffffff` | Paired role, not every content/control background |
| Primary hover | `--primary-hover: #314550` | `--ds-primary-hover: #314550` | Interactive-role candidate; contrast/states and M3 equivalence P |
| Inverse primary | `.dark --primary: #ffffff`, `--primary-foreground: #212833`, hover `#d7e0e2` | Matching AID dark overrides | Context-specific observation; does not mean header should invert |
| Current navigation / gate accent | `--nav-indicator: var(--gate)`, `--gate: #ffca2b`, on-gate `#212833` | `--ds-indicator: #ffca2b` | Distinct navigation/gate use; not a second brand primary or proof of warning equivalence |
| Focus | Light `--ring: #4b87c5`; dark `#8fbcd3` | AID `--ds-focus` matches | Shared visible-focus role with permitted theme expression; exact pairs P |
| Discovery / execution accents | `--discovery: #4b87c5`, dark `#8fbcd3`; `--execution: #0ac39b` | No equivalent general foundation pair in AID | Domain-specific source roles; do not promote to shared secondary brand swatches |

No brand proportions, official neutral ramp, hover derivation formula or
approved accent allocation is verified from M3. Do not generate lighter/darker
steps or sample a logo/image to complete them.

### 4.2 Backgrounds, surfaces, text, borders and dividers

Source: PH `:root` / `.dark`; AID `[data-theme="aid"]` / dark overrides.
Shared role names are reusable concepts; Modern colour expression remains P.

| Role | Light observation | Dark observation / inheritance | Proposed use and evidence limit |
| --- | --- | --- | --- |
| Page stage | PH `--background`, `--portfolio-stage`, `--intake-stage`: `#f0f2f3`; AID `--ds-bg` same | `#212833` | Neutral page foundation concept, M3 mapping P |
| Content card | PH `--card`, `--workspace-glass`: `#ffffff`; AID `--ds-surface` same | `#212833` | Raised content surface; does not settle search/popup fill |
| Muted / secondary surface | PH `--muted`, `--secondary`, `--accent`: `#f0f2f3`; AID `--ds-surface-muted` same | `#314550` | Distinct role from main card even where values coincide |
| Search / native filter | PH `--catalogue-filter: #f0f2f3`, used by Ideas input and FilterSelect | `#212833` | V tinted light implementation. A explicit field/filter role; exact final M3 fill and dark separation P |
| Custom popup | PH `--popover: #ffffff`, foreground `#212833` | `#212833` / `#ffffff` | Observed plain fills conflict with desired explicit tinted popup recipe; not adopted unchanged |
| Main text | PH `--foreground: #212833`, AID `--ds-text` same | `#ffffff` | Main/inverse role; verify pairings across contexts |
| Supporting text | PH `--muted-foreground: #314550`, AID same muted text | `#d7e0e2` | Muted is not disabled; approval/contrast P |
| General divider/border | PH `--border: #d7e0e2`, AID `--ds-border` same | `rgba(255,255,255,.25)` in PH, equivalent `rgb(255 255 255 / 25%)` in AID | Do not assume a subtle divider is a sufficient control boundary |
| Input boundary | PH `--input: #668494`, also `--intake-line` | PH `--input: #9db3bf`; intake line remains white at `.25` alpha | No separate portable AID input-border role; using `--ds-border` everywhere loses the distinction |
| Neutral interaction hover | PH `--interactive-surface-hover: #d7e0e2` | `#314550` | Selected/hover/focus must remain distinct despite shared source fill |
| Navigation | PH `--sidebar: #212833`, text `#d7e0e2`, accent `#314550`, accent text `#ffffff`, border `#668494`, primary/ring `#8fbcd3` | No `.dark` sidebar overrides in PH; values inherit | Token name says sidebar but AppShell uses it on topbar. Future navigation role should be layout-independent |
| Process panel | AID `--ds-process-surface: rgb(255 255 255 / 84%)` | `rgb(44 51 61 / 84%)` | Specialized translucent specimen, not universal panel/search surface |

PH `.portfolio-background .coe-main :is(.bg-card, .bg-background)` sets the card
fill and layered shadow on a broad selector. That can override intended
background roles; it does not affect `bg-catalogue-filter` by that selector.
Document recipes by semantic context rather than inheriting this broad rule
into every future component. Portals outside `.coe-main` are not styled by it.

### 4.3 Semantic colours: unresolved shared contract

System meanings are shared. Do not substitute green/gold decorative brand
swatches or business phases for verified M3 feedback roles.

| Meaning | V in PH | V in AID | Required resolution |
| --- | --- | --- | --- |
| Success | `--success: #1bd665`, soft `#cdfadf`; catalogue savings separately `#17B66C` | `--ds-success: #166a3a`, background `#cdfadf` | Exact M3 text/icon/fill/soft pairs P; source difference is substantive, not a casing change |
| Warning | `--warning: #ffca2b`, soft `#fff3d0`; gate also uses yellow | `--ds-warning: #6a4c00`, background `#fff3d0` | Separate warning text from indicator/gate fill; no automatic role conflation |
| Error / destructive | `--destructive: #f45f5e`, foreground `#212833`, soft `#ffe1e1` | `--ds-danger: #9c2525`, background `#ffe1e1` | Distinguish action, icon, text, border and validation contexts; confirm all M3 pairs |
| Information | PH has discovery accent and a default Alert but no dedicated general info pair in the inspected roots | No dedicated `--ds-info` pair | Role may be needed; exact values P, not borrowed from focus/discovery |
| Disabled | PH controls generally opacity `50%`; intake action `.4`; voice control `40%` | CAT button opacity `.48` | One semantic policy needs confirmation. Opacity alone does not document disabled/read-only behavior |
| Read-only | No complete common visual matrix identified in inspected PH/AID controls | No dedicated portable recipe | P, distinct from disabled and still readable/copyable where appropriate |

PH utility selectors change status text to `--ink` on soft backgrounds;
`.coe-status-tag`/`.coe-state-tag` and individual tag selectors add other
overrides. This context changes actual rendered pairs; comparing primitive
hexes alone is not a contrast audit. Dark mode does not comprehensively
override semantic primitives in either source.

The GEN preview adapter synthesizes success/warning/danger soft backgrounds
using `color-mix(... 12%, surface)`. Those tints are adapter inventions relative
to the input primitives, not M3 evidence and not authoritative PH semantics.

### 4.4 Colour remapping and approval register

| Source family | Why it must not silently become the target | Required source/approval |
| --- | --- | --- |
| PH/AID charcoal, neutral, white and accent values in 4.1-4.2 | Matching application tokens do not establish current M3 role/version | Verified M3 Malty-theme primitives, modes, semantic aliases and permitted Modern adaptation |
| PH vs AID semantic foreground differences in 4.3 | Same soft backgrounds conceal different intended text/fill responsibilities | M3 state-pair matrix plus context-specific contrast measurements |
| AID `--ds-progress: #1e64aa`, track `rgb(30 100 170 / 20%)` | Existing AiD specimen uses blue independent of primary/chart roles | Approved shared progress/track role; do not infer brand blue from a generic progress bar |
| PH categorical chart values in 7.8 | App category sequence is not an approved M3 sequence | M3 chart palette/order plus non-colour differentiation and mode checks |
| PH/AID workflow tags in 7.8 | Domain colours/labels are not system semantics or universal brand tokens | Domain owner mapping and M3 permitted categorical/semantic usage |
| CW green/OKLCH colours, including high-contrast overrides | Validation source belongs to a different application direction | Retain behavior lessons only; never use as a Modern palette fallback |
| Shadow tints, alpha overlays, white mixes and dark highlight gradient | Colour authority applies to translucent/composite treatments too | M3-compatible depth/colour policy and measured composite pairs; not new sampled or calculated replacements |

No exact target colour is approved by this proposal, including apparently
unchanged white, charcoal and muted neutrals.

## 5. Typography and hierarchy

### 5.1 Family

| Evidence / rule | Observation | Proposed target |
| --- | --- | --- |
| R | Montserrat required | Montserrat across UI and overlays, not headings only |
| PH `@theme inline` | `--font-sans` and even `--font-mono`: `"Montserrat", ui-sans-serif, system-ui, sans-serif` | A: consistent working UI family; tabular figures need not use monospace |
| AID `--ds-font` | `"Montserrat", system-ui, sans-serif` | Reuse role interface; approve one fallback/script policy |
| PH-F root font link | Google Fonts stylesheet requests weights `400;500;600;700;900`, `display=swap` | V delivery request, not license/availability confirmation. Numeric `800` also appears in KPI CSS but is not in this requested list |
| CW | Sora display and Manrope body, with Noto Sans/Noto Sans SC fallbacks | Do not copy family choices; multilingual handling is validation evidence only |
| LIVE | Body Inter stack, header/title/input/select Montserrat Variable stack | Runtime mismatch remains C18; no confirmation of a local PH rendered build |

P: approved self-hosted/CDN source, redistribution/license terms, variable/static
assets, actual weight/style availability, supported scripts/fallbacks, numeral
coverage and font-loading failure strategy. A requested or declared family
does not prove a font was downloaded or every glyph uses it.

### 5.2 Exact inspected PH and catalogue hierarchy

These are V observations, not a new shared scale or final Modern role naming.
Keep source utility classes where numerical Tailwind resolution was not
independently verified. Do not assume root `rem` always equals a fixed pixel size.

| Source role / locator | Exact observed declaration | Mapping recommendation / gap |
| --- | --- | --- |
| PH base body | `line-height: 1.5; letter-spacing: 0`; `font-sans` | Shared body role candidate, font size not specified by that rule alone |
| PH-C PageHeader h1 | `text-2xl font-black leading-7 md:text-[28px] md:leading-8` | Modern working title candidate; LIVE independently observes `28px / 32px`, weight `900` at its viewport |
| PH `.coe-main h2` | `1.125rem / 1.375rem`, weight `900` | Shared section-heading mapping P against M3 |
| PH `.coe-main h3` | Weight `700`; no universal size in this rule | Do not invent a full h3 size from weight alone |
| PH `.coe-kpi-value` | `24px`, weight `800`, line-height `1`, tracking `-0.025em`, tabular numerals | Numeric emphasis role; font asset/weight availability and truncation/zoom P |
| PH home KPI override | `.home-kpi-value`, `.home-chart-grid .coe-kpi-value`: `28px` | Contextual numeric variation, not every KPI/title |
| PH home KPI title | `12px / 16px`, weight `700`, uppercase | Label role candidate; localization/small-text review P |
| PH KPI label | `11px`, weight `400`, muted foreground | Small metadata observation, not an accessible minimum |
| PH `@utility eyebrow` | `0.6875rem`, weight `700`, tracking `0`, uppercase | Distinct from catalogue's tracked labels |
| PH tag | `12px / 18px`, weight `600`; status/state overrides `700` | Domain tag context, not a global label weight |
| PH-C Button / Input | Button `text-sm font-bold`; Input `text-base md:text-sm`; focus/disabled state classes | Responsive working-control type, not a separately approved scale |
| CAT body | `400 15px/1.6 var(--ds-font)` | Catalogue default differs from app hierarchy; not target body authority |
| CAT h1 / h2 / h3 | h1 `clamp(38px,5vw,56px)` weight `700`; h2 `clamp(27px,3vw,34px)`; h3 `18px`; shared heading line-height `1.2`, tracking `-.025em` | Catalogue display hierarchy, not working-app headings |
| CAT type specimens | Display `clamp(28px,4vw,48px)` / `1.15`, tracking `-.03em`; heading `32px`; subheading `20px` | Display examples, not M3 typography extraction |
| CAT AiD KPI specimen | Value `28px`, weight `800`, line-height `1`; labels `11px` | Related to PH numeric emphasis but not exact role equivalence |

PH sets `.coe-main .tracking-tight`, `.tracking-wider`, `.tracking-wide` to zero;
the rule does not remove every possible explicit tracking class (e.g. header
subtitle uses `tracking-[0.15em]`). Do not call all source text untracked.
CAT code examples use a monospace stack; R Montserrat UI does not automatically
require code samples or machine-readable content to lose their appropriate face.

### 5.3 Shared hierarchy adoption and unresolved metrics

**A:** distinguish application title, section title, body, control label,
metadata and numeric display; use one M3-backed shared hierarchy across themes.
Montserrat is resolved as R, while the PH metric-to-M3 role mapping remains P.
Do not silently union PH, CAT and the Group PDF table into a new type scale.

**P:** exact role sizes/leading/weights, named density variants, fluid vs stepped
responsive type, uppercase restrictions, long/translated label wrapping,
numbers/accents and zoom. Small `11px` metadata, compressed KPI leading and bold
display are observations, not accessibility approval. No missing tracking
value, numeric weight or headline level is invented.

## 6. Spacing, sizing, shape, elevation and motion

### 6.1 Shared foundation candidates

| Property | Exact V evidence and locator | Scope / target status |
| --- | --- | --- |
| Named spacing | AID shared `--ds-space-1..8`: `4,8,12,16,24,32,48,64px` | Shared contract candidates, M3 equivalence P. Not evidence of a universal 8px-only scale |
| Content width | AID `--ds-content-width: 1280px` | Named interface candidate; not same role/value as shell or main below |
| PH app shell | PH-C AppShell header/main `max-w-[1440px]`; main `px-4 py-8 md:px-6 xl:px-8`; wrapper `min-h-20`, wrapping and gap classes | Contextual app composition; shared container/breakpoint contract P |
| CAT shell | `.shell` max `1600px`, columns `220px minmax(0,1fr)`, gap `50px`, padding `48px 4% 0`; main max `1040px` | Catalogue reading layout, not official app grid/left-nav widths |
| Control sizes | PH-C default Button/Input/Select `h-12 md:h-10`; small button `h-12 md:h-8`; XL `h-14`; native filter/Ideas search `h-9` | Source classes preserved. Do not mistake compact search/filter for every input or infer pixel breakpoints from device names |
| CAT controls | `.button` / form controls min-height `44px`; button `10px 18px`, fields `10px 14px` padding | Conflicting specimen density; not a second Modern standard |
| Panels | PH `.workspace-panel`: `p-4 sm:p-6`; PH Card subregions `p-6`; CAT examples `24px` | Contextual padding candidates; density/localization/reflow review P |
| Tag geometry | PH tag gap `6px`, min-height `28px`, padding `4px 12px`; border `1px` except status/state overrides | Domain data-display geometry, not an accessible action target |
| Responsive observations | PH uses `sm/md/lg/xl` utility variants; CAT queries `760px` / `420px`; CW queries `63.999rem` and short-height `28rem` | M3 numeric breakpoint ranges unverified. Do not combine source media queries or claim Tailwind defaults as the new contract |

No verified Modern fluid column count, gutter schedule, outer-margin scale,
left-nav width, mobile transformation or chart minimum size is established by
these observations. Coordinate shared foundations with Group via M3 rather than
independently choosing different breakpoint/spacing contracts.

### 6.2 Shape, borders and elevation

| Property | Exact V source evidence | Proposed scope / unresolved point |
| --- | --- | --- |
| Modern shape | PH `--radius`, `--workspace-card-radius`, `--workspace-control-radius`, `--intake-radius`: `16px`; AID control/card radii `16px` | A Modern rounded-expression candidate; M3 permission/mapping P, not an instruction to apply 16px to every icon/pill |
| Radius aliases | PH `--radius-md` maps control, `--radius-lg` card; sm/xl/2xl/3xl map base `--radius` | Preserve semantic distinction despite equal observed values. CW derives sizes from `0.75rem` instead |
| Scope overrides | PH `.coe-main` targeted rounded/card/control selectors; CAT 999px badges and progress roundness coexist with 16px controls | Broad overrides can flatten intended shapes. Approve explicit recipes; do not global-replace every radius |
| Borders | PH intake glass and tags `1px`; PH-C border utilities; CAT fields/cards `1px` | Width/role mapping P; distinguish subtle divider from control boundary and selected outline |
| PH workspace shadow | `.coe-main :is(.bg-card,.bg-background)`: `inset 0 1px 0 var(--workspace-glass-highlight), 0 4px 16px -6px var(--workspace-glass-shadow), 0 1px 3px var(--workspace-glass-shadow)` | Layered candidate for content panels only, not universal elevated fields/popups |
| PH shadow colours | Light highlight `rgba(255,255,255,.9)`, shadow `rgba(33,40,51,.10)`; dark highlight `.10`, shadow `rgba(33,40,51,.50)` | Composite/tint approval and contrast P; exact values not M3 evidence |
| AID card shadow | Light geometry/tints match PH; dark uses `rgb(0 0 0 / 50%)` shadow rather than PH's charcoal | Explicit conflict C6; do not silently select one dark recipe |
| PH primary/secondary/destructive buttons in main | `inset 0 1px 0 var(--workspace-glass-highlight), 0 3px 8px -3px var(--workspace-glass-shadow)` | Separate action-depth context, not same as card or default controls outside main |
| PH library overlays | Popover/Select `shadow-md`; Dialog `shadow-lg`; Card base `shadow` then scoped overrides | Utility names observed; no standalone shadow dimensions or component assignments invented |

PH names several variables "glass", but card/workspace fills are opaque
`#ffffff` or `#212833`. Backdrop filtering alone does not establish translucency.
PH intake uses `blur(5px)`; supported workspace backdrop treatment uses `blur(8px)`
and a dark `rgba(255,255,255,.05)` highlight gradient. AID process specimen uses
`--ds-panel-blur: 8px` with an actually translucent surface.

**A:** restrained neutral surfaces and contextual depth, with opaque alternatives
for preferences/unsupported filtering. Blur, tinted shadows and dark highlight
gradient are optional candidates requiring M3/design approval, not universal
Modern identity requirements. No new elevation ramp is invented.

### 6.3 Motion and preferences

PH `.interactive-surface` transitions background/border `150ms ease`; reduced
motion removes that transition. PH global reduced-motion rules set animation
and transition durations `0.01ms`. Dialog has a `duration-200` utility; its
context does not define every control's motion. AID shared `--ds-duration` is
`180ms`; CAT consumes it for buttons and disables smooth scrolling under reduced
motion. These are competing V observations, not a finalized shared timing scale.

PH reduces backdrop filtering under `prefers-reduced-transparency` or
`forced-colors`; FilterSelect restores native appearance/hides the custom
chevron in forced colours. CW exposes text-size `112.5%` / `125%`,
reduce-motion and high-contrast settings. Retain preference-aware behavior as
a shared candidate without copying CW colour substitutions.

P: approved shared durations/easing, loading/progress transitions, mode-change
behavior, preference/forced-colour requirements and supported browser/input
matrix. No autoplay, animation schedule, blur fallback colour or toast duration
is derived from a screenshot or Ant demo.

## 7. Components and interaction specification

This is **proposal coverage**, not a functioning exported component library.
Each approved recipe must use the shared typography, spacing, semantic states
and explicitly selected theme/context. Source utility classes remain observations.

### 7.1 Buttons and links

| Aspect | V evidence and locator | Proposal / remaining gaps |
| --- | --- | --- |
| Primary | PH-C Button default `bg-primary text-primary-foreground hover:bg-primary-hover`; AID matching neutral roles | A primary-action hierarchy based on Modern neutral direction; M3 exact pairs/states P |
| Outline / secondary / quiet | PH outline uses primary border/background/accent hover; secondary uses secondary pair and shadow; ghost accent hover. CAT secondary uses surface/border, quiet transparent | Name by role/priority, not source-specific variant proliferation. Resolve exact surface/border pairs before export |
| Inverse action | PH AppShell submit action uses sidebar-accent foreground as fill and sidebar as text, independent of global primary | A explicit on-navigation context; do not invert all header roles when primary flips in dark mode |
| Type / dimensions | PH Button `font-bold text-sm`, `gap-2`, default `h-12 md:h-10`, small `h-12 md:h-8`, large `h-12`, XL `h-14`, icons `size-12 md:size-10`; CAT `44px` minimum | Confirm shared size/density vocabulary and accessible targets rather than choosing the catalogue or compact source by default |
| Focus | PH `focus-visible:ring-2 focus-visible:ring-ring`; CAT `3px` outline/offset; PH intake `2px` outline/`3px` offset | One shared visible-focus contract by surface/context P, including inverse and forced colours |
| Disabled / destructive / busy | PH disabled opacity `50%` and pointer suppression, destructive variant; ANT includes loading/danger and duplicate-submit prevention | Separate unavailable vs busy vs destructive semantics. Busy rendering/announcements and all visual pairs P |
| Links | PH link variant underline on hover; native router anchors for navigation; ANT action-priority guidance | Use anchors for navigation and buttons for operations. No blanket uppercase/tracking or all Ant variant adoption |

**A:** prioritize one clear main action per action region and retain visible
secondary alternatives. Confirm pressed, focus-visible, loading and failure
states; neither hover fill nor opacity is a complete state contract.

### 7.2 Inputs and forms

PH Input uses `border-input bg-card`, `px-4 py-2`, `h-12 md:h-10`,
responsive text, placeholder muted foreground, focus ring and disabled opacity.
PH Textarea uses `min-h-24`, `px-4 py-3` and the same roles. CAT uses labelled
fields with general `--ds-border`, surface fill and `44px` minimum. CW-UI
input's transparent fill is a different application recipe, not a Modern rule.

**A:** retain labels, help/error association, required/read-only distinction
and native form semantics. Define field foreground, fill, border, placeholder,
focus, validation and disabled/read-only roles deliberately. Montserrat and
shared size/state vocabulary apply across controls and portals.

**P:** exact M3 form-state pairs, padding/density assignment, label/hint hierarchy,
checkbox/radio/switch geometry, checked/mixed states and submission behavior.
Textareas grow/reflow according to content needs; no universal fixed height,
validation timing or input colour formula is invented.

### 7.3 Dropdowns, selection and search

**R:** themed/tinted backgrounds, not unexamined plain white or black defaults.
The approved tint must come from M3 and a deliberate semantic mapping; the
requirement does not authorize calculating a new neutral.

| Surface / state | V source evidence | Source-backed proposal |
| --- | --- | --- |
| Search / native filter well | PH Ideas search and FilterSelect use `bg-catalogue-filter`; light `#f0f2f3`, dark `#212833`; LIVE confirms light neutral fill | A dedicated field/search/filter role; light implementation supports direction. Exact M3 mapping and dark-context separation P |
| General value selector trigger | PH SelectTrigger `bg-card`; light card `#ffffff`, dark `#212833`; default responsive heights and border-input | Observed recipe conflicts with tinted-control requirement. Do not adopt it unchanged or nominate a new hex |
| Custom popup | PH Select/Popover `bg-popover` with paired foreground; plain white/charcoal source values | A distinct themed popup surface/border/foreground with separation from parent and well; exact M3 tint P |
| Highlight / selected | PH SelectItem focus uses accent pair, checked item has non-colour check; disabled items suppress interaction | Keep active/focused distinct from selected value. Approve pairs/indicator contrast and keyboard behavior |
| Native popup | PH FilterSelect native options; PH CSS sets option background/card foreground | Closed well can be themed; native OS/browser popup rendering cannot be guaranteed. Custom adoption requires a library decision |
| Search anatomy | PH Ideas magnifier, labelled search input, trailing voice action and disclosure; group filters/sort and view tabs | Reuse labelled editable search plus optional trailing action; no mandatory voice/AI feature, product fields or data semantics |
| Searchable selector behavior | CW-UI has current value, groups, clear, no-match and CommandInput; ANT distinguishes Select from editable AutoComplete | Reuse relevant capability distinctions, not a universal option-count threshold or source business search |
| Portal / inverse context | PH custom Select and Popover portal outside parent; CW topbar rebinds context roles | Explicitly propagate selected theme **and context** for scoped themes. A portalled header panel does not inherit its trigger's overrides automatically |

**P behavior checks:** keyboard open/close/navigation, accessible name and
expanded/selected state, search vs value vs action-menu semantics, clear
action announcement, focus return, loading, no results, asynchronous errors/
retry and long/localized values. No search debounce, minimum query length,
popup width/offset/elevation or result-row size is inferred.

PH Popover's observed default `w-72` / `sideOffset=4`, Select's `min-w-[8rem]`
and trigger-width viewport rules are library-context evidence, not new shared
dimensions. PH-C search `h-9` is compact compared with other controls; approval
must consider touch/zoom rather than treating screenshot fidelity as sufficient.

CW-UI declares `SEARCH_THRESHOLD = 8` and comments about conditional search,
but the inspected SearchableSelect renders CommandInput unconditionally and
does not use that constant in its component. This corrects inherited discovery
assumptions for this proposal without editing the Group file or application.
No eight-option behavior is asserted as verified or mandated.

### 7.4 Tables and cards

| Pattern | V evidence | Proposal / pending decisions |
| --- | --- | --- |
| Semantic table | PH Table uses overflow container, semantic head/body/cells, hover `bg-muted/50`, selected `bg-muted`, head `h-10 px-2`, cells `p-2` | Reuse semantic structure/overflow/state concepts. Sort/filter/selection/pagination only when required; ANT describes capabilities, not mandatory features |
| Workspace table overrides | PH `.coe-main thead` muted fill/text, `th` height `3rem`, weight `700`; body row height `3.5rem`; vertical cell padding `.75rem` | Contextual working-table evidence vs base UI/CAT recipes. Confirm common header/data density and responsive/wrapped-content behavior |
| CAT data table | `12px` cell padding, `12px` header text, bottom borders and nowrap | Catalogue example, not authoritative product density or complete sorting/selection implementation |
| PH Card anatomy | Border/card pair, `rounded-xl shadow`; header/content/footer `p-6`, title semibold; scoped card radius/shadow overrides | Reuse content/action separation and neutral summary hierarchy; exact shape/depth/spacing P |
| Workspace panel | `min-w-0 border bg-card p-4 sm:p-6`; explicit workspace card radius | Responsive containment candidate; avoid broad class-selector overrides becoming token definitions |
| KPI / row / tile composition | PH Ideas KPI filters, selectable list/pipeline/tiles, reusable card patterns; LIVE screenshot confirms neutral raised summaries | Reuse visual hierarchy, not business fields, data, all view modes or mandatory card clickability |

Cards need meaningful independent controls/links, not automatic button semantics.
Required data must remain available under truncation/zoom; numeric metadata and
status are not accessible solely by colour. Define empty/loading/error,
overflow/sticky/selection and narrow-screen strategies where needed.
No card min-height, universal aspect ratio, column-count cap or new row density
is invented. Group's PDF densities are coordination evidence only until a
shared M3-compatible decision is approved.

### 7.5 Navigation and layout

**R:** top navigation preferred; left navigation is a documented alternative.

PH AppShell has a sticky `bg-sidebar` header, brand link, primary navigation,
submit/notification/mode/admin utilities and user region. Wrapper uses
`min-h-20`, maximum `1440px`, responsive padding/gaps; navigation becomes a
full-width horizontally overflowing row below other content until `lg`.
Active route adds bold text and a `2px` `--nav-indicator` underline. LIVE
shows an `80px` neutral topbar, but its navigation differs from the local NAV
array, reinforcing the revision boundary.

**A top pattern:** neutral/inverse header with brand, navigation and utilities
as separate regions; explicit current-page plus visible keyboard focus,
with overflow/reflow preserving current-location context. Do not copy four PH
routes, business-user information or feature count as a design-system requirement.
Header colour should remain a navigation role, not the dark-mode primary fill.

**A left alternative:** same font, navigation surface/foreground/current/focus
roles and content-shell relationships, supporting hierarchy when needed.
PH's sidebar tokens are **not** proof of a rendered left navigation component;
CAT's `220px` catalogue sidebar is a reading-navigation example, not approved
product geometry. CW-UI's sidebar dimensions reported in Group remain external
application evidence, not a Modern default.

**P:** left width/nesting/collapse, header height/padding/logo clear space,
mobile transformation, overflow behavior, menu depth, route-state semantics,
accessible skip link and keyboard order, approved breakpoint ranges. ANT
Menu's top/side descriptions inform behavior only. No default mobile bottom
navigation is introduced.

Footer, editorial hero/imagery and masthead geometry are not established as
Modern requirements by the inspected PH/AID sources. Keep optional editorial
patterns separate from the enterprise app shell; assets/licensing remain P.

### 7.6 Dialogs and feedback

PH Dialog uses a Radix portal, title/description, close action, header/footer
composition; overlay `bg-ink/75`, content `bg-background p-6 max-w-lg`,
`shadow-lg`, `duration-200`, `sm:rounded-lg`. PH Popover/Select use popover
roles. AID does not supply a complete dialog component recipe.

**A:** theme overlays deliberately, with Montserrat, shared actions and readable
content hierarchy; confirm/cancel/asynchronous behavior follows the relevant
interaction contract. PH's 75% ink backdrop is source evidence, not approved
M3 opacity or proof of accessible modal behavior. Focus containment/return,
Escape/outside-close, unsaved changes, failed submit and busy-state policies
must be specified/tested. Do not copy Ant example delays.

PH Alert supplies `role="alert"`, default/destructive variants, icon/title/
description layout; Toaster maps toast to background/foreground/border, action
to primary pair and cancel to muted pair. AID/CAT show success/warning/danger
badges but no complete portable toast/alert behavior.

**A feedback:** separate persistent inline/alert, transient toast and blocking
confirmation, with success/info/warning/error meaning and non-colour cues.
Avoid unnecessary assertive announcements for ordinary status updates;
announcement policy is a pending shared accessibility decision.

**P:** responsive width/inset, elevation/radius, backdrop/tint, placement,
dismissal, timing, semantic pairs, focus/announcement and retry behavior.
Progress observed in CAT is `8px` high with rounded track/fill; loading or
completion samples are not a shared timing/value contract.

### 7.7 Common state coverage

| State | V inspected evidence | Remaining work before approval |
| --- | --- | --- |
| Default / inverse | PH/AID light/dark tokens, PH neutral navigation, CW context rebinding | Approved M3 pairs per theme/mode/context; avoid primary/header inversion coupling |
| Hover / pressed | PH primary hover, interactive-surface hover, selected KPI filter styling | Distinct pressed/selected/current treatment and non-mouse indicators |
| Focus / focus-within | PH/CAT competing ring/outline recipes; CW preference handling | One visible shared contract, inverse/portal/forced-colour checks |
| Disabled / read-only | PH opacity/pointer classes, source disabled items | Distinct semantic/readable states; complete matrix and contrast policy |
| Selected / current / expanded | PH select check, active-nav underline, filter aria-pressed and view tabs | Correct roles/state announcements and non-colour differentiation by component |
| Loading / empty / error / success | ANT examples, PH Alert/Toaster, voice unsupported/error states | Component-specific failure/retry/submit prevention, announcements and noncolour cues |
| Preferences / modes | PH/CW reduced-motion/transparency/forced-colour source rules, PH-F mode provider | Confirm support/targets; code presence is not an executed accessibility/mode test |

The same interaction semantics should hold across Group/Modern; deliberate
visual differences must map to approved roles, not fork component logic.

### 7.8 Charts, progress and domain tags

| Pattern / role | Exact V source evidence | Adoption boundary |
| --- | --- | --- |
| Categorical charts 1-5 | PH/AID: `oklch(0.684119 0.162871 155.464)`, `oklch(0.779300 0.113699 219.715)`, `oklch(0.523081 0.157858 255.946)`, `oklch(0.709189 0.162491 60.860)`, `#ebaac5` | Ordered application observations only; no hex conversion or M3 palette/order approval |
| Preview chart export | GEN PH adapter maps only chart 1-3 to `--ds-chart-*`; AID exposes five | Adapter is incomplete evidence for full application chart contract; do not silently drop/replace 4-5 |
| Progress | AID `#1e64aa`, track blue at `20%`, CAT `8px` track, rounded fill | Context-specific observed recipe. Shared M3 progress/track, reduced-motion and accessible value semantics P |
| Stage tags | AID intake `#7b8a88`, assess `#ffca2b`, design `#55c6c4`, build/release `#287ce5`, run `#17b66c` | PH utility stage mapping agrees; workflow-specific, not default system semantics |
| Status tags | AID draft `#287ce5`, active `#17b66c`, blocked/rejected `#ef4444`, decommissioned `#f59e0b`, archived/deleted `#7b8a88` | Current AiD specimen mapping; no approval of domain lifecycle in future apps |
| Additional PH category tones | `#BAA773` brown, `#6F57DB` indigo; other generic blue/teal/green/red/amber/yellow/grey tones | Additional local tags, not an official secondary brand palette |
| Tag backgrounds | PH general tag colour mix tone `4%` into card, dark `10%`; border tone `25%` into transparent; AID tint `4%`/`10%` | Alpha/mix recipes are observed; exact composite/contrast and M3 permission P |
| AI / run tags | PH run white on green; AI white on `--sidebar`; AID AI `#212833`/white and run white | Display conventions only; dark source inheritance may differ. Do not treat an AI badge as evidence of a working AI feature |
| Numeric hierarchy | PH tabular KPI numbers and CAT AiD KPI specimens | Reuse readability/precision concepts; no fabricated thresholds, chart dimensions or data semantics |

**A:** keep categorical data distinct from success/warning/error, use labels/
legends/non-colour cues, and provide access to precise values when needed.
**P:** chart title/axis/legend type roles, spacing/line widths, density/ring
dimensions, tooltip/keyboard interaction, responsive minimums, color order/
contrast and export/accessibility/library contracts. The Group PDF has exact
historical chart specifications, but those are not asserted as verified Modern
or M3 measurements here. Do not copy them to simulate equivalent evidence.

## 8. Conflicts and recommended resolutions

Recommendations are A, not approvals. Owners are roles to assign, not invented
identities. Source observations remain V even while target adoption is P.

| ID | Conflict / exact difference | Recommendation and reasoning | Status / decision owner |
| --- | --- | --- | --- |
| C1 | PH/AID matching neutrals and app comment "Malty foundations" vs unavailable exact M3 Malty variables | Obtain M3 role/mode export; preserve PH direction, no fallback promotion or claim of conformance | P. Malty owner + Modern design |
| C2 | PH/AID light cards/popovers white vs R themed dropdown/search fills | Keep cards separate; define field/search/popup roles with exact M3 values pending. Do not substitute a guessed grey | P mappings, R direction. Design |
| C3 | PH dark filter, page, card and popup all charcoal; AID muted surface differs | Define deliberate contextual separation; no automatic dark tint formula or success-shaped fallback | P. Design + accessibility |
| C4 | AID topbar uses primary which inverts dark; PH header uses persistent sidebar charcoal roles | Prefer dedicated neutral navigation context so actions can invert independently | A direction; P exact contract. Design + engineering |
| C5 | PH/AID control/card 16px vs CW 0.75rem/derived radii; source aliases flatten sizes | Retain Modern roundness candidate but verify M3; behavior shared, visual roles explicit | P. Foundation owner + design |
| C6 | PH dark workspace shadow charcoal at .50 vs AID pure-black shadow at .50 | Record difference; approve one contextual M3-compatible recipe, not last stylesheet wins | P. Design |
| C7 | PH `.dark` class and stored light/dark preference vs AID data-mode and catalogue appearance scope | Separate theme choice/mode/context; preserve current mechanisms until an approved adapter/migration | P. Product + engineering |
| C8 | PH bright success/warning/error vs AID dark text colours on matching soft fills; GEN 12% mixes | Map M3 semantic text/icon/fill/background roles and measure composite pairs; no direct substitution | P. Malty owner + accessibility |
| C9 | PH working headings vs CAT large fluid headings/tracking and Group's pending shared hierarchy | Use M3-backed shared role hierarchy; PH is Modern application direction, not permission for two foundation scales | P. Typography/design |
| C10 | PH requests 400/500/600/700/900 fonts while KPI uses 800; CW non-Montserrat | Honor R Montserrat; verify approved assets/weights and scripts rather than synthesizing or copying CW | P delivery; R family resolved. Typography |
| C11 | AID content1280, CAT shell1600/main1040/left220, PH max1440, differing media/utility variants | Define distinct container/layout roles and shared breakpoints; no merged grid or assumed Tailwind numeric thresholds | P. Design + engineering |
| C12 | PH compact search/filter h-9 vs responsive h-12/md:h-10 controls; CAT minimum44 | Approve density and target policy per input modality; do not force screenshot dimensions everywhere | P. Design + accessibility |
| C13 | PH interactive150ms, AID180ms, Dialog duration-200 and CW preference overrides | One shared motion contract with contextual assignments/reduced-motion coverage | P. Interaction/design |
| C14 | AID/PH five category chart roles vs adapter three, CW different category order | Verify M3 categorical roles/order; preserve categorical vs semantic meaning; no silent truncation | P. Chart design + engineering |
| C15 | Requested `aid-modern` document vs existing `aid` and `portfolio-hub` runtime/export IDs | Path is documentation only; decide canonical ID/aliases/version explicitly and preserve current consumers | P. Product + engineering |
| C16 | PH opaque "glass" card with blur and dark gradient vs AID translucent process surface | Scope treatments to approved contexts, keep opaque fallback; blur is not proof of translucency or mandatory Modern identity | P. Design + accessibility |
| C17 | PH Lucide imports and brand mark vs unverified M3 asset/icon foundation | Verify library/version/asset rights/style; do not infer icon geometry or redistribute branding from screenshot | P. Design/asset owner |
| C18 | LIVE body Inter and source/control differences vs local PH Montserrat implementation | Keep LIVE separate; pin local source/runtime for future QA. Do not modify either during discovery | Source mismatch V; provenance P. Engineering |
| C19 | Working light/dark sources vs no target mode/accessibility decision | Record observations, not implicit support/default approval. Full state/context/mode testing remains required | P. Product + accessibility |
| C20 | React/Radix PH components vs CSS-only catalogue and ANT reference | Reuse semantic CSS/export interfaces; decide adapters/distribution separately, no framework rewrite or Ant dependency inferred | P. Engineering + product |

Conflict process: property/context -> authoritative role -> competing source
evidence -> explicit recommendation -> named approval/version -> authorized
implementation. No averaging, nearest-colour choice, cascade winner or silent
reconciliation. Exceptions must name impact, consumer compatibility and owner.

## 9. Reuse and update assessment

These are future recommendations; **no existing files change in this task**.
Existing implementation describes current behavior, not proposal approval.

### 9.1 Tokens and generation

| Existing surface | Reuse potential | Update / confirmation needed |
| --- | --- | --- |
| AID primary/text/background/surface roles | Framework-neutral semantic interface; PH neutral concepts largely align | Verify each exact M3 value/pair. Add deliberate input/search/popup/navigation/context coverage instead of reusing white card or inverted primary |
| AID font / control-card radius roles | Montserrat declaration and separate shape interfaces | Asset/weight/script and M3 shape permission; equal16px observations do not make roles identical |
| AID shared spacing/content/duration | Existing interface consumed by specimens/exports | Align shared M3 foundations across themes, distinguish container roles, approve motion/density; no independent Modern scale |
| AID semantic tokens | Existing success/warning/danger foreground/background names | Reconcile PH/CW/adapter differences; add info/read-only/state coverage only from approved mappings |
| AID chart1-5/progress/indicator | Already distinguish category/progress/navigation concepts | Verify full M3 category/order and contextual role use; adapter's chart1-3 not enough |
| AID workflow/AI/status tags | Useful optional domain extension interfaces | Do not bake Portfolio business phases/statuses into required foundations; align names/semantics with consuming domain |
| AID card-shadow/panel-blur/process-surface | Existing specialized Modern specimens | Resolve PH/AID dark shadow and opacity conflicts; map explicit depth contexts and opaque preference fallback |
| PH `--input`, `--popover-*`, `--sidebar-*`, `--catalogue-filter` | Missing-role evidence for future portable interface | Rename/map by semantics after approval, not direct copied application names; navigation role should work for top/left |
| Portable generator / export tests | CSS-first reproducible output can remain | Exact legacy selector/output set is enforced. Any official new ID/export needs approved version/test migration, not hand-editing generated files |
| Application preview generator | Useful side-by-side comparison adapter | Root/dark token extraction is not full component CSS; synthetic12% tints and chart truncation must not become source approval |
| Catalogue theme/appearance controller | Existing framework-neutral preview mechanism | Canonical IDs, nesting/portals/modes/defaults need confirmation. No dropdown changes or runtime-switch requirement introduced |

### 9.2 Components and patterns

| Existing item | Reuse | Update / missing coverage |
| --- | --- | --- |
| CAT buttons/forms/panels/table | Semantic CSS examples and download workflow | Bring specimen type/density/state/context coverage into approved shared contract; tinted field/search/popup distinction missing |
| CAT AiD KPI/nav/progress/tag examples | Modern visual comparison and role-based specimens | Not production navigation/data/state behavior; replace sample-specific measurements only after approval |
| PH Button/Input/Textarea/Select | Candidate semantic role consumption, responsive sizes and native/Radix composition | Not dependencies installed in this catalogue. Complete busy/read-only/validation/contrast matrix; tint trigger/popup per approved mapping |
| PH FilterSelect / Ideas search | Existing tinted well, label and forced-colour structure | Native popup limits, compact density, long value/keyboard/zoom tests; optional voice capability is not a theme requirement |
| PH Card/Table | Semantic anatomy, overflow, summary hierarchy and selection roles | Reconcile base-vs-scoped shadows/radii and table densities; no automatically exported library |
| PH AppShell/PageHeader | Neutral top-first direction and working hierarchy | Product route/user/feature logic stays out of shared components; left alternative and explicit navigation-context/skip/overflow contract need work |
| PH Dialog/Popover/Alert/Toaster | Portal composition, title/description/action/feedback roles | Scoped theme propagation, tint/focus/failure/dismissal/announcement verification; all exact visual assignments remain evidence-gated |
| CW-UI/context/preferences | Cross-app state composition and inverse role/preference lessons | No green/font/radius transplantation; inherited external tokens and behavior require validation |
| Existing tests | Export freshness, selector/contract/download and adapter assertions | Not source fidelity, browser/source identity, accessibility, visual fidelity or mode/context coverage |
| Charts/icons/editorial/left navigation | Partial tokens/source references only | No complete approved portable component suite. Scope/pattern/asset/library decisions pending |

No framework rewrite is necessary to write or later incrementally apply the
theme. Reuse the CSS-first mechanism and established semantic interfaces where
possible, without asserting that all sibling React components are ready to ship.

## 10. Pending confirmations and approval boundary

### Newly established evidence

- The exact requested path now has a Modern-specific proposal, using the Group
  taxonomy/section structure without altering that existing file.
- PH snapshot equals inspected local PH CSS; CW snapshot equals CarlShare CSS.
  File hashes pin these observations without implying a pinned live server.
- PH/AID neutral direction, Montserrat declarations, 16px shape roles and
  dedicated tinted PH search/filter fill are verified application observations.
- The live light page visually supports neutral topbar/cards and tinted wells;
  its body-font/source mismatch is identified, not silently resolved.
- Existing export/controller/test boundaries are identified. None is changed.

### Remaining decisions

| ID | Required evidence / decision | Why pending |
| --- | --- | --- |
| P1 | Inspectable/pinned M3 Malty-theme foundations, variable roles and states | Current editor inventory/overview does not expose exact values; app comments/tokens are not substitutes |
| P2 | Exact M3 neutral/brand/semantic/chart palette and role mappings | Matching PH/AID values are application observations, not current authority |
| P3 | Montserrat assets, weights including 800, scripts/fallbacks and hosting/license policy | Required family resolved; PH font request and LIVE computed stacks do not prove delivery/coverage |
| P4 | Shared typography/spacing/density/shape/depth/motion contract | PH/CAT/CW/Group proposals differ; no canonical cross-theme mapping approved |
| P5 | Explicit tinted field/search/select/popup fills and paired interaction/validation roles | White/custom-popover source recipes conflict with R; dark wells equal other surfaces. No exact replacement invented |
| P6 | Navigation roles, top geometry/reflow and left-layout dimensions/state behavior | Top-first/left alternative R; source topbar evidence exists but no approved left composition or responsive contract |
| P7 | Light-only vs light/dark, defaults, inverse contexts and persistence | Current implementations support modes but target support is not thereby approved |
| P8 | Numeric layout breakpoints, fluid grids, outer margins and container roles | Device/utility labels and differing widths/media queries are not current M3 specification |
| P9 | Accessibility target and browser/input/assistive-technology matrix | No confirmed target or completed contrast/keyboard/zoom/announcement audit; WCAG2.2AA remains a proposal |
| P10 | Semantic foreground/fill/soft pairs, tag/chart/order and non-colour cues | Contextual overrides and adapter mixes differ; full rendered composite pairs not tested |
| P11 | Canonical runtime ID, aliases/export compatibility, versioning and deprecation | New document path does not rename existing `aid`/`portfolio-hub`; selector/test consumers must be preserved |
| P12 | CSS-only vs component adapters/library, package/distribution and release governance | PH React/Radix and ANT reference are not distribution decisions |
| P13 | Icon/brand/image asset family/version and rights; editorial/optional pattern scope | Source imports and screenshot identity are not license or shared asset-spec evidence |
| P14 | Resolve/pin LIVE vs local PH runtime/revision, then validate exact approved behavior | Live title/body/control details differ; no local build launched or authenticated source-match QA done |
| P15 | Assign design/brand/accessibility/engineering approvers and decision IDs | Theme remains a proposal; no final approvals supplied |

No question needs to be decided to **document** these gaps. They block final
theme approval/affected implementation, not completion of this discovery artifact.
Nothing in this proposal starts ACA implementation or alters any application.

## 11. Phased next steps and future verification

No implementation step below is authorized by this document alone.

### Phase 1: complete authoritative source evidence

1. Obtain/pin M3 Malty variables, foundation metrics and state/context nodes;
   record source-owned names/version/mode and exact observed values.
2. Resolve C1-C20 with the scoped authority rules, comparing PH/AID evidence
   and coordinated Group shared-foundation proposals. Keep unresolved mappings
   blocked and record owner, rationale, impact and approval IDs.
3. Confirm font/asset delivery and pin a matching PH runtime for later visual
   comparison; preserve unrelated data/code and do not use LIVE as proxy QA.

### Phase 2: approve the shared and Modern contract

1. Approve shared roles/type/rhythm/state/mode/accessibility/responsive rules
   separately from permitted Modern colour/shape/depth expression.
2. Approve exact tinted control/popup/navigation context mappings, semantic
   pairs, categorical order and optional domain extensions with traceability.
3. Characterize existing `aid`/`portfolio-hub` selectors, appearances, generated
   exports and consumer behavior before any incompatible ID/value change.
4. Approve incremental migration/distribution and rollback, keeping existing
   theme exports/consumers unchanged until the agreed version boundary.

### Phase 3: implement only after separate authorization

1. Implement approved semantic mappings/recipes incrementally through existing
   generation mechanisms; do not manually edit generated outputs.
2. Verify exact approved role/value shapes and reproducible output; preserve
   legacy contract tests and characterize intentionally changed behavior.
3. Validate buttons/forms/search/select/table/card/top-left navigation and
   overlays in applicable default/inverse/state contexts, including scoped
   themes and body portals; no business workflow transplant.
4. Measure confirmed contrast/target-size/zoom/reflow criteria; test keyboard,
   focus/announcements, localization/font fallback and preferences. Test dark
   mode only if approved; verify the exact output, not screenshot resemblance.
5. Publish only after named source/design/accessibility/engineering sign-off.
   ACA or any application implementation requires its own authorized task.

### Discovery completion criteria

- Exact file path exists and follows Group's numbered 1-11 structure, evidence
  taxonomy, property coverage, traceability, conflict and approval boundaries.
- Exact observations identify inspected source/selector/context; unsupported
  values stay P, not invented estimates.
- Shared foundations and Modern expression are separate; Group PDF metrics
  are not silently promoted to Modern/M3 evidence.
- Local links/source references resolve; hashes identify source snapshots.
  Live-source mismatch and unexecuted state/accessibility tests remain explicit.
- Only this new Markdown file is created; existing themes, CSS, tokens,
  generators, components, application code and ACA remain unchanged.
