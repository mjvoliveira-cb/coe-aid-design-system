# Canonical token architecture

Status: implemented token structure; theme values remain a proposal pending M3 and owner approval  
Date: 2026-12-22

## Purpose and non-goals

`tokens.css` is the canonical, framework-independent source for shared
foundations and two official theme mappings:

- `carlsberg-group`
- `aid-modern`

The structure allows both themes to share token names and component behavior
while expressing different visual roles. This is a token contract, not a
component package. The proposed shared component contract is documented
separately in [COMPONENT-ARCHITECTURE.md](./COMPONENT-ARCHITECTURE.md). Neither
document redesigns the catalogue, alters application business logic or begins
ACA implementation.

The official theme mappings are **not approved designs**. They currently
preserve the existing Carlsberg Global and AiD values so that existing preview
behavior and consumers continue to work. Until verified against Malty 3.0 and
approved, those colour values are explicitly legacy/unapproved; do not cite
this implementation as proof of M3 compliance.

## Source authority

| Source | Token authority | Evidence and limit |
| --- | --- | --- |
| Malty 3.0 | Shared foundations and current colour values for both themes | Supplied Figma editor inventory/canvas are accessible, but exact foundation variables and theme values have not been extracted. Values pending M3 review cannot be labeled approved |
| Carlsberg Digital Style Guide/UI Kit PDF | Non-colour Carlsberg layout/component guidance where M3-compatible | 59-page PDF visually and textually inspected for the Group proposal. Its `2021` file metadata is not a verified Malty release. Its colours are excluded from current mappings |
| CarlShare | Primary Carlsberg Group application direction | Local stylesheet and components are application evidence; values currently reused for compatibility remain unapproved |
| Portfolio Hub | AiD Modern application direction | Local CSS snapshot and selected UI sources are application evidence; they do not override M3 |
| Connected Worker | Cross-application behavior/context validation | Does not provide AiD Modern branding, tokens or library choice |
| Ant Design | Interaction/functionality reference | No brand, token, color, dimension, shadow, radius, icon or dependency values adopted |

See the [Group proposal](../themes/carlsberg-group/THEME.md) and
[AiD Modern proposal](../themes/aid-modern/THEME.md) for per-property evidence,
conflicts and unresolved approvals. A source observation is not an approval.

## Token layers and naming

The layers are implemented in one CSS file, scoped by `data-theme`; they are
conceptual boundaries, not separate packages or files.

| Layer | Current names | Responsibility |
| --- | --- | --- |
| Shared foundation | `--ds-foundation-*` | Cross-theme typography-family requirement and candidate layout, spacing, control, grid, table, topbar, icon and chart-line measurements |
| Legacy foundation aliases | `--ds-space-*`, `--ds-content-width`, `--ds-duration` | Preserve existing consumer contract while M3 foundation equivalence is unresolved |
| Theme palette primitives | `--ds-palette-*` | Source-specific values required by a theme expression; do not consume directly in components |
| Semantic roles | `--ds-role-*` | Page/surface/text/action/focus/field/popup/navigation/feedback/interaction meanings, mapped to theme primitives |
| Compatibility aliases | Existing `--ds-bg`, `--ds-surface`, `--ds-primary`, `--ds-success`, `--ds-font`, `--ds-radius-*` and theme extensions | Keep established catalogue and downstream consumers working; new code should use semantic roles after approval |
| Evidence metadata | `--ds-status-*` | Custom-property string markers recording whether a token group is proposal, legacy, candidate or pending. They are **not visual values** and must not be used in CSS component declarations |

Theme-scoped code sets values; components should read semantic roles. Use
primitive tokens only to define roles. Add component tokens only for an
identified, repeated component contract; the present control/table/topbar/icon
measurements are candidate foundations, not component implementations.

## Status contract

The CSS metadata and this document classify values as follows:

| Status | Meaning |
| --- | --- |
| `required` | Explicit product direction, e.g. Montserrat family; does not determine unverified numeric weights or asset delivery |
| `verified-observation` | Direct source value/structure with traceable file/selector/page. It verifies the observation, not adoption |
| `proposed` / `candidate` | Source-backed mapping offered for review; not approved |
| `legacy-unapproved` | Existing value kept to avoid a compatibility break; not an authoritative future theme value |
| `pending` | Exact authoritative evidence, mapping, conflict decision or approval is not available |
| `approved` | Owner-approved, M3-compatible mapping with recorded provenance and decision. No complete theme colour mapping currently has this status |

The `[data-theme]` selector sets `--ds-status-*` metadata for the candidate
foundations; official theme selectors inherit it and identify their mapping as
a proposal. Dark AiD selectors preserve current mode behavior; this is not a
decision that dark mode is an official requirement. The metadata is descriptive,
not a machine-enforced access-control or build gate.

## Foundation registry

| Token family | Current token(s) | Source / status | Decision needed |
| --- | --- | --- | --- |
| Font family | `--ds-foundation-font-family` | Montserrat is a user requirement and appears in both theme directions; current fallback stack is preserved. Family is required; font file/weights/scripts are pending | Confirm assets, licensing/hosting, fallbacks and numeric weights |
| Spacing compatibility | `--ds-space-1..8` (`4,8,12,16,24,32,48,64px`) | Existing shared values retained; not verified as M3 | Map to M3, reconcile GUIDE `8px` rhythm / exceptional `4px` and its `8,16,24,32,40,48,56,64,80px` examples; preserve aliases |
| Grid candidates | `--ds-foundation-grid-columns-*`, `--ds-foundation-grid-gutter-*` | GUIDE p. 11: 4/8/12 columns and 16/24/32px inter-column gutters; candidate pending M3 | Confirm compatibility, viewport mapping, container/outer margins |
| Control size candidates | `--ds-foundation-control-height-s/m/l/xl` (`32/40/48/56px`) | GUIDE pp. 33/35, candidate pending M3 and accessible density choice | Assign sizes by control/context; do not assume one default |
| Table density candidates | `--ds-foundation-table-row-condensed/comfortable/descriptive` (`48/56/64px`) | GUIDE p. 46, candidate pending M3 | Confirm row content, zoom and responsive use |
| Topbar candidate | `--ds-foundation-topbar-height: 80px` | GUIDE p. 57 and PH implementation evidence; Group proposal records 78px catalogue header conflict. Candidate only | Confirm shared M3 mapping, breakpoints and responsive transformation |
| Icon geometry candidates | `--ds-foundation-icon-canvas/stroke/corner-radius` (`24/2/2px`) | GUIDE p. 7; icon-specific geometry only | Verify approved asset/library, compatibility and rights; not a component radius |
| Chart line candidate | `--ds-foundation-chart-line-width: 1px` | GUIDE p. 17 chart anatomy; candidate only | Confirm chart role, contrast and M3 compatibility |
| Content width | `--ds-content-width: 1280px` | Existing contract retained, source mapping unverified | Compare separately with catalogue, app and screen container roles |
| Motion | `--ds-duration: 180ms` | Existing AID/portable contract retained; PH observed 150ms and other sources differ | Resolve shared motion/easing and reduced-motion behavior |
| Radius / elevation | Existing `--ds-radius-control/card`, theme shadows | Existing theme observations retained; shared scale unresolved | Confirm separate semantic roles, M3 compatibility, surface assignments and dark recipes |
| Breakpoints | `--ds-status-foundation-responsive: "breakpoints-pending"` | Sources use different queries/utility layers; exact shared ranges unavailable | Approve breakpoints and test layouts; no numeric placeholders that look like values |

Grid gutter is not outer margin. Chart/icon numerical specifications do not
become general component spacing/radius. GUIDE metrics are candidates
conditional on M3, not silent approvals.

## Theme and semantic mapping registry

All current values below are **legacy/unapproved values**, retained to preserve
the existing catalogue and exports. The semantic role names and distinctions
are the intended contract; M3 must verify the exact values before approval.
Full exact candidate values and conflicting source observations are in each
theme proposal.

| Semantic role family | Group candidate source | AiD Modern candidate source | Current status |
| --- | --- | --- | --- |
| Page background / raised / subtle surface | Existing Carlsberg Global CSS mapping | Existing AiD / Portfolio Hub CSS mapping | `legacy-unapproved`; verify all current M3 neutrals |
| Primary action / foreground / hover | Existing Group primary and inverse pair | Existing AiD charcoal and inverse pair | `legacy-unapproved`; verify semantic role and context pairs |
| Primary / secondary text | Existing Group ink variants | Existing AiD ink and muted neutral | `legacy-unapproved`; accessible pairs not certified |
| Border / control border / focus | Existing Group divider/focus candidates | Existing AiD divider, stronger input border and focus pair | `legacy-unapproved`; control boundaries and focus remain distinct pending approval |
| Field/search and popup | Existing muted Group surface candidate | Existing PH tinted search/filter surface and muted popup candidate | `proposed-unapproved`; explicit roles now exist. No component is restyled to use them in this step |
| Success / warning / error | Existing digital Group mappings | Existing AiD values retained, including the known status-pair differences | `legacy-unapproved`; resolve shared M3 pairs, use non-colour cues |
| Information / disabled / selected / active | Some candidates and component-specific examples | Partial values/examples | `pending` where no verified shared role/mapping exists |
| Navigation context | Existing Group green/inverse roles | Existing charcoal navigation roles, distinct from action roles | `proposed-unapproved`; exact M3 values and top/left applications pending |
| Chart categories | Existing Group three chart aliases | Existing AiD five chart values | `legacy-unapproved`; M3 sequence/order and contrast unverified |
| Domain tags / progress / blur / shadows | Group-specific display extras; no new general tag contract | Existing AiD domain tag/progress/process/card tokens | Optional theme extensions; not shared foundations or generic business semantics |

The mapping does not calculate new colours, mix source swatches or claim contrast.
`--ds-status-colours` and `--ds-status-semantic-mappings` visibly distinguish
the current compatibility implementation from approved token data.

## Runtime IDs, generation and compatibility

`tokens.css` remains the root canonical source; there is no `themes/tokens.css`
in this repository. `scripts/generate-theme-tokens.cjs` emits:

| Export | Selectors | Compatibility |
| --- | --- | --- |
| `themes/aid-modern.css` | `aid-modern` and legacy `aid`; dark rules for both | New official name plus old identifier |
| `themes/carlsberg-group.css` | `carlsberg-group`, legacy `carlsberg-global` and `carlsberg` | New official name plus old identifiers |
| `themes/aid.css` | Same selector contract as AiD Modern | Retained filename |
| `themes/carlsberg-global.css` | Same selector contract as Group | Retained filename |
| `themes/malty.css` | Historical `malty` | Retained legacy catalogue mapping; not one of the two official themes |

The shared spacing/content/duration tokens are copied into every standalone
export. Existing framework-neutral `data-theme` / `data-mode` attributes remain.
The catalogue continues to expose Connected Worker and Portfolio Hub as
application previews through the separate adapter generator; they are not
official standalone theme exports.

No theme ID is removed. Existing properties continue as aliases to new semantic
roles for Group and AiD Modern. Values in the legacy exports remain unchanged
for their corresponding themes. New official options/downloads are additive;
existing options and files remain. This is source compatibility, not a promise
of a deprecation window or package release policy.

Generator output is generated, never hand-edited. Update `tokens.css`, run
`node scripts/generate-theme-tokens.cjs`, then `node scripts/generate-theme-tokens.cjs --check`.
The app-preview generator remains independent and must still pass its `--check`.

## AI-agent consumption rules

1. Select the assigned official theme ID once for the target application; do
   not introduce runtime switching unless requested.
2. Read this document and the selected theme proposal before styling.
3. Use shared `--ds-foundation-*` candidates only with their documented status;
   use existing `--ds-space-*` aliases for compatibility until migration approval.
4. Build component rules from `--ds-role-*` semantics, not raw palette values.
   Never use `--ds-status-*` as a visual token.
5. Treat all current colour and semantic mapping values as legacy/unapproved
   until M3 evidence and explicit approval are recorded. Do not copy application,
   PDF-legacy, screenshot, or Ant Design colours to fill a gap.
6. Keep field/search, popup, card and page roles distinct. Portal/context
   propagation is a component concern, not something a new hex value solves.
7. Preserve existing alias IDs/exports and report any proposed incompatible
   change before modifying them.
8. Use a pending status instead of guessing when a value or behavior is absent.
   An implementation needed before approval must be called out as a blocker or
   a temporary compatibility exception with its consumer and rollback path.

## Conflict and approval register

| ID | Conflict / open decision | Status | Exit evidence |
| --- | --- | --- | --- |
| T1 | Exact Malty 3.0 foundation, colour and component-state extraction is incomplete | Pending | Pinned Figma/source export with role IDs, modes and values |
| T2 | Existing AID/Global mappings differ from theme proposals' pending final values | Legacy mapping retained | Approved token-by-token resolution and source traceability |
| T3 | Group GUIDE spacing/control/table/topbar candidates need M3 compatibility; PDF colour values are excluded | Candidate | Explicit compatible-property approval; no legacy colour carry-forward |
| T4 | Existing semantic status foreground/background pairs conflict across apps/AID | Pending | Current M3 semantics, context pairs and contrast results |
| T5 | Field/search/popup semantic roles are established but their exact mappings unapproved | Proposed | M3 role values, light/dark/context and portal verification |
| T6 | Radius, border widths, shadows, motion, icon assets and responsive breakpoints are incomplete or conflicting | Pending | Property-specific source evidence and decision-owner sign-off |
| T7 | Whether `aid` / `carlsberg-global` / `carlsberg` aliases need a future deprecation policy | Preserved | Product/engineering decision before any removal |
| T8 | Distribution, component adapters and release/version governance | Pending | Maintainer/engineering decision; no library assumed |

No final visual values or accessibility conformance are approved by this
architecture step. Those require source verification, design decisions and
validation in consuming applications.
