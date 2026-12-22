# Carlsberg Group theme: source-backed proposal

Date: 2026-12-21  
Revision: PDF evidence and source-authority update  
Status: discovery draft; not an approved theme or implementation contract  
Extends: [Design system architecture](../../DESIGN_SYSTEM_ARCHITECTURE.md).

## Purpose and boundaries

Define one coherent Carlsberg Group proposal from accessible evidence, with
Montserrat and top navigation as explicit product requirements. Left navigation
remains an alternative. No CSS, tokens, components or application code is changed.

Unavailable evidence and unresolved design choices remain pending confirmation;
this discovery document does not fill them with invented values.

## 1. How to read this specification

- **Verified observation (V):** the stated declaration, behavior or visible
  structure was inspected at the named source location. This is not approval,
  accessibility certification or proof of Malty 3.0 conformance.
- **Proposed adaptation (A):** a recommendation using identified evidence,
  including a new role assignment for an existing value. Not an approved token.
- **Pending confirmation (P):** unavailable authoritative evidence, conflicting
  candidates or a decision requiring design/brand/accessibility approval.
- **Requirement (R):** direction explicitly supplied by the requester:
  Montserrat; top-navigation priority; left-navigation alternative; themed
  dropdown/search backgrounds; corporate identity and component consistency.

All numerical values below are **source observations**, not newly specified
dimensions. An A or P next to a proposed use does not change the V status of its
source observation. No property is approved merely by appearing in this file.

### Source authority and conflict rules

The following requester-supplied policy refines the earlier
[architecture authority summary](../../DESIGN_SYSTEM_ARCHITECTURE.md#formal-source-authority)
for this Group proposal. That architecture document has not been edited in this
revision; its earlier description of the guide as uninspected is historical.

| Source | Authority | Conflict rule |
| --- | --- | --- |
| Malty 3.0 (M3) | Current design foundations and **all current colour values**, including brand, neutral, semantic, chart and interaction colours | An older PDF or application colour cannot override M3. If an exact M3 value/role cannot be verified, leave its target mapping P |
| Carlsberg Digital Style Guide and UI Kit (GUIDE) | Carlsberg-specific design guidelines, component patterns, grids, spacing, sizing, typography guidance, table/chart conventions and UI behavior **where compatible with M3** | Reuse non-colour guidance as the authoritative proposal baseline; verify compatibility. A demonstrated M3 foundation conflict takes precedence and needs a recorded resolution. No blanket rejection merely because the guide is older |
| CarlShare (CS/UI) | Primary reference for the traditional Group **application theme** | Use to interpret/apply the Group direction, not to replace M3 colours or silently discard compatible GUIDE conventions. Record GUIDE/application differences for design approval |
| Connected Worker (CW) | Application implementation reference validating the proposal | A working implementation is evidence, not higher authority; check its deviations rather than automatically copying them |
| Ant Design (ANT) | Component functionality, accessibility and interaction patterns | No Carlsberg branding, visual tokens or automatic dependency/library adoption. Reference coverage is not an accessibility certification |

R still expresses the requested application direction (Montserrat, top-first,
left alternative, themed controls). If it conflicts with a verified foundation
or guideline, expose the difference and request approval; do not silently
substitute or claim conformity.

**Typography clarification:** Montserrat is both R and verified GUIDE guidance
(p. 5). It is no longer an unsupported family choice. CS's Carlsberg Sans and
CW's Sora/Manrope remain application conflicts; exact M3 typography compatibility
and font delivery still need confirmation.

### Property-level authority and evidence status

Shared means the eventual two-theme contract, not permission to change the
uninspected Modern proposal in this task. Group-specific GUIDE choices must
be mapped to that contract; observed metrics are not approved token values.

| Property | Scope | Authority and verified evidence | Target status / conflict routing |
| --- | --- | --- | --- |
| Colour roles, palette and semantic meanings | Shared roles; theme-specific expression only where M3 permits | M3; PDF/application colours V as history only | M3 values/pairs P; C2/C4/C7/C19 |
| Surfaces, borders and themed control fills | Shared roles; Group appearance | M3 colours, GUIDE anatomy, CS application direction, R themed fills | Role proposal A, exact fills/line recipes P; C4/C6 |
| Font family and hierarchy | Shared typography roles; Group family/expression | M3 foundation authority; GUIDE pp. 5-6 V Montserrat metrics and R family | Documentary backing resolved, M3/asset/numeric-weight mapping P; C1/C8/C18/C20 |
| Grid, rhythm and responsive layout | Shared foundation | M3 first; compatible GUIDE p. 11 V columns/gutters/steps | Exact viewport breakpoints/outer margins P; C10/C14 |
| Control and table density | Shared size/state vocabulary; contextual use | M3 first; GUIDE pp. 33/35/45/46 V dimensions | Mapping/adoption P; C15/C16 |
| Icons | Shared asset/style vocabulary | M3 first; GUIDE p. 7 V canvas/stroke/radius, pp. 8-10 inventory | Asset/version and compatibility P; no component-radius inference |
| Shape, border widths and elevation | Shared roles; permitted Group expression | M3 first; CS V application recipes; GUIDE lacks general numeric recipes | Target values/assignments P; C3/C4/C9/C21 |
| Buttons, fields, selectors and search | Shared behavior/anatomy; Group visuals | Compatible GUIDE pp. 33-37, CS direction, CW validation, ANT behavior | Anatomy V, mappings A/P; C6/C15 |
| Cards, tables, dialogs and feedback | Shared patterns and states; Group expression | Compatible GUIDE pp. 38-49; CS/CW comparison, ANT behavior | Contextual metrics V; complete responsive/accessible recipes P; C16/C21 |
| Charts | Shared semantics/anatomy; approved theme palette | M3 colour authority; compatible GUIDE pp. 15-30 conventions | Non-colour evidence V, ambiguities/mapping P; C18-C20 |
| Navigation and editorial composition | Shared shell behavior; Group branding | R top-first/left alternative; GUIDE pp. 50-59; CS direction, CW validation | Topbar evidence V; colour/layout choice A/P, left geometry P; C5/C10/C17 |
| Imagery | Group brand direction | Compatible GUIDE pp. 12-13; M3 colour/overlay compatibility | Treatments V, assets/rights and tint P; C13 |
| Motion and accessibility | Shared behavior/preferences | M3 first, compatible GUIDE patterns; ANT functional/accessibility guidance | Motion tokens, conformance target and verification P; C9/C20 |
| Modes, compatibility and distribution | Shared delivery contract | Requires explicit product/engineering decision; source examples are not decisions | P7/P8/P10/P11; no mode/library/alias migration implemented |

## 2. Source register and accessibility

Inspected on 2026-12-21. Local sources are unversioned snapshots unless otherwise
stated. Sibling paths below are local evidence links, not runtime dependencies
or files bundled with this proposal.

| ID | Source and locator | Access and inspection | Evidence boundary |
| --- | --- | --- | --- |
| R | Request accompanying this document | Available; requirements summarized above | Product direction, not extracted source measurements |
| M3 | [Malty 3.0 Figma, supplied node](https://www.figma.com/design/364pOAA9SI9kB856FKhdHH/Malty-3.0?node-id=2273-82889); [Carlsberg section](https://www.figma.com/design/364pOAA9SI9kB856FKhdHH/Malty-3.0?node-id=4343-3042) | **Partially accessible.** Inspected editor page/layer inventory and canvas overview. The DOM identifies `4343:3042` as `Brand Theme / Colours / Carlsberg`, variable mode `carlsberg`. Foundations, Themes, Forms, Navigation, Data, Notifications, Actions and other component pages are listed | Exact swatches, variable aliases, typography properties, component geometry and state variants were **not extracted**. Layer selection timed out; Dev Mode navigation initially timed out and later exposed the layer tree but no selected-property values. Connection/resource errors occurred. Canvas colours are not measured values |
| CS | CarlShare corporate stylesheet (local source: `../../../carlshare (15) 1/src/design-system/carlsberg-design-system-b1d4f8/styles.css`) | Available; complete stylesheet inspected, including `:root`, type, buttons, header, cards and media queries | Header cites *Carlsberg Group Design Guide, February 2017, v1* and explicitly calls UI-only tokens digital adaptations. That guide was not independently obtained; this is implementation evidence, not the Digital Style Guide |
| CS-C | Corporate Button (local source: `../../../carlshare (15) 1/src/design-system/carlsberg-design-system-b1d4f8/components/Button.tsx`), Card (local source: `../../../carlshare (15) 1/src/design-system/carlsberg-design-system-b1d4f8/components/Card.tsx`) and Header (local source: `../../../carlshare (15) 1/src/design-system/carlsberg-design-system-b1d4f8/components/Header.tsx`) | Available; all three inspected | Corporate/marketing components, not a complete enterprise component system |
| CW | [Connected Worker CSS snapshot](../connected-worker.css), especially `@theme inline`, `:root`, `.dark`, `.app-topbar` and accessibility rules | Available; complete stylesheet inspected. Byte-identical to CarlShare application CSS (local source: `../../../carlshare (15) 1/src/styles.css`) at inspection time | Filename does not establish a separate provenance, version or independent application validation. External `--cb-*`, `--fg-*` and `--elev-*` definitions come from CS, not this snapshot alone |
| UI | CarlShare application UI controls (local source: `../../../carlshare (15) 1/src/components/ui/`), SearchableSelect (local source: `../../../carlshare (15) 1/src/components/carlshare/SearchableSelect.tsx`), AskCarlShare (local source: `../../../carlshare (15) 1/src/components/carlshare/AskCarlShare.tsx`) and AppShell (local source: `../../../carlshare (15) 1/src/components/carlshare/AppShell.tsx`) | Available; input, textarea, checkbox, button, select, popover, command, dropdown-menu, table, card, dialog, alert and toaster sources inspected; sidebar provider/constants inspected | Source-level behavior/recipes. Not every primitive, route or interaction was audited. The sidebar file's existence does not prove a validated Group left-navigation layout |
| LIVE | [Running CarlShare sign-in](http://127.0.0.1:4317/auth) | Available; accessibility snapshot, screenshot and computed styles inspected without signing in or submitting a form | Auth screen only. Authenticated navigation, tables, dialogs and search were not browser-verified. Language popup click timed out. No independently identified Connected Worker authenticated UI was accessible |
| GUIDE | Carlsberg digital - Style guide and Ui Kit.pdf (local-only source; not redistributed) | **Available; all 59 pages rendered and visually reviewed**, with page-separated text cross-checks. Detailed visual inspection covered the typography table, icon grid, layout/gutter diagram, imagery filters, chart anatomy/palettes, component sizing/states, overlays, tables and navigation. Dashboard and layout screenshots were also reviewed | Based on earlier Malty per requester; no exact Malty release/version is printed in the inspected cover/contents. Metadata creation `2021-04-29`, modification `2021-06-22` identifies the file, not an approved release. Non-colour guidance is authoritative subject to M3 compatibility; PDF colours are historical only |
| ANT | Official Ant Design documentation: [Button](https://ant.design/components/button.md), [Input](https://ant.design/components/input.md), [Form](https://ant.design/components/form.md), [Select](https://ant.design/components/select/), [Dropdown](https://ant.design/components/dropdown.md), [Menu](https://ant.design/components/menu.md), [Table](https://ant.design/components/table.md), [Modal](https://ant.design/components/modal.md), [Alert](https://ant.design/components/alert.md) | Available; introductions and relevant early examples/API excerpts inspected in the initial discovery. Select site navigation identifies documentation version `6.7.4`; other URLs are rolling documentation, not pinned package versions | Functionality, accessibility and interaction reference only. No visual tokens, default dimensions, colours, shadows or code examples are adopted. Full keyboard/accessibility behavior was not independently tested |
| M1 | [Public Malty 1.0 colour foundations](https://malty.carlsberggroup.com/1.0.0/foundations/colours/colourd-2i8h9TnN), with Portfolio audit context (local source: `../../../coe-portfolio-hub/docs/malty-colours.md`) | Available; public guidance inspected and system-colour literals checked in the retrieved HTML | Supplemental, explicitly **not Malty 3.0**. Its fixed-system-colour principle needs a 3.0 check; it cannot resolve a 3.0 conflict by itself |
| LEG | Existing [canonical tokens](../../tokens.css) and generated [Global export](../carlsberg-global.css) | Available; canonical definitions and generation contract inspected | Current behavior/compatibility evidence. The existing `malty.css` is generated from this repository's initial palette, not an authenticated Malty 3.0 source export |
| CAT | Current [catalogue CSS](../../styles.css), [controller](../../main.js), [preview generator](../../scripts/generate-app-theme-previews.cjs) and [tests](../../tests/tokens.test.cjs) | Available; relevant recipes, mappings and checks inspected | Illustrative specimens, not a published component library or proof of source conformance |

### Provenance and search limits

SHA-256 identifiers of the principal inspected snapshots:

| Source | SHA-256 |
| --- | --- |
| CS stylesheet | `dac3877dfd96b6226d9f9159730c14ec5c4c92d51be6a56f8fc6dca58e116ea9` |
| CW stylesheet | `2779f264a3d8f8dd81b3f583c97544ba986f9cc49c26341ba618b9c230ed1d0b` |
| LEG canonical tokens | `44f9351344cf59daee9b775b15abc0be883ead13ff89add7ddda3c20f3fcdeaa` |
| GUIDE PDF | `53fcb18c20f12ebc3826440ab3fa93d026bb38d17152505f73133ecb66843e9b` |

The PDF was inspected from local project context and is **not redistributed**
in this repository. All PDF citations use **1-based PDF page ordinals**,
including cover/dividers, not an inferred printed-page offset. `GUIDE p. N`
means that page of the inspected PDF. The page register identifies each
relevant section; users must consult an authorized copy of the source.

CarlShare, AiD and Portfolio Hub implementation sources were also inspected
locally and are not redistributed here. Their source names and paths are
retained as provenance labels, not as links to bundled code.

Source-document discovery covered the design-system directory and the local
CarlShare, AID and Portfolio Hub trees, excluding dependency/build/git
directories. No authentic local Malty 3.0 token export or `.fig` file was found
in that search. An older copied Malty export in AID is not independent evidence.
No authenticated Figma API, hidden app state, credentials or customer content
was accessed. No source artwork or fonts are redistributed.

M3 visually exposes foreground/background default and inverse examples and a
priority-of-colours section. Those establish topics to inspect, **not exact
values**. No colour has been sampled from the screenshot.

### PDF page register and visual inspection coverage

These are paraphrased specifications and factual measurements, not a
reproduction of the guide. V identifies the source observation; proposed use
still requires the compatibility/approval checks in sections 8 and 10.

| PDF pages / source | Verified content, including visual evidence | Proposed use / boundary |
| --- | --- | --- |
| 1-2 | Cover and contents identify foundations, visualization, UI kit and navigation sections | Source identity/coverage; no numbered Malty release established |
| 3-4 | Global/default/support concepts; separate information, notifications and visualization palettes; diagrams reserve one primary-market and one support-market slot. Phone examples show controlled brand adaptation | Retain separation of roles; do not adopt the older slot/palette model as M3 fact |
| 5-6 | Montserrat, named Black/Bold/Regular treatments, exact size/line-height table and headline/text/information hierarchy; contextual card diagram | Non-colour baseline in 5.3; legacy type-colour swatches excluded |
| 7-10 | Icon specification: `24 x 24px` canvas, `2px` stroke, round corners, `2px` corner radius. Icon-spacing example annotated `16px`; extensive navigation/action/status/domain icon inventory | Candidate icon style; icon radius is **not** a control/card radius. Asset choice, licensing and M3 compatibility remain open |
| 11 | Fluid grids: mobile 4 columns / `16px` inter-column gap, tablet 8 / `24px`, desktop 12 / `32px`; spacing increments `8px`, exceptional `4px`; diagram lists `8, 16, 24, 32, 40, 48, 56, 64, 80px` | Reuse grid/rhythm conventions subject to M3. No numeric viewport breakpoints, container max-width or outer-margin schedule is supplied |
| 12-13 | Imagery themes: events, lifestyle, product, serving, logistics, research; global/market imagery. Visual filter examples: accent bar `8px`; image gradient alpha `100%` to `0%`; overlays `90%, 75%, 50%, 25%` | Image-treatment options, not plain-surface gradients or modal backdrop defaults; old accent colour must be remapped |
| 14-16 | Visualization divider/principles; answer one question, suit the audience, favor readability over decoration, use tables for exact values. Dashboard diagram places indicators above trends above details; rapid overview described as a five-second goal | Reuse information hierarchy; no claim that an application meets the goal |
| 17 | Chart title/subtitle, axes, ticks, legend and tooltip anatomy; explicit Montserrat metrics, `1px` axis/grid lines; diagram annotates `16px` separations and an `8px` plot/tick-label region; light/inverse examples | See 7.8; do not extrapolate every diagram gap into universal padding or copy old colours |
| 18 | Single-series, ordered categorical and alert palettes are distinct; eight categorical entries displayed in two columns with top-to-bottom instruction | Preserve categorical/semantic separation. Historical colours/order require M3 remapping; source labels and swatch appearance are not fully consistent |
| 19-20 | Bar/grouped-bar vertical and horizontal examples and explicit density/gap options | Candidate chart geometry in 7.8, not universal bar widths |
| 21-22 | Line/area trends, area fill/stroke specification; donut/pie proportions, responsive ring and segment dividers, labels and optional center total | See 7.8; old line/fill/divider colours excluded |
| 23-25 | Stacked bars, gauge, treemap and alluvial/Sankey geometry, labels and interaction guidance | See 7.8; gauge animation must respect reduced motion |
| 26-30 | Divider plus Lean, Carl's Shop, CADI and Global dashboard screenshots: shared filter header, KPI cards, trends, detail tables, categorical charts/maps | Visual composition evidence only. Example numbers/labels and old colours are not application data or approved mappings |
| 31-32 | UI-kit divider and atomic composition: shared elements compose reusable components across mobile/web | Supports one component system, not a framework/library mandate |
| 33-34 | Buttons S `32px`, M `40px`, L `48px`, XL `56px`; L/XL described as mobile-friendly. Anatomy labels outer horizontal region `32px (variable)` and icon/text gap `16px (variable)`; default/hover/disabled; primary/secondary, inverse, icon/text/combo, increment, links and floating examples | Reuse size/state/variant vocabulary; variable annotations are not fixed padding. No numeric button radius, border width or full focus/loading recipe is specified |
| 35-36 | Forms share the four heights and mobile guidance. Optional top label, inline message and up/down caret; default/focus/active/disabled/error/success states. Checkbox unselected/indeterminate/selected, radio/toggle pairs, open/closed dropdown, input/textarea | Baseline anatomy and state coverage; theme fills and state colours come from M3, not white/black in old examples |
| 37 | Search icon, populated search/clear affordance, suggested rows with thumbnail/metadata/title; calendar month arrows, weekday row, selected day and availability legend | Reuse structure, not product-specific search logic or date availability semantics; keyboard behavior still needs verification |
| 38-40 | Content-adjustable toast with optional action and close icon; rounded/square pills with icon/text/combo. Auto-width alert with optional actions; inline message with optional icon/action; information/OK/alert/error examples | Reuse feedback anatomy and semantic distinctions; timings/placement/radii and M3 pairs P |
| 41 | Thin progress `4px`, progress with feedback `8px` and optional label; auto-sized loading/completion area with spinner/percentage or confirmation icon | Reuse variants, not fixed percentage/example values or an inferred spinner dimension |
| 42-44 | Overlay keeps background context; modal diagram annotates horizontal/vertical `56px` inset, optional icon/body and one/two actions. Compact stacked-action example. Sheet has header/content/footer, title/close, footer actions; width labels `820px`, `660px`, `440px` | Use contextual overlay patterns; width labels are not breakpoint thresholds and compact example has no numeric width. No modal scrim alpha, radius or shadow token is specified |
| 45-46 | Table diagram: `16px` column gap, three data columns with "up to 6" annotation; sorted/unsorted/hovered sort headers, optional avatar, two-line cell, progress/status/more action. Single/two-line column anatomies. Rows condensed `48px`, comfortable `56px`, descriptive `64px` | Density/column pattern baseline, not a hard six-column limit for all enterprise tables; header-sort selected is not row selection |
| 47-49 | Plain card optional category, body up to four lines, cover/contain image and optional action. Thumb cards: square product image, optional tags/favorite/count, flexible media region, fixed information/action region. Row cards: flexible height, vertically centered data, optional icon/image/avatar and bottom-fixed secondary data in illustrated variant | Reuse summary/anatomy conventions, not mandatory commerce features, numeric heights or universal truncation |
| 50-56 | Slider uses flexible height and previous/next affordances. Product-banner diagrams show optional category/text/action with square product region and auto vertical spacing; examples cover imagery and plain layouts. Masthead diagram centers headline with optional text/actions and auto spacing | Optional editorial patterns, not the enterprise app shell; no autoplay interval, animation timing, min-height or new imagery rights inferred |
| 57 | Topbar `80px`, brand area, categories "up to 6", utility icons; screenshot shows current-item emphasis, pagination previous/next/page numbers and underlined active tab | Supports top-first direction; no left-nav widths, responsive breakpoint schedule, logo clear-space dimensions or detailed keyboard spec |
| 58-59 | Footer anatomy: optional brand logo/info, grouped link headings/links, copyright/signature; example includes language and legal links | Reuse grouping where needed; no footer height, column gap, brand-asset license or mandatory commerce links inferred |

All pages were visually covered using labelled rendered-page contact sheets;
measurement-dense pages were also inspected individually at full render size.
Text extraction was used to cross-check labels, not as the sole evidence.
Diagram annotation colours are **measurement aids**, not UI palette values.
No CSS units were derived by measuring raster pixels.

## 3. Coherent proposed standard

**A:** Use one shared foundation/behavior contract with a corporate Group skin,
not independent CS, CW, Malty and Ant Design styling layers.

1. Retain the traditional corporate identity direction from CarlShare, but
   source **every final colour** from verified M3 roles. Preserve the observed
   application swatches below as comparison evidence, not provisional defaults.
2. Use Montserrat for body, headings, navigation, controls and feedback (R).
   Do not preserve Sora, Manrope or Carlsberg Sans in selected components.
3. Use GUIDE's compatible Montserrat hierarchy, spacing, sizing and component
   conventions as the non-colour proposal baseline; verify against current M3
   foundations. CS's alternate metrics are comparison evidence, not a substitute.
4. Prefer a corporate-green top navigation surface with on-green roles (A,
   CW `.app-topbar`); support left navigation without a separate skin (R).
5. Explicitly assign themed field, search and popup surfaces; do not rely on
   transparent controls, browser defaults or framework white/black defaults (R).
6. Preserve shared feedback meanings; do not equate decorative brand colours
   with success/warning/error without a verified semantic mapping.
7. Leave unresolved visual/state values unassigned. A missing value blocks that
   part of a future implementation; it is not permission to improvise.

This is a coherent **direction**, not a claim that the source conflicts below
have already been approved away.

## 4. Colours and role candidates

### 4.1 Primary and secondary brand palette

All values in this table are V in CS `:root`. LEG retains the same nine brand
swatches through `--ds-brand-*`. CW reuses a subset through external aliases.
**These are application observations only, not the target palette.** M3 is
the current colour authority; its exact equivalent values remain unverified.
The role descriptions below identify comparisons to make, not approved mappings.

| Property | Exact observed value | CS token | Scope and proposed use |
| --- | --- | --- | --- |
| Corporate primary green | `#00321E` | `--cb-green` | Group; primary action/brand surface candidate |
| Corporate white | `#FFFFFF` | `--cb-white` | Shared primitive, Group pairing; on-green text/card candidate |
| Light green | `#17B169` | `--cb-light-green` | Group secondary palette, not automatically success text |
| Light blue | `#46A5B9` | `--cb-light-blue` | Group secondary palette |
| Golden | `#B49132` | `--cb-golden` | Group secondary palette, not automatically warning text |
| Sun yellow | `#FFB400` | `--cb-sun-yellow` | Group secondary palette |
| Bordeaux | `#78283A` | `--cb-bordeaux` | Group secondary palette, not automatically destructive |
| Dusty pink | `#F5A596` | `--cb-dusty-pink` | Group secondary palette |
| Blue | `#1E64AA` | `--cb-blue` | Group secondary palette; LEG uses it for focus |
| Primary hover adaptation | `#0B4A2D` | `--cb-green-hover` | Group interactive candidate; not claimed as a print-guide swatch |

M3 brand hierarchy, approved colour proportions, chart sequence and permissible
foreground pairs are P. CW declares chart roles in the order leaf, ocean, sky,
gold, brand; LEG declares three chart roles in the order light green, blue,
golden. Neither order is established as the shared chart standard.

### 4.2 Backgrounds, surfaces, text, borders and dividers

The following are V **digital adaptations** in CS `:root`, not M3 values.
All target mappings remain P until verified against M3, even where an
application role is described as a candidate.

| Role evidence | Exact observed value / expression | Locator | Scope and recommendation |
| --- | --- | --- | --- |
| Main ink | `#0C1A14` | `--cb-ink`, `--fg-1` | Group text expression; candidate for main text |
| Secondary ink | `#2E4A3C` | `--cb-ink-2`, `--fg-2` | Group secondary text |
| Tertiary ink | `#5B7167` | `--cb-ink-3`, `--fg-3` | Group tertiary text; test on actual backgrounds |
| Muted neutral | `#8A988F` | `--cb-mute` | Group candidate; no automatic disabled/placeholder mapping |
| Hairline neutral | `#D8DDD9` | `--cb-line`, `--border-1` | Border/divider candidate; conflicts with LEG |
| Quiet page surface | `#F4F5F3` | `--cb-surface`, `--bg-alt` | CW `--background` / `--surface` |
| Secondary surface | `#EAECE8` | `--cb-surface-2` | CW `--secondary` / `--app-accent`; earlier proposed field mapping withdrawn pending M3 |
| Primary content surface | `var(--cb-white)` | `--bg-primary`; CW `--card` / `--popover` | Source card/popover surface; not a universal control background |
| Brand surface | `var(--cb-green)` | `--bg-brand` | Candidate top navigation / contained brand panels |
| Text on green | `var(--cb-white)` | `--fg-on-green` | Group inverse context |
| Secondary/tertiary/faint text on green | `rgba(255, 255, 255, 0.82)` / `rgba(255, 255, 255, 0.7)` / `rgba(255, 255, 255, 0.6)` | `--fg-on-green-2/3/4` | Existing inverse roles; not a contrast certification |
| Divider on green | `rgba(255, 255, 255, 0.18)` | `--border-on-green` | Inverse-divider candidate |

CS cards, header, table-adjacent patterns and CW controls must not independently
pick alternate neutrals. Resolve the common border/text/surface role first,
then apply it consistently. Divider width is `1px` in CS header/cards/stats;
button and navigation underline borders use `1.5px`. These are separate observed
contexts, not a single approved width.

### 4.3 Semantic colours: unresolved shared contract

Semantic meanings and state behavior are shared foundations. The Group palette
must not override approved shared system colours merely to look more corporate.

| Meaning | V in current LEG | V in CW / application | V supplemental M1 swatch | Proposed resolution / status |
| --- | --- | --- | --- | --- |
| Success | `--ds-success: #12673e`; background `#d7f3e3` | `--leaf: var(--cb-light-green)`; no dedicated general success pair. Adapter maps leaf to success | `success: #1bd665`; `success-light: #cdfadf` | P: obtain M3 semantic roles and accessible pairings. Brand leaf is not proof of success-text suitability |
| Warning | `#6a4c00`; background `#fff1c8` | `--gold: var(--cb-golden)`; adapter maps gold to warning | `alert-strong: #ffca2b`; `alert-light: #fff3d0` | P: shared semantic role, not an automatic gold substitution |
| Error/destructive | `#932a35`; background `#fde4e4` | `--destructive: oklch(0.55 0.2 27)`; foreground `oklch(0.99 0.005 27)` | `fail: #f45f5e`; `fail-light: #ffe1e1` | P: distinguish destructive-action and validation roles, confirm M3 values/pairs |
| Information | No dedicated cross-theme info pair | Toaster uses primary for info icon; not a full pair | `notification-strong: #4b87c5`; `notification-light: #d5eaff` | P: add role only from confirmed semantics, not an invented brand-blue tint |
| Disabled | CAT button opacity `.48` | UI disabled controls generally `disabled:opacity-50` | M1 lists light/dark disable roles; no adoption proposed here | P: one state contract; opacity alone is not validated accessibility |

The eight M1 system hex literals above were checked in public-page HTML. M1
states that system colours remain the same across themes. That is relevant
historical evidence, **not verification that 3.0 uses these values**.

CAT's preview generator constructs status backgrounds using
`color-mix(in srgb, var(--ds-...) 12%, var(--ds-surface))`. These are inferred
preview treatments, not source-approved semantic backgrounds. Do not promote
them to the proposal's approved palette. No contrast ratios have been measured
in this discovery.

### 4.4 PDF colour retirement/remapping register

The PDF establishes legacy usage and semantics, **not current colour values**.
No hex, alpha/colour pair, RGB/CMYK value or apparently matching white/black
swatch below is promoted to a new token. Even a value matching LEG/M1 requires
a verified M3 role. Alpha treatments also require M3 compatibility.

| Legacy PDF reference | Exact printed colour evidence / visual issue | Replacement/remapping requirement |
| --- | --- | --- |
| GUIDE p. 5, typography | Headings `#212833` / `#FFFFFF`; body support also `#8BA0B9`, `#D5DBE2`; tiny/micro examples add `#F45F5E`, `#FFCA2B`, `#1BD665` | Map text, inverse text, secondary/disabled and semantic text to M3 roles; do not retain all listed combinations as accessible pairs |
| GUIDE p. 13, image accent | `#212833`; bar `8px`, gradient `100%` to `0%`, overlay steps `90/75/50/25%` | Preserve non-colour treatment concepts; confirm M3 accent and opacity policy. Do not copy market demo colours |
| GUIDE p. 17, chart light | Headline `#212833`; support/axis names/ticks/legend `#8BA0B9`; written grid `#212833`, axis `#F1F4F8` | Replace using M3 chart-text/grid/axis roles. The illustration appears to show a dark baseline and light grid, contrary to the written assignment; do not silently swap labels |
| GUIDE p. 17, chart inverse | Headline `#FFFFFF`; support/axis/legend `#CFD9E7`; written grid `#FFFFFF`, axis `#516073` | M3 inverse chart roles P. An inverse example is not approval for whole-application dark mode |
| GUIDE p. 18, single series | Primary `#212833` | Confirm current M3 single-series role, not an automatic corporate-green replacement |
| GUIDE p. 18, categorical entries | Left column: Hop Green `#17B66C`, True Blue `#1D68C2`, Mustard Yellow `#FCD84D`, Vivid Red `#B03820`; right: Sky Blue `#53C8E9`, Gold `#E8850C`, Carlsberg Green `#00432E`, Apricot `#FFC0A2` | Retire as target swatches pending M3 categorical replacements/order. Distinct from CS light green `#17B169`, blue `#1E64AA`, gold `#B49132`, green `#00321E`. No one-to-one name/nearest-colour substitution |
| GUIDE p. 18, categorical diagram | It says top-to-bottom order but presents two columns. Some swatches visually disagree with their printed hex labels (notably red/gold/sky) | Record source inconsistency; do not sample screenshot pixels or infer a new eight-token sequence. Confirm M3 order/accessibility |
| GUIDE p. 18, alert | OK `#1BD665`, alert `#FFCA2B`, not OK `#F45F5E` | Remap to current M3 success/warning/error; keep separate from categorical chart colours |
| GUIDE pp. 21-25, chart treatments | Area opacity `30%`, stroke `100%`; segment dividers described as white / `white/G100`; gauge `#F1F4F8` / `#212833`; treemap text white; Sankey opacity `70%`, stroke `100%` | Geometry/opacity are documented separately in 7.8. Colour-dependent treatments/dividers and on-segment text require M3 colour-role and contrast checks, not literal legacy fills |
| GUIDE pp. 3-4, 27-30, 33-59, examples | Default/support/market palette diagrams; dashboard, button/field, feedback, card, banner, navigation/footer screenshots | Preserve anatomy/state/composition evidence. No unlabelled screenshot colour, pure white field or black button is a target specification |

Resolved: older palette locations and their intended roles are now identified.
Unresolved: exact current M3 replacements, aliases and pairing/order rules.
The earlier application's proposed secondary/quiet control fills are therefore
withdrawn as target choices in 7.3; they remain comparison evidence only.

## 5. Typography and hierarchy

### 5.1 Family

| Evidence / rule | Observation | Proposed target |
| --- | --- | --- |
| R | Montserrat required | Montserrat for all UI typography |
| GUIDE p. 5 | Explicitly specifies Montserrat (spelled "Monserrat" in its prose); Black, Bold and Regular styles | V: documentary backing for R; use the non-colour hierarchy in 5.3 subject to M3 compatibility |
| LEG `--ds-font` | `"Montserrat", system-ui, sans-serif` | A: reuse this existing stack as the starting candidate |
| CS `--font-display` / `--font-body` | `"Carlsberg Sans", "Montserrat", system-ui, sans-serif` | Do not copy the leading family |
| CW `--font-display` / `--app-font-display` | `"Sora", "Noto Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif` | Do not copy the leading family |
| CW `--font-sans` | `"Manrope", "Noto Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif` | Do not copy the leading family |
| LIVE | Computed body Manrope, `16px`, weight `300`, line-height `24.8px`; heading Sora | Verifies current cascade only; not Montserrat metrics |

P: Montserrat hosting/source, licensed redistribution, supplied weights/styles
and multilingual fallback coverage. A CSS family declaration does not prove the
font was downloaded or rendered. Do not synthesize missing weights or assume
the current CW fallback stack is approved for Montserrat.

### 5.2 Exact inspected CS scale

All rows below are V in CS `:root` / corresponding `.cb-*` rules, retained as
application comparison evidence rather than the target scale. Applying them
to Montserrat is **A/P**, not a verified font conversion. GUIDE's explicit
Montserrat metrics in 5.3 take priority where compatible with M3.

| Source role | Exact size | Weight / treatment where directly specified |
| --- | --- | --- |
| `--t-display-1` | `clamp(56px, 9vw, 144px)` | `.cb-display-1`: `900` |
| `--t-display-2` | `clamp(44px, 6vw, 96px)` | `.cb-display-2`: `900` |
| `--t-hero` | `clamp(56px, 9vw, 128px)` | `.cb-display`: `900`, tracking `-0.025em` |
| `--t-section` | `clamp(40px, 5vw, 76px)` | `.cb-h2-display`: `900`, line-height `0.9` |
| `--t-stat` | `clamp(44px, 5vw, 72px)` | `.cb-stat-value`: `900`, line-height `1` |
| `--t-quote` | `clamp(32px, 4vw, 56px)` | `.cb-quote-text`: `300`, italic, line-height `1.15`, tracking `-0.01em` |
| `--t-h1` | `clamp(36px, 4vw, 64px)` | `.cb-h1`: `700` |
| `--t-h2` | `clamp(28px, 3vw, 44px)` | `.cb-h2`: `700` |
| `--t-h3` | `22px` | `.cb-h3`: `700`, tracking `-0.01em` |
| `--t-h4` | `18px` | `.cb-h4`: `700`, tracking `0` |
| `--t-card-title` | `24px` | `.cb-card-title`: `700`, line-height `1.05`, tracking `-0.01em`, uppercase |
| `--t-wordmark` / `--t-wordmark-lg` | `32px` / `56px` | Token evidence only; not permission to typeset a replacement logo |
| `--t-body` | `16px` | `.cb-body`: `300`, line-height `1.55` |
| `--t-body-sm` | `14px` | `.cb-small`: `300` |
| `--t-caption` | `12px` | `.cb-caption`: `700`, tracking `0.06em`, uppercase |
| `--t-eyebrow` | `11px` | `.cb-eyebrow`: `700`, tracking `0.18em`, uppercase |

CS display/heading utility group uses uppercase, line-height `0.86` and tracking
`-0.02em` unless overridden. Weights `300`, `700`, `900` are explicit tokens.
CS card body independently uses `15px`; CAT body uses `400 15px/1.6` and its
headings use line-height `1.2`. UI controls mix `text-sm`, `text-base`,
`font-medium` and `font-semibold`.

**Recommendation (A):** distinguish promotional display roles from working
enterprise headings/labels. Do not carry `0.86` line-height or uppercase into
multiline form labels and table cells by inheritance. Choose the shared M3
hierarchy, then validate Montserrat wrapping, accents, numbers and zoom.
Final enterprise role mappings remain P; GUIDE supplies verified metrics now,
but approval/compatibility must not be confused with source availability.

### 5.3 Verified GUIDE Montserrat hierarchy

Source: GUIDE p. 5;
role examples on p. 6. Sizes and line heights below are printed pixel values.
Black/Bold/Regular are named font styles: **the PDF does not give numeric CSS
weights**, so a `900/700/400` mapping is not asserted as directly verified.

| Printed role name | Font style | Size / line-height |
| --- | --- | --- |
| headline-display | Black | `72px / 64px` |
| headline-hero | Black | `56px / 52px` |
| headline-huge | Black | `44px / 48px` |
| headline-big | Black | `32px / 32px` |
| headline-large | Black | `28px / 32px` |
| headline-large (second printed occurrence) | Black | `24px / 28px` |
| headline-medium-large | Black | `18px / 22px` |
| text-medium | Regular / Bold | `16px / 20px` |
| text-medium-small | Regular / Bold | `14px / 18px` |
| text-small | Regular / Bold | `12px / 18px` |
| information-tiny | Regular / Bold | `10px / 16px` |
| information-micro | Regular / Bold | `8px / 12px` |

**Conditional reuse:** preserve headline/body/information hierarchy and use
compatible GUIDE metrics as the baseline, rather than CS's compressed uppercase
marketing scale. The duplicate `headline-large` name needs a confirmed canonical
role; neither occurrence is silently renamed or dropped. Chart-specific `12/16`
is a different documented context (7.8), not a correction to body `12/18`.

**Approval gaps:** current M3 role equivalence, numeric weight/asset mapping,
responsive type behavior, localization/zoom and use restrictions for `8px` /
`10px` information text and display line-height below font size. Historical
examples do not establish accessibility. No all-controls-uppercase rule,
global tracking value or invented fluid `clamp()` replacement is adopted.

## 6. Spacing, sizing, shape, elevation and motion

### 6.1 Shared foundation candidates

| Property | Exact V evidence and locator | Scope / target status |
| --- | --- | --- |
| Spacing | CS `--sp-1` through `--sp-10`: `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`, `96px`, `128px`; source comment says "8pt base" | Shared comparison; first eight match LEG `--ds-space-1..8`. GUIDE p. 11 adds `40/56/80px` illustrated steps and treats `4px` as exceptional. Do not silently union or remove existing steps |
| Container / gutters | CS `--container: 1280px`, `--gutter: 24px`, `--margin-mobile: 20px`, `--margin-desk: 56px` | Shared layout candidates, P. CAT main is `1040px`, shell `1600px`; not the same role as a product container |
| Corporate layout reflow | CS `@media (max-width: 900px)` changes header and grids | Shared responsive model P; do not declare this the official breakpoint |
| Application reflow | CW `max-width: 63.999rem`; additional `max-height: 28rem` suppresses bottom navigation in short viewports | Application evidence; not the theme breakpoint standard |
| Control size | CAT fields/buttons `min-height: 44px`; UI base input/select `h-9`; SearchableSelect `min-h-11 lg:min-h-10` | Shared sizing/density P. Keep source units/classes; do not assume one size fits pointer and touch contexts |
| Observed live input | LIVE auth input computed `44px` height, `10px` radius | Runtime observation only, not a universal input specification |
| Corporate card grid | CS `.cb-card-grid`: `repeat(auto-fill, minmax(280px, 1fr))`, gap `var(--gutter)` | Marketing-grid evidence; do not prescribe enterprise table/page sizing from it |

GUIDE now supplies grid, icon, control and row-density dimensions. Their source
evidence is resolved; M3 compatibility, target assignments and accessible touch
target policy remain P. Left-navigation width, numeric viewport breakpoints,
container maximums and outer margins are not established by GUIDE.
No Ant Design default size or uninspected Tailwind breakpoint is adopted.

**GUIDE layout baseline (p. 11):** mobile/tablet/desktop use fluid `4/8/12`
columns with respective **inter-column gutters** `16/24/32px`. These are not
outer margins and the device labels do not define numeric media queries.
Use `8px` rhythm with exceptional `4px`; explicitly illustrated steps are
`8,16,24,32,40,48,56,64,80px`. Approve a mapping to M3 and legacy tokens before
changing any scale. Control heights `32/40/48/56px` and table densities
`48/56/64px` are context-specific, not additional universal spacing steps.

### 6.2 Shape, borders and elevation

| Property | Exact V candidates | Recommendation / scope |
| --- | --- | --- |
| Radius vocabulary | CS `--radius-0: 0`; `--radius-1: 2px`; `--radius-2: 4px`; `--radius-pill: 999px` | Shared roles with Group expression. A: use CS's restrained shape as the candidate direction, but confirm with M3 |
| Corporate button/card radius | CS `.cb-btn`, `.cb-card`: `var(--radius-1)` (`2px`) | Group candidate; conflicts with LEG and CW, not approved by this proposal |
| Current portable radius | LEG `--ds-radius-control: 4px`; `--ds-radius-card: 12px` | Preserve current consumers until an explicit compatibility decision |
| Application radius system | CW `--radius: 0.75rem`; `sm: calc(var(--radius) - 4px)`, `md: ... - 2px`, `lg: var(--radius)`, `xl: ... + 4px`, `2xl: ... + 8px`, `3xl: ... + 12px` | Not uniformly a 12px component radius: UI controls use `rounded-md`; Card uses `rounded-xl` |
| Borders | CS cards/header/dividers `1px`; `.cb-btn` / `.cb-nav-link` `1.5px`; LEG border `#b7c5bc` versus CS/CW `#D8DDD9` | Group visual expression; resolve line and interaction roles explicitly |
| Elevation zero | CS `--elev-0: none` | Shared depth-role candidate |
| Elevation one | CS `--elev-1: 0 1px 2px rgba(0, 50, 30, 0.08)` | Group expression; CW `--shadow-card` aliases this |
| Elevation two | CS `--elev-2: 0 4px 14px rgba(0, 50, 30, 0.10)` | Group expression; CW `--shadow-lift` and LEG `--ds-group-shadow` match this depth |
| Elevation three | CS `--elev-3: 0 16px 40px rgba(0, 50, 30, 0.14)` | Source-defined level; no verified dialog/popover assignment |

CS cards have no declared resting shadow and add elevation two on hover or
focus-within; CAT `.group-card` applies the matching group shadow at rest.
UI uses framework `shadow`, `shadow-sm`, `shadow-md`, `shadow-lg` in different
controls. Do not merge these into one approved elevation recipe. Recommend
flat bordered content with contextual elevation (A); exact role assignments P.
No blur/glass treatment is established for Group.

GUIDE visually depicts square/rounded pills, cards and raised overlays but
does **not** numerically establish their radii, shadow recipes or general
border widths. Its `2px` icon corner (p. 7), `1px` chart lines (p. 17) and white
segment dividers (pp. 22-23) cannot fill those gaps by analogy. M3 colour
authority applies to the green-tinted CS shadow colours as well as solid fills;
neither their tint nor their geometry is approved by merely retaining them here.

### 6.3 Motion and preferences

CS defines `--dur-1: 120ms`, `--dur-2: 220ms`, `--dur-3: 420ms`,
`--ease-std: cubic-bezier(0.2, 0.8, 0.2, 1)` and
`--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`. Buttons/cards use duration two.
LEG has `--ds-duration: 180ms` and matching `--ds-group-ease`.
These are V observations; the shared motion scale is P.

CW includes reduced-motion preferences, text enlargement and high-contrast
overrides. Retain the behavior as a shared requirement candidate; do not copy
its replacement colours into an approved accessible theme without testing.
Brand/decorative hero animation is not required for enterprise workflows.

GUIDE p. 24 shows a gauge animating to its value when a dashboard loads, without
a duration or easing. Treat this as an optional pattern needing reduced-motion
handling, not an instruction to animate every value update. GUIDE supplies no
new universal motion tokens or toast/autoplay timing.

## 7. Components and interaction specification

The tables below specify **proposal coverage**, not finished production
components. Each component shares the final font, spacing, state and surface
roles; it must not preserve a separate source's visual vocabulary.

### 7.1 Buttons and links

| Aspect | V evidence | Proposal and gaps |
| --- | --- | --- |
| Primary | CS `.cb-btn--primary`: corporate green / white; hover green-hover | A: primary-action hierarchy and corporate direction; exact colour pair/states P from M3 |
| Secondary | CS ghost: transparent, green text/border; hover green fill/white text. UI outline/secondary are different surface variants | P: choose explicit secondary/quiet roles; don't combine both recipes under one name |
| Inverse | CS on-dark: white / green; hover `--fg-on-green-2` | A: context-aware inverse action role; exact pair P from M3, not a global white default |
| Dimensions/type | CS button `14px 22px` padding, `1.5px` border, `2px` radius; caption `12px`, weight `700`, tracking `0.12em`, uppercase. Small padding uses `--sp-2 --sp-4` | V source only; target density/type/shape P |
| Pressed | CS `.cb-btn:active { opacity: 0.9; }` | P: validate/confirm pressed treatment with M3 |
| Focus | CS global outline `2px` solid accent, offset `2px`; CAT uses `3px`/`3px`; UI uses ring utilities | P: one visible shared focus contract across contexts, not competing outlines |
| Disabled / busy / destructive | UI supports disabled/destructive; ANT Button covers disabled, loading, danger and primary action hierarchy | A: require distinct states and duplicate-submit prevention; visual pairs/dimensions P |
| Text links | CS `.cb-link`: uppercase caption, tracking `0.12em`, underline border `1.5px`, hover opacity `0.65` | Enterprise link casing/spacing P; preserve native link semantics |

ANT's action-priority guidance is a behavior reference; no requirement to ship
all Ant Design button variants. Montserrat applies to every variant (R).

**GUIDE baseline (pp. 33-34):** S/M/L/XL heights are `32/40/48/56px`;
L/XL are identified as mobile-friendly by the guide, not certified against a
confirmed accessibility target. Primary/secondary and normal/inverse examples
share icon-only/text-only/combined anatomy and default/hover/disabled states.
The `32px` horizontal inset and `16px` icon/text annotations explicitly say
**variable**; do not make those fixed defaults. Use this vocabulary subject to
M3 compatibility, instead of selecting CAT's `44px` or source padding as the
sole standard. Focus, loading, pressed and destructive states still need the
shared matrix; old button colours must be remapped.

### 7.2 Inputs and forms

V evidence: UI Input uses `border-input`, `bg-transparent`, `rounded-md`,
placeholder muted-foreground, focus ring, disabled opacity and responsive text
classes. Textarea uses the same roles with `min-h-[60px]`. Checkbox uses primary
border and primary/on-primary checked treatment. CAT uses themed surface fill,
border and control-radius tokens and labels above fields.

**A:** reuse semantic labels/help/error structure and native/form behavior,
not transparent-fill assumptions. Themed field surface, foreground, border,
placeholder and focus must be deliberate in every parent context. Empty,
populated, hover, focus, read-only, disabled, required, invalid and submitting
states belong to the common contract. ANT Form supplies validation/submit
coverage; it supplies no Group appearance values.

**GUIDE baseline (pp. 35-36):** the same `32/40/48/56px` size options, L/XL
mobile guidance, optional label above and contextual message below; default,
focus, active, disabled, error and success states. Checkbox includes
indeterminate; radio and toggle have explicit off/on or unselected/selected
examples. Dropdowns are illustrated open and closed. Retain the behavior and
consistent sizes where M3-compatible, not the legacy white/black colour recipe.

P: target size/density assignments, exact padding and label/hint role mappings,
read-only and semantic appearance, checkbox/radio/switch dimensions. Coloured
anatomy blocks without numeric labels are not padding measurements. No complete
verified M3 form-state matrix was accessible.

### 7.3 Dropdowns, selection and search

**R:** dropdowns and search bars must use appropriate themed backgrounds rather
than default plain white or black.

| Surface/state | V source evidence | Source-backed proposal |
| --- | --- | --- |
| Closed field/search well | UI Input and SelectTrigger are transparent; SearchableSelect uses `bg-background` resolving to CW `--cb-surface`; CW also supplies secondary `--cb-surface-2` | A: distinct themed field/search surface role. **Exact value P from M3**; CS secondary `#EAECE8` is only comparison evidence, no longer nominated as the target |
| Popup panel | UI SelectContent, PopoverContent, DropdownMenuContent and Command use `bg-popover`; CW light `--popover` aliases white | A: explicit themed popup surface/foreground/border roles. **Exact values P from M3**; CS quiet `#F4F5F3` is comparison evidence only. Do not retain white or choose a replacement by default |
| Hover/highlight | UI SelectItem focus and Command selected use `bg-accent` / accent foreground; CW resolves these to secondary surface / corporate green | A: reuse the role relationship, P for the complete hover/active/selected differentiation |
| On-green context | CW `.app-topbar` repoints muted, secondary, accent and ring to inverse roles | A: preserve inverse context deliberately; P for field/popup pairs. A body-portalled popup does not automatically inherit header/container variables |
| Search behavior | UI SearchableSelect supports current value, grouped items, clear action, no-match content and conditional search; threshold is `SEARCH_THRESHOLD = 8`. AskCarlShare has a labelled input and submit flow | Reusable behavior evidence, not a mandated eight-option threshold or AI search feature in every application |

Differentiate a **value selector** (Select), **editable search/autocomplete**
and **action menu** (Dropdown); ANT explicitly separates these functions.
Keyboard navigation, active-versus-selected indication, clear action naming,
focus return, loading, no results and error/retry need testable coverage (A).
These are proposed behavior checks, not claims that the inspected app passed
them. Dropdown trigger height, popup width/offset/shadow, search timing and
result-row dimensions remain P.

GUIDE p. 37 verifies search with trailing magnifier, clear control in populated
state and results with thumbnail, title/metadata and dividers. Reuse that
anatomy without requiring images for every enterprise search. GUIDE p. 36's
open/closed dropdown examples and p. 37's light fields do not override the R
themed-fill requirement or establish M3 colour values. Calendar examples on
p. 37 support month navigation, weekday alignment and selected/available-day
distinctions; product availability rules, dimensions and keyboard behavior P.

If custom popup components are later used, theme/context propagation into
portals must be explicit. A native select popup is browser/OS-dependent; do not
promise exact branded popup rendering from CAT's native `<select>` specimen.
No component-library choice is made here.

### 7.4 Tables and cards

| Component | V evidence and locator | Proposal / pending decisions |
| --- | --- | --- |
| Data table | UI Table wraps a semantic table in `overflow-auto`; head uses muted text, rows use `border-b`, hover `bg-muted/50`, selected `bg-muted`, header `h-10 px-2`, cells `p-2` | A: reuse semantic structure/overflow/state roles. P: common density, header surface, sorting/selection/filter/pagination visuals. ANT Table covers structured data, sorting, searching, pagination and filtering; these are capabilities, not mandatory features for every table |
| Catalogue table | CAT `th, td`: `12px` padding, bottom border; header `12px`; nowrap cells | Existing specimen only; conflicts with application density. Not an approved enterprise table spec |
| Corporate content card | CS `.cb-card`: white, `1px` line, `2px` radius; hover/focus-within elevation two and transparent border. Body padding `24px`, gap `12px`; optional media aspect `4 / 3`; default/green variants in CS-C | A: reuse content hierarchy and inverse variant as candidates. Marketing image/title geometry need not apply to data cards |
| Application card | UI Card: `rounded-xl border bg-card text-card-foreground shadow`; header/content/footer `p-6`. CW sets the radius scale and card surface | P: reconcile with restrained corporate card and explicit elevation roles, rather than copying the app's larger radius |

A card is not automatically an interactive element; keep meaningful links and
controls. Empty/loading/error states and narrow-screen table strategy must be
specified where needed. No card min-height, sticky behavior or selection colour is invented.

**GUIDE table baseline (pp. 45-46):** condensed `48px`, comfortable `56px`,
descriptive `64px` row heights; `16px` column gap; single- and two-line cells,
optional thumbnail/avatar, status/progress and row overflow action. Sorting
examples show sorted/unsorted/hovered **headers**, not row selection.
The illustrated three columns with "up to 6" describes that example, not a
universal data-table cap. Confirm density mapping, zoom/wrapped-data behavior,
header height, responsive overflow and M3 compatibility before implementation.
Do not silently replace these with UI `h-10/p-2` or CAT `12px` padding.

**GUIDE card baseline (pp. 47-49):** summary hierarchy with optional category,
body, cover/contain image and action; independent controls, not an entirely
clickable container by default. Product/thumb examples have square media,
flexible image region, fixed information/action area and optional tags/counts/
favorite/quantity controls. Row cards use flexible height and centered data,
with an optional bottom-fixed secondary region. The four-line body example is
not permission to truncate required enterprise information. Numeric card
radii, min-heights and universal padding remain unverified.

### 7.5 Navigation and layout

**R: top navigation is the primary layout; left navigation is an alternative.**

V: GUIDE p. 57 explicitly annotates an `80px` topbar with brand area, up to six
categories and utilities; current-page emphasis, underlined tabs and pagination
are shown. This supplies a non-colour header candidate, not final breakpoint
behavior or a universal six-route cap.
CS-C Header is a sticky white corporate header with green uppercase links,
`aria-current="page"` and an underline. CS CSS uses `20px 48px` desktop header
padding, `28px` nav gap and a `900px` reflow rule.
CW `.app-topbar` instead supplies corporate green with inverse roles. UI AppShell
uses semantic top navigation, an active underline, an overflow "More" menu and
a skip link. It has `h-16 2xl:h-18` sizing classes and an explicit `1600px`
extra-item rule. This is source inspection, not authenticated browser QA.

**A:** prefer CW's green/inverse top-navigation expression for enterprise
applications; retain the CS white header as conflicting evidence rather than
shipping two accidental defaults. Keep branding, navigation and actions as
distinct regions, with clear current-page and keyboard-focus indication.
Overflow belongs in an accessible menu without hiding current-location context.

Left navigation should reuse the same type, semantic surfaces, interactive
states and identity. The inspected UI sidebar provider contains `16rem`
desktop, `18rem` mobile and `3rem` icon widths; these are implementation constants,
**not accepted Group widths**. No validated Group left-navigation composition
was observed. Widths, nesting, collapse behavior and mobile transformation are P.
Do not make the application's mobile bottom bar the design-system default.

P: final header height/padding/logo clear space, selected/hover/focus visual
pairs, breakpoint/reflow contract, menu depth and top/left composition examples.
ANT Menu's top/side distinction supports behavior coverage, not branding.
Reconcile GUIDE's `80px` with CAT's `78px` and AppShell's sizing classes explicitly;
do not infer equivalence. GUIDE does not define left-navigation geometry.

GUIDE pp. 50-56 add optional slider/banner/masthead compositions with flexible
or auto sizing and category/headline/text/action regions; these do not replace
the topbar or impose a fixed hero height. GUIDE pp. 58-59 support an optional
branded footer, grouped links and copyright/legal/language region. No footer
dimensions, carousel autoplay interval or compulsory commerce links are supplied.

### 7.6 Dialogs and feedback

V: UI Dialog uses a Radix portal with a title, description, close action and
footer composition. Its overlay is `bg-black/80`; content uses `bg-background`,
border, `shadow-lg`, `p-6`, `max-w-lg` and `sm:rounded-lg`.
Those are observed application recipes, not target values.
UI Alert has default/destructive variants; Sonner maps toast surface to card,
description to muted text, actions to primary, success/info icons to primary,
warning to gold and error to destructive.

**A:** dialogs should use a deliberately themed surface and the same Montserrat
hierarchy/controls, with content, primary/cancel actions and loading/error states.
Use ANT Modal's confirm/cancel and asynchronous-submit examples to check
functional coverage. Focus containment/return, Escape/outside-close policy,
unsaved work and failed submission must be specified and tested before release;
they were not verified in the running app.

**GUIDE baseline (pp. 42-44):** raised dialog over a semi-transparent scrim;
optional icon/body, title, close and one/two actions. The large-modal anatomy
labels `56px` horizontal and vertical inset. A compact vertical example stacks
actions. The taller sheet-like pattern separates header/content/footer;
`820px`, `660px`, `440px` width labels have no explicit breakpoint/variant
mapping. Preserve them as contextual size candidates, not global viewport
thresholds or proof every dialog needs `56px` padding.

**P:** final width/inset mapping, radius/elevation, responsive behavior and backdrop
colour/opacity. Pure black at 80% is not established by M3; CS's image-only green
scrim is not a dialog specification and must not replace it by analogy.

Feedback needs separate success/info/warning/error meanings, readable text and
non-colour cues; persistent alerts, transient messages and blocking confirmation
have different behavior. ANT Alert documents persistent feedback and those four
types. M3 semantic pairs and feedback placement/dismissal/timing remain P. Do not
convert brand leaf/gold into status text merely because the preview adapter does.

GUIDE pp. 38-41 verify information/success/warning/error variants, toast text
with optional action and close, alert text with optional actions, inline
messages with optional icon/action, and rounded/square pill variants.
Toast width adjusts to content; alert width is auto. Progress is `4px` thin
or `8px` with feedback, optionally labelled; loading/completion examples show
percentage/check affordances. Reuse compatible anatomy and size options.
No fixed toast lifetime/placement, numeric pill radius, spinner size or overlay
shadow is given; do not fill those gaps from screenshots.

### 7.7 Common state coverage

| State | Inspected evidence | Remaining work before implementation approval |
| --- | --- | --- |
| Default / inverse | CS actions/cards, CW topbar | Approve paired foreground/background roles by context |
| Hover / pressed | CS button hover and active opacity; UI hover classes | Verify M3 treatment; ensure mouse-only cues are not essential |
| Focus / focus-within | Conflicting CS/CAT outlines and UI rings; CS card focus-within | Select one visible shared contract including inverse contexts |
| Disabled / read-only | Disabled evidence in UI/CAT; no complete read-only matrix | Confirm semantics, contrast and noninteractive/read-only distinction |
| Selected / current / expanded | UI select indicators, table state, AppShell current link, combobox expanded | Approve consistent non-colour indicators and visual pairs |
| Loading / empty / error / success | ANT functional examples; application command no-match and feedback sources | Define/test behavior by component; no new timings/colours inferred |

### 7.8 Charts and dashboard conventions

Source: GUIDE pp. 15-30.
These fill an evidence gap, not an instruction to build a chart library.
Categorical data colours remain separate from status colours; all current
colour/contrast/order mappings come from M3, not the legacy palette in 4.4.

| Property / pattern | Verified specification and PDF page | Conditional reuse / unresolved point |
| --- | --- | --- |
| Purpose and composition | pp. 15-16: one clear question; audience/readability over decoration; charts for relationships/trends, tables for precise detail; dashboard puts KPIs first, trends second, detail below | Adopt information hierarchy where appropriate. Five-second overview is a design intention, not a measured result or mandatory loading budget |
| Chart anatomy | p. 17: title, optional subtitle, axes/ticks/names, legend, tooltip, overflow action; grid and axis lines `1px` | Reuse anatomy as needed, not every element on every chart. Exact visual roles/pairs M3 P |
| Chart typography | p. 17: title Montserrat Black `18/22px`; paragraph Regular `12/16px`; axis name Bold `12/16px`; tick labels and legend Regular `10/16px` | Contextual type baseline, not a body-scale override. Small metadata needs accessibility/localization review; numeric font weights not printed |
| Chart spacing annotations | p. 17: `16px` separations shown around title/plot and axis-name/legend regions; `8px` plot/tick-label region and `16px` legend marker/text region | Use only for the annotated anatomy. No inferred universal chart padding, tick pitch, minimum plot size or tooltip offset |
| Single-series / categorical / alerts | p. 18 distinguishes these roles and gives an ordered eight-colour categorical example | Retain separation. Exact M3 series values/order and non-colour differentiation P; conflicting old labels/swatches cannot define new tokens |
| Bar chart | p. 19: configurable bar widths `16,8,6,4,2px`; minimum inter-bar gap `2px`; vertical/horizontal examples | Density-dependent options, not an automatic rule selecting the width. Full-scale units and zero baseline policy need chart-specific definition |
| Grouped bar | p. 20: configurable widths `8,6,4,2px`; within-group gap `1px`; between-group gap at least `12px`; axes optional in shown usage | Preserve group distinction; do not apply the plain bar gap to within-group spacing |
| Line / area | p. 21: trends over regular intervals; AREA-specific specification gives fill `30%` and outline `2px` at full series colour | Validate M3 treatment and overlapping-series legibility. Do not silently apply the area outline recipe to every line chart |
| Donut / pie | p. 22: whole `100%`; labels where possible, center total/percentage for donut; default responsive ring `24px`; slice divider `2px` white | Ring geometry is a contextual baseline; divider colour must map to M3/context rather than remain literal white, especially on inverse surfaces |
| Stacked bar | p. 23: widths `24px` or `16px`; "gap between stacked bars" `1px`, minimum "gap between bars" `2px`; divider `1px`, white/G100 | Preserve both gap labels as observed; exact segment-vs-column assignment needs clarification, not an invented model. Divider colour P |
| Gauge | p. 24: minimum/maximum/target context; default responsive ring `16px`; animates to value on load | Confirm range/target semantics per metric; remap legacy track/fill and respect reduced motion. No duration/easing supplied |
| Treemap | p. 24: proportional contribution; label top-left; hide labels that do not fit; top/side inset `8px`; heading Montserrat Bold `16/20px`, support Regular `12/16px` | Add an accessible nonvisual/detail alternative; hiding labels must not hide data access. No numeric minimum-area threshold given |
| Sankey / alluvial | p. 25: flow relationships/proportional nodes; fill opacity `70%` "when enabled", outline `2px` at full series colour | Opacity/state meaning and hover/focus/selection behavior need clarification; do not invent transition or keyboard behavior |
| Dashboard examples | pp. 27-30: shared filter header, KPI cards, trends, exact-detail table, gauges, Sankey, treemap, categorical comparisons and map | Composition validation only; screenshots do not prove exact component dimensions, business semantics or accessible behavior |

**Source ambiguity:** p. 17's literal grid/axis colour annotations appear opposite
to the visible grid/baseline in both light and inverse diagrams; p. 18 has
swatch/hex appearance discrepancies and two-column sequencing ambiguity.
Neither pixel sampling nor a convenient CS chart order resolves them.
Obtain current M3 chart roles and design confirmation. Light/inverse chart
examples establish contexts, **not approval for full-theme dark mode**.

The PDF does not provide complete responsive chart minimums, accessible chart
navigation, contrast checks, export/download rules or a library/distribution
decision. Ant Design's general interaction role does not fill those gaps.

## 8. Conflicts and recommended resolutions

Recommendations are A, not approvals. Named owners are **roles to assign**,
not invented approver identities.

| ID | Conflict / exact difference | Recommendation and reasoning | Status / decision owner |
| --- | --- | --- | --- |
| C1 | R and GUIDE p. 5 Montserrat; CS Carlsberg Sans first; CW/LIVE Sora headings and Manrope body | Honor Montserrat consistently using compatible GUIDE guidance; application font differences do not override it. Validate current M3 compatibility and delivery | Family requirement/documentary support resolved; M3/asset mapping P. Design + brand |
| C2 | M3 exact values remain unavailable; old GUIDE, CS and LEG colours differ (e.g. GUIDE p. 18 green `#00432E` vs CS `#00321E`) | M3 owns all target colours. Keep historical/application comparisons and explicit remapping register, not fallback targets | P current replacements. Malty owner + Group design |
| C3 | CS controls/cards `2px`; LEG `4px`/`12px`; CW base `0.75rem`; GUIDE p. 7 specifies only icon corner `2px` | Restrained CS shape remains application direction, not approved geometry. Obtain M3 roles; do not infer component radius from the icon diagram | P. Design; engineering for compatibility |
| C4 | CS/CW line `#D8DDD9`; LEG `#b7c5bc`; GUIDE old line examples are not current tokens | Obtain M3 divider/control/focus roles and validate contrast separately; do not select CS merely because it looks more corporate | P. Design + accessibility |
| C5 | CS white header versus CW green/inverse topbar | Prefer green/inverse enterprise top navigation. Keep white header as an explicit variant only if approved, not a second default | P visual choice; top-first R. Group design |
| C6 | UI transparent fields/white popovers and GUIDE pp. 35-37 light field examples versus R themed dropdown/search fills | Retain GUIDE anatomy, define explicit themed roles, source their exact values from M3. Withdraw earlier CS fill nominations; approve inverse/portal propagation | P mappings, R direction. Design + engineering |
| C7 | LEG digital status pairs versus CW leaf/gold/OKLCH and inferred adapter tints; M1 fixed system palette | Inspect M3 semantics first; preserve meanings and validate pairs, not decorative brand substitutions | P. Malty owner + accessibility |
| C8 | GUIDE p. 5 Montserrat Black/Bold/Regular and explicit metrics versus CS `300/700/900`, compressed uppercase and CAT/UI scales | Use compatible GUIDE non-colour guidance under M3 foundations; preserve source names/metrics and record mappings rather than merging scales | Evidence resolved; M3 compatibility/role adoption P. Typography/design |
| C9 | LEG `180ms` versus CS `120/220/420ms`; CAT shadow at rest versus CS on interaction | Verify shared motion/depth roles; retain source contexts and reduced-motion behavior, not the last stylesheet's result | P. Interaction/design |
| C10 | CS `900px`, CAT `760px`/`420px`, CW `63.999rem`, AppShell `1600px`; GUIDE p. 11 gives device columns/gutters but no viewport ranges | Reuse compatible 4/8/12-column and 16/24/32px gutter guidance; define/test numeric breakpoints separately, not by unioning queries | Grid evidence resolved; responsive contract P. Design + engineering |
| C11 | LEG Group is light-only; CW has green-grey OKLCH dark mode; GUIDE pp. 17/34 show inverse charts/buttons | Inverse contexts are not a full-mode contract. Do not copy old inverse colours or infer application dark support/default | P. Product + design |
| C12 | Proposed name/path resembles existing `carlsberg-group` runtime alias | This document creates no new runtime ID. Preserve old alias/export values; an incompatible replacement needs an explicit version/migration decision | P. Engineering + product |
| C13 | CW comments prohibit gradients on plain surfaces; CS image scrim and GUIDE p. 13 image filters allow gradients | Compatible when scoped to imagery: retain flat plain surfaces and optional image-only treatments. GUIDE does not authorize gradients on controls or modal scrims | Context distinction resolved; M3 tint/asset treatment approval P. Brand |
| C14 | GUIDE p. 11 spacing illustrates 40/56/80px not in CS named sequence, while CS includes 12/96/128px | Use compatible GUIDE rhythm; map/version tokens explicitly without silently deleting legacy steps or constructing a merged scale | P. Foundation owner + engineering |
| C15 | GUIDE pp. 33/35 four control heights 32/40/48/56px versus CAT 44px and UI utility sizes | Adopt compatible GUIDE size vocabulary; map density and touch/keyboard requirements after target confirmation | Evidence resolved; adoption P. Design + accessibility |
| C16 | GUIDE p. 46 rows 48/56/64px and p. 45 16px column gap versus CAT 12px cell padding and UI h-10/p-2 | Specify contextual density variants from compatible GUIDE guidance; distinguish gap from per-cell padding and header from data rows | Evidence resolved; mapping P. Data UX + engineering |
| C17 | GUIDE p. 57 topbar 80px versus CAT 78px and AppShell h-16/2xl:h-18; white vs green header remains C5 | Use 80px as authoritative non-colour candidate where M3-compatible, then validate responsive/reflow behavior. Do not silently retain app height | P. Group design + engineering |
| C18 | GUIDE p. 5 repeats headline-large for 28/32 and 24/28; p. 17 uses chart-specific 12/16 instead of body 12/18 | Preserve both source entries and contexts. Obtain canonical names/role mapping; no silent renaming or deduplication | P. Typography owner |
| C19 | GUIDE p. 17 written grid/axis colours appear reversed against diagrams; p. 18 swatches/printed hex and total order are ambiguous | Keep source discrepancy visible; M3 resolves target colours, design owner confirms roles/order. No sampled replacements | P. Malty/chart design owner |
| C20 | GUIDE 8/10px information text, compressed display leading and animation examples versus unconfirmed accessibility target | Treat as historical metrics, not mandatory minimum text or sufficient accessibility. Validate/adapt after target approval with an explicit exception record if required | P. Accessibility + typography |
| C21 | GUIDE pp. 42-44 dialog 56px inset and width labels 820/660/440px versus UI p-6/max-w-lg | Preserve context-specific candidates; confirm responsive assignment. No inferred breakpoint, scrim alpha, radius or shadow from either source | P. Interaction/design |

Conflict process: identify property/context -> cite competing evidence -> apply
scoped source authority -> present recommendation -> obtain named approval ->
record resolution/version -> implement only authorized changes. No averaging,
timestamp precedence, default-library substitution or CSS-cascade "winner"
counts as design approval.

## 9. Reuse and update assessment

These are future implementation recommendations, not changes made by this
document. Existing code remains authoritative for current behavior.

### 9.1 Tokens and generation

| Existing surface | Reuse potential | Update / confirmation needed |
| --- | --- | --- |
| LEG `--ds-primary`, `--ds-on-primary`, `--ds-primary-hover` | Existing action-role interface; current values match CS | Obtain exact M3 replacements/pairs and all interaction states; source matching is not colour approval |
| LEG `--ds-brand-*` | Primitive-role structure and historical comparison data | Do not carry swatches forward as approved values; map to verified M3 primitives separately from semantic roles |
| LEG `--ds-bg`, `--ds-surface`, `--ds-surface-muted`, `--ds-text`, `--ds-text-muted` | Existing semantic roles match observed application concepts | Verify all values in M3; add explicit field/search/popup/inverse coverage after approval, not overloaded surface defaults |
| LEG `--ds-font`; CAT `--ds-heading-font` fallback | Existing Montserrat stack and heading role can support R without a new font abstraction | Ensure every future control/portal uses the approved family; hosting/weights/coverage still P |
| LEG shared `--ds-space-1..8`, `--ds-content-width` | Role interfaces and subset of CS observations | Map to M3-compatible GUIDE p. 11 rhythm/grid explicitly; 40/56/80px are absent, other legacy steps need decisions. Container/outer-margin values remain P |
| LEG `--ds-border`, `--ds-focus`, `--ds-radius-control/card`, `--ds-duration` | Preserve interfaces for current consumers | Values conflict with references; resolve before changing. Focus/disabled/state coverage incomplete |
| LEG `--ds-success*`, `--ds-warning*`, `--ds-danger*`, chart roles | Existing semantics/names may be retained where meanings match | Do not approve current colours or chart sequence without M3/contrast review; info and state pairs incomplete |
| LEG `--ds-group-display-*`, `--ds-group-shadow`, `--ds-group-ease` | Have identifiable CS display/depth/easing counterparts | Use only in matching approved contexts, not all app headings/cards |
| Portable generator / export checks | Existing CSS-first export workflow can be reused | Current script expects exact legacy selectors and only three outputs; adding an official theme later requires an explicit generator/test migration, not hand-editing generated CSS |
| CW preview generator | Useful for comparing application candidates | Not the official theme source. Hand-supplied primitives and inferred status tints must not become approval evidence |
| `data-theme` / `data-mode`, existing controller | Existing framework-neutral mechanism can remain | New ID, mode support, nested scopes and portal inheritance need decisions; no runtime switcher requirement is introduced |

### 9.2 Components and patterns

| Existing item | Reuse | Needs update / missing coverage |
| --- | --- | --- |
| CAT `.button`, `.primary`, `.secondary`, `.quiet`, `.group-button` | Semantic-token recipe approach and visible specimens | Reconcile with compatible GUIDE 32/40/48/56px sizes, common Montserrat type and full state/context matrix; M3 colours only |
| CAT field selectors / `.form-demo` | Labels and token consumption | Separate field/search/select/popup surfaces; demonstrate validation/read-only/disabled/focus |
| CAT `.group-card`, `.example`, table / `.table-wrap` | Reusable catalogue examples and overflow demonstration | Map GUIDE card anatomy and 48/56/64px table density; resolve radius/elevation/type; add actual selection/sort/empty/loading only when specified |
| CAT `.topbar` / `.sidebar` | Reference shell structure | Compare GUIDE 80px topbar with current 78px. Catalogue anchor navigation is not a product nav; top-first/left-alternative examples and reflow remain missing |
| CS-C Button / Card / Header | Candidate visual anatomy and props/variant concepts | Not a direct dependency/export in this repo; marketing-specific type/layout and incomplete enterprise states need adaptation |
| UI Input / Select / SearchableSelect / Command / Popover / DropdownMenu | Candidate behavior composition, grouping, clear/no-match structure | Sibling React/Radix/cmdk dependencies are not installed here. Future adoption requires a library decision, themed fill/portal roles and interaction testing |
| UI Table / Card / Dialog / Alert / Sonner | Candidate semantics/state structures | Not current catalogue exports. Reconcile visual tokens and complete feedback/accessibility coverage before porting |
| Charts, progress, pills, calendar, banners/footer | GUIDE anatomy and source-backed non-colour measurements, plus limited existing specimens | Guidance reuse is not a claim that functioning portable components exist. Add only required patterns after M3 mapping; preserve ambiguity/approval records |
| Existing tests | Generation freshness, selector/contract and download checks remain useful | They do not prove source fidelity, accessible contrast, typography, keyboard behavior, responsive layouts or browser state fidelity |

No complete component library can be claimed as reusable from this catalogue:
its components are HTML/CSS specimens. Reuse the CSS-first mechanism where
possible rather than initiating a framework rewrite.

## 10. Pending confirmations and approval boundary

### Newly resolved evidence gaps

- The Digital Style Guide/UI Kit is accessible, identified by hash, and inspected
  visually and textually across all 59 pages. It is not the separately cited
  2017 corporate print guide; that source distinction remains.
- Montserrat now has direct GUIDE support, in addition to the product requirement.
- Exact historical typography, grid/gutter/rhythm, icon, control, table,
  topbar, progress, overlay and chart specifications now have page provenance.
- Image-only gradients and plain UI fills can be distinguished without
  treating them as one contradictory global rule.
- Historical palette locations/remapping needs and internal PDF ambiguities
  are documented. **No current M3 colour gap or final theme approval is resolved
  by merely obtaining the older PDF.**

### Remaining decisions

| ID | Required evidence / decision | Why it remains pending |
| --- | --- | --- |
| P1 | Obtain inspectable/pinned M3 foundation/theme variables and component-state nodes | Partial editor access cannot verify exact values or approved adaptations |
| P2 | Confirm supplied GUIDE's governance/revision status and named brand approver | Availability/inspection is resolved; metadata is not an approval/version policy and the cited 2017 print guide is distinct |
| P3 | Confirm Montserrat assets, numeric weight mapping, fallback/script coverage and M3 compatibility | GUIDE verifies family/hierarchy metrics, not asset delivery, role renaming or compatibility with current M3 |
| P4 | Obtain exact M3 palette and approve corporate/neutral/line/field/search/popup/inverse role mappings | Historical PDF and application values are not target colour authority |
| P5 | Confirm shared semantic palette and accessible pairs in every state/context | M1/LEG/CW differ; no M3 extraction or contrast testing |
| P6 | Confirm M3-compatible GUIDE type/rhythm/grid/control/table/chart guidance and approve shape/motion/elevation; specify numeric responsive breakpoints | Measurements are verified but adoption is not; GUIDE lacks breakpoint ranges and general radii/shadows. Source naming/gap ambiguities need resolution |
| P7 | Confirm light-only versus light/dark, defaults and inverse-context treatment | CW dark values and GUIDE inverse charts/buttons do not establish target mode support |
| P8 | Confirm accessibility target and supported browser/input/assistive-technology matrix | WCAG 2.2 AA remains an architecture proposal, not a confirmed target |
| P9 | Confirm top-navigation expression, GUIDE 80px candidate mapping, left-layout geometry and reflow | Top-first/left-alternative is required; GUIDE supplies topbar evidence but no left geometry/breakpoints; visual/state choices remain open |
| P10 | Decide legacy aliases/export compatibility, canonical ID/version and deprecation | `carlsberg-group` already means current Global at runtime |
| P11 | Decide CSS-only versus component adapters/library, distribution and release governance | Ant Design as a reference does not authorize an Ant Design dependency |
| P12 | Record design/brand/accessibility/engineering approvers and resolution IDs | No final theme approval is supplied by this discovery |
| P13 | Resolve PDF duplicate type role, chart grid/axis annotation, palette ordering/appearance and stacked-bar gap ambiguities | Current M3 roles can replace legacy colours but cannot retroactively make ambiguous annotations unambiguous |
| P14 | Confirm icon/image assets and rights, required chart/pattern coverage and accessible alternatives | PDF inventories and screenshots are not redistribution licenses or a component implementation contract |

## 11. Phased next steps and future verification

No implementation step below is authorized by this document alone.

### Phase 1: complete source evidence

1. Obtain inspectable/pinned M3 foundations, palette and state nodes; extract
   exact property values with node/version/role provenance. Map the inspected
   GUIDE's compatible non-colour guidance; do not reintroduce its old colours.
2. Resolve C1-C21 against the property-scoped authority policy. Record
   the observed value, proposed mapping, approval status, decision owner and
   approved exceptions; leave unresolved properties blocked.
3. Review Montserrat typography and both layout compositions using the exact
   proposed source values; no guessed dimensions.

### Phase 2: approve the contract

1. Approve the token-role/state matrix, modes, responsive and accessibility
   targets, plus library/distribution boundaries.
2. Characterize existing selectors, generated exports and appearance behavior
   before an incompatible change, especially the `carlsberg-group` alias.
3. Approve an incremental migration plan; preserve current applications and
   unmodified legacy exports until the agreed boundary.

### Phase 3: implement only after authorization

1. Add the approved semantic mappings and component recipes incrementally,
   generating exports through the existing pipeline rather than editing output.
2. Verify exact approved token values/roles and reproducible generation; retain
   the legacy contract tests.
3. Test buttons, fields, selectors/search, tables/cards, top/left navigation,
   dialogs and feedback for default/inverse and all applicable states.
4. Measure approved contrast targets, keyboard/focus behavior, Montserrat
   rendering, text enlargement, responsive/reflow behavior, reduced motion and
   theme propagation into portals. Test dark mode only if it is approved.
5. Publish only after source-traceability and design/accessibility sign-off.

### Discovery completion criteria

- Every requested property/component category is covered above, including
  explicit P entries where exact source specifications are unavailable.
- Every exact visual value has an identified inspected source/locator.
- Source observations, product requirements, proposed mappings and approvals
  are separated.
- Reuse/update assessment concerns actual existing tokens/specimens versus
  external candidate components, not an assumed installed library.
- Only this Markdown proposal is updated in this revision; CSS, tokens,
  components, generated exports, application code and the architecture document
  remain unchanged.
