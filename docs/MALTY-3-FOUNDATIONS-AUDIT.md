# Malty 3.0 foundations audit

Date: 2026-12-28

Scope: read-only repository and Figma inspection; recommendations only

Status: **incomplete source audit**; no Malty values or mappings approved

## 1. Executive summary

**Confirmed:** The repository implements a canonical CSS token structure,
two theme mappings, generated theme exports, and token-backed component
styles. The selected Figma section exposes a Carlsberg theme mode and some
colour-variable names. The current theme values are legacy or proposed
compatibility mappings, not verified Malty 3.0 values. [F1, R1, R2]

**Unverified:** No exact Malty variable value was retrieved during this audit.
The Figma MCP configuration was supplied, but Figma MCP tools were not exposed
to this session. A browser inspection of the selected Figma node provided
names and mode labels, not a variable export; an attempt to open the primary
foreground variable's details timed out. Therefore this report cannot establish
exact matches, mismatches, complete variable coverage, or Malty compliance.

**Requires approval:** Both themes, their role assignments, foundation
dimensions, mode support, and any future implementation changes remain subject
to the existing source-verification and design-approval process.

## 2. Audit scope and methodology

- Read the canonical tokens, generation and test code, component styles,
  architecture and governance documents, and both theme proposals.
- Inspected the shared Figma editor's accessible layer and Inspect panel at
  the supplied node. Names and mode labels below are **browser observations**,
  not MCP output or a complete variable collection. No screenshot was used as
  a source for values and no values were inferred from appearance.
- Searched the session's tool inventory for Figma MCP design-context and
  variable tools; none were exposed. The supplied configuration names a remote
  server, but does not itself make an authenticated MCP tool available.
- Compared source roles only where an explicit name or context was visible.
  Repository values are cited as current CSS declarations, never as Figma
  values. Evidence confidence applies to the observation described, not to an
  unverified mapping.
- No accessibility, contrast, browser compatibility, or production-readiness
  assessment was performed.

### Finding labels

| Label | Meaning in this report |
| --- | --- |
| **Confirmed** | Directly observed in the named repository file or Figma browser panel; not a design approval. |
| **Proposed** | A possible future comparison or mapping; not approved or necessarily equivalent. |
| **Inferred** | A hypothesis based on naming or context, explicitly not a verified relationship or value. |
| **Unverified** | Exact value, behavior, coverage, or equivalence is not established by accessible evidence. |
| **Requires approval** | Named design, brand, accessibility, or engineering owners must decide before adoption, as applicable. |

## 3. Figma sources and retrieved context

**Confirmed, browser only:** The selected [Carlsberg colour section][F1] is
`Brand Theme / Colours / Carlsberg`, with `themes: carlsberg` shown in its
Inspect panel. The panel displays `global: Auto (Mode 1)`, a second `global:
Auto (value)`, `screens: Auto (xs)`, `ZZZ-global: Auto (value)`, `font-set:
Auto (latin-languages)`, and `Size: Auto (Default)`. These are displayed mode
labels; they do not prove collection IDs, actual fallback resolution, or
supported responsive breakpoints.

The same panel lists `colors/white/900` under background colours,
`colors/black/800-10` under border colours, and `colors/gray/200`,
`colors/black/800`, `colors/gray/300`, and
`colors/foreground/default/primary` under selection colours. The selection
listing also indicates additional colours. These are names or uses visible for
the selected section, not necessarily a complete design-system role inventory.

**Unverified:** No exact variable values, alias targets, colour scales,
typographic metrics, layout measurements, shadow definitions, z-index
conventions, breakpoint values, or complete collection/mode definitions were
retrieved from MCP or the browser. The browser's `Hex` format selector is not a
value. The [AiD Modern theme proposal](../themes/aid-modern/THEME.md) documents
an earlier observation of a separate Malty theme layer; its values were not
retrieved in this audit.

## 4. Existing Design System foundations

**Confirmed:** [R1] defines shared `--ds-foundation-*` candidates, theme-scoped
`--ds-palette-*` primitives, shared semantic `--ds-role-*` names, legacy
`--ds-*` aliases, and descriptive `--ds-status-*` metadata. The metadata is
not a build approval gate. Group and Modern use different theme mappings,
while components consume shared roles and foundation/legacy sizing tokens.

The token source explicitly marks theme mappings, colours, responsive
foundations, shape, elevation, and mode support as proposed, legacy, or
pending. The generator [R3] emits standalone official and compatibility CSS
from a narrow set of flat CSS rules; [R4] checks generation freshness and
selected selector/property contracts, not Malty equivalence. Component
recipes [R5] use semantic colours but also existing spacing/radius aliases and
some literal measurements. These observations do not imply the recipes are
approved. Source hierarchy and AI-consumption rules are documented in [R2,
R6, R7].

## 5. Comparison matrix

All Figma references in this matrix refer to [F1] unless otherwise stated.
`G` means Group light and `M` means AiD Modern light. Values in the repository
column are CSS values, not Malty values. **Approval required: yes** for every
proposed adoption or mapping below. Confidence is **high** for the listed
browser labels or repository declarations where observed, and **low** for
all suggested Figma-to-repository equivalence.

| Foundation category | Figma variable or reference | Figma value | Existing token and current value | Alignment; proposed comparison | Confidence | Approval | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Brand primary | Carlsberg colour section; exact brand variable not exposed | Unverified | `--ds-role-action-primary-background`: G `#00321e`; M `#212833` | Unverified. Compare each theme's action context against its own authoritative mode; do not assume the selected section supplies the required role. | Low mapping | Yes | F1, R1 |
| Background | `colors/white/900`, shown under background colours | Unverified | `--ds-role-surface-raised`: G and M `#ffffff` | Unverified. **Inferred:** names suggest a possible surface comparison; they do not prove semantic equivalence or equal values. | High label; low mapping | Yes | F1, R1 |
| Border | `colors/black/800-10`, shown under border colours | Unverified | `--ds-role-border-default`: G `#b7c5bc`; M `#d7e0e2` | Unverified. Compare rendered context, alias and opacity before proposing an assignment. | High label; low mapping | Yes | F1, R1 |
| Colour scales and shades | `colors/gray/200`, `colors/gray/300`, `colors/black/800` shown in selection colours | Unverified | G `--ds-palette-surface-muted: #eaece8`; M `--ds-palette-surface-muted: #f0f2f3` | Unverified. Names expose individual references only, not a complete scale or equivalent surface roles. | High labels; low mapping | Yes | F1, R1 |
| Foreground | `colors/foreground/default/primary`, listed in selection colours | Unverified | `--ds-role-text-primary`: G `#0c1a14`; M `#212833` | **Proposed:** compare as a primary-text role after resolving the Figma variable and usage. Equivalence is unverified. | High label; low mapping | Yes | F1, R1 |
| Page and field backgrounds | No matching Figma role verified | Unverified | `--ds-role-page-background`: G `#f4f5f3`, M `#f0f2f3`; `--ds-role-field-background`: G `#eaece8`, M `#f0f2f3` | Unverified. Compare page and field contexts independently; equal local values need not imply one role. | Low | Yes | F1, R1 |
| Interaction and feedback | No exact interaction or status variable verified | Unverified | `--ds-role-focus-indicator`: G `#1e64aa`, M `#4b87c5`; success, warning and error roles exist | Unverified. Retrieve state-specific variables and foreground/background pairs before mapping. | Low | Yes | F1, R1, R2 |
| Typography family | `font-set: Auto (latin-languages)` shown as a mode label; no family variable verified | Unverified | `--ds-foundation-font-family: "Montserrat", system-ui, sans-serif` | Unverified. Confirm family, font assets and fallbacks in the relevant Figma modes; mode name is not a font value. | High mode label; low mapping | Yes | F1, R1 |
| Typography sizes, weights and line heights | No Figma variable or scale retrieved | Unverified | No corresponding shared size/weight/line-height scale defined in canonical `tokens.css` | Missing canonical scale; M3 alignment unverified. Inventory actual variable roles and typography styles first. | High repository observation; low mapping | Yes | F1, R1, R2 |
| Spacing | No Figma spacing variable retrieved | Unverified | `--ds-space-1..8`: `4, 8, 12, 16, 24, 32, 48, 64px`; foundation unit `8px` and exceptional `4px` | Unverified. Compare scale, semantics and units before any migration; preserve compatibility aliases. | High repository observation; low mapping | Yes | F1, R1, R2 |
| Sizing | `Size: Auto (Default)` is a displayed mode, not a measurement | Unverified | `--ds-foundation-control-height-s/m/l/xl`: `32/40/48/56px` | Unverified. Resolve actual size variables and intended controls/density. | High mode label; low mapping | Yes | F1, R1 |
| Grid and layout | No Figma grid or gutter variable retrieved | Unverified | `--ds-foundation-grid-columns-mobile/tablet/desktop`: `4/8/12`; gutters `16/24/32px` | Unverified. Compare named breakpoints, gutters and container margins separately. | High repository observation; low mapping | Yes | F1, R1, R2 |
| Border width and radius | No Figma width or radius variable retrieved | Unverified | `--ds-radius-control`: G `4px`, M `16px`; component input border `1px` | Unverified. Compare by component and state; local values do not establish an M3 scale. | High repository observation; low mapping | Yes | F1, R1, R5 |
| Elevation and shadows | No Figma shadow definition retrieved | Unverified | M `--ds-card-shadow` is a multi-layer CSS shadow; Group has `--ds-group-shadow` | Unverified. Inspect elevation roles and light/dark contexts before considering mappings. | High repository observation; low mapping | Yes | F1, R1 |
| Icon sizing | No Figma icon-size variable retrieved | Unverified | `--ds-foundation-icon-canvas: 24px`; icon stroke and corner-radius candidates `2px` | Unverified. Confirm icon asset geometry and purpose; do not reuse icon corner radius as a general radius. | High repository observation; low mapping | Yes | F1, R1, R2 |
| Z-index | No Figma z-index convention retrieved | Unverified | No shared z-index token found in canonical `tokens.css` | Missing canonical token; whether M3 specifies such a contract is unverified. Do not invent a scale. | High repository observation; low mapping | Yes | F1, R1 |
| Responsive breakpoints | `screens: Auto (xs)` displayed | Unverified | `--ds-status-foundation-responsive: "breakpoints-pending"`; no canonical numeric breakpoint scale | Unverified. Retrieve each screen-mode definition and its actual ranges; `xs` alone is not a breakpoint value. | High label; low mapping | Yes | F1, R1, R2 |
| Modes and fallback | `themes: carlsberg`; `global`, `ZZZ-global`, `font-set`, `screens` and `Size` labels | Values and fallback behavior unverified | Group has light mapping; Modern has base and dark selectors | Partial structural comparison only: both expose theme/mode concepts, but names, relationships and support are not proven equivalent. | High labels; low mapping | Yes | F1, R1, R2 |

## 6. Carlsberg Group theme assessment

**Confirmed:** Group's current mapping uses green for its primary action and
defines distinct named roles for navigation, field, popup, text and feedback.
Its CSS preserves the legacy `carlsberg-global` and `carlsberg` selectors.
The Figma node is associated with the `carlsberg` theme mode, but no exact
Figma colour values or role assignments were obtained. [F1, R1, R8]

**Proposed / requires approval:** Compare each Group role and state against
resolved Figma variables in the Carlsberg mode. Verify the Group proposal's
non-colour guide candidates against M3 before adopting them; do not replace
current compatibility values solely on the basis of names or appearance.

## 7. Carlsberg AiD Modern theme assessment

**Confirmed:** Modern currently uses a neutral/ink primary action in its base
theme and includes dark-mode overrides. The Modern proposal treats Portfolio
Hub as a directional reference, not authority over M3. [R1, R9]

**Unverified / requires approval:** The selected Carlsberg node does not
establish which Figma theme or modes should govern Modern. A previously
documented separate Malty layer is not an extracted Modern mapping. Confirm
the appropriate source and light/dark policy with design owners; preserve
Modern as a distinct theme rather than adopting Group values by default.

## 8. Confirmed alignments

- **Confirmed, structural only:** Both the selected Figma section and the
  repository expose theme or mode concepts. Their semantics and values have
  not been shown to match. [F1, R1]
- **Confirmed, conceptual only:** Figma exposes a named primary foreground
  variable, and the repository has a named primary text role. Their names
  invite investigation; neither scope nor value equivalence is established.
  [F1, R1]
- **Confirmed, repository behavior:** Both local themes define common semantic
  role names, allowing component styling to consume one vocabulary. This is
  internal structural consistency, not evidence of M3 conformance. [R1, R5]
- **No exact cross-source value alignment is confirmed.**

## 9. Gaps and mismatches

- **Confirmed evidence gap:** Figma MCP data and exact values were unavailable;
  no cross-source numerical mismatch can be established.
- **Confirmed repository gap:** There is no canonical shared numeric
  breakpoint, typography size/weight/line-height, or z-index scale in [R1].
  Whether M3 provides the corresponding scales is **unverified**.
- **Confirmed implementation difference:** Local Group and Modern role values
  differ in some contexts, and Modern alone has a dark selector. This is not
  an M3 mismatch or a reason to merge themes. [R1]
- **Confirmed governance gap:** Exact M3 extraction, theme role pairs, modes,
  accessibility target, and named approvers remain pending in the existing
  decision registers. [R2, R10]
- **Confirmed maintenance risk:** The generator relies on exact flat selector
  structure and rejects unsupported CSS. Any future source-structure change
  needs an explicit compatibility review. [R3]

## 10. Unverified values and limitations

No values were retrieved through MCP; browser-exposed labels are not exact
variable values. No screenshot-derived values were used. The Figma panel is
not a full export, and the timed-out details attempt means aliases, values,
collection IDs, supported modes, and effective fallback rules remain unknown.
This audit cannot verify the selected node's complete contents or the separate
Modern source. Repository declarations and historical design-guide
observations must not be relabelled as verified M3 values.

No visual regression, contrast measurement, screen-reader test, keyboard
audit, or accessibility certification was performed. No source, token,
theme, catalogue, or build file was changed by this audit.

## 11. Proposed mappings

These are **investigation candidates only**, not instructions to change CSS:

1. Compare `colors/foreground/default/primary` with
   `--ds-role-text-primary`, only after resolving the variable's value,
   collection, mode, alias chain, and intended usage. [F1, R1]
2. Compare the section's background and border references with local surface
   and border roles only after verifying context and opacity; a layer's
   aggregate colour list does not identify a general-purpose role. [F1, R1]
3. Keep stable semantic names for text, surface, field, action, focus,
   navigation and feedback across both themes. Determine mode-specific
   assignments independently, including any needed new roles, after M3
   extraction and design review. [R1, R2]
4. Compare shared size, spacing, typography, and grid concepts with authoritative
   source variables once retrieved; retain existing aliases and consumer
   behavior until an approved migration is defined. [R1, R2]

## 12. Decisions requiring design approval

- Who owns M3 extraction, provenance, design/brand sign-off, accessibility
  validation, and engineering release decisions?
- Which M3 collections, modes, source revisions, aliases and context pairs
  apply to Group and to Modern separately?
- Which typography, sizing, grid, radius, elevation, icon, responsive and
  interaction roles are shared, theme-specific, or explicitly unsupported?
- Which light/dark combinations are supported, and what fallback behavior is
  intended for missing modes or variables?
- What accessibility target, browser/input/assistive-technology matrix and
  colour-pair validation gate apply?
- How will legacy token aliases, CSS exports, affected consumers and migration
  timing be governed?

Existing decision registers [R2, R10] remain authoritative; these questions
do not create approved outcomes.

## 13. Recommended implementation sequence

1. **Evidence first:** Expose an authorized Figma MCP connection or obtain an
   owner-provided, versioned variable export. Record node and variable IDs,
   values, units, collections, modes, aliases and source revision; inspect both
   appropriate theme sources. Re-run the comparison rather than filling gaps
   from visual approximations.
2. **Resolve and approve:** Inventory each semantic role and state, compare
   candidates, document conflicts, and obtain named design/brand decisions.
   Define accessibility, contrast, responsiveness, and mode validation.
3. **Plan compatibility:** Propose a versioned migration that preserves
   existing selectors and aliases until consumers can transition. Decide how
   token provenance and approval status will be represented and checked.
4. **Only after authorization:** Update canonical tokens and generator as
   needed; do not hand-edit generated CSS. Extend deterministic tests for
   source coverage, alias resolution, mode isolation, and generated outputs.
5. **Validate and document:** Test actual components and catalogue specimens
   in each approved theme/mode and supported environment, including accessible
   interaction and approved role pairs. Publish evidence and limitations in
   the catalogue; use a real consumer pilot before making release claims.

## 14. Appendix: evidence references

- [F1]: [Malty 3.0, Carlsberg colour section][F1], browser Inspect panel,
  accessed 2026-12-28. Selected node `4343:3042`; names and mode labels only.
- [R1]: [Canonical tokens](../tokens.css), shared and theme-scoped CSS rules.
- [R2]: [Token architecture](./TOKEN-ARCHITECTURE.md), source authority,
  foundation registry, compatibility and decisions T1-T8.
- [R3]: [Theme token generator](../scripts/generate-theme-tokens.cjs), expected
  selectors and flat-rule extraction.
- [R4]: [Token tests](../tests/tokens.test.cjs), generation and selected
  contract checks.
- [R5]: [Component styles](../src/styles/components.css), semantic role and
  size usage.
- [R6]: [Design system architecture](../DESIGN_SYSTEM_ARCHITECTURE.md), source
  authority and governance.
- [R7]: [AI Design System guidelines](./AI-DESIGN-SYSTEM-GUIDELINES.md),
  source hierarchy and unapproved-value handling.
- [R8]: [Carlsberg Group theme proposal](../themes/carlsberg-group/THEME.md).
- [R9]: [AiD Modern theme proposal](../themes/aid-modern/THEME.md).
- [R10]: [Component architecture](./COMPONENT-ARCHITECTURE.md), decision
  register and acceptance criteria.

[F1]: https://www.figma.com/design/364pOAA9SI9kB856FKhdHH/Malty-3.0?node-id=4343-3042&m=dev
[R1]: ../tokens.css
[R2]: ./TOKEN-ARCHITECTURE.md
[R3]: ../scripts/generate-theme-tokens.cjs
[R4]: ../tests/tokens.test.cjs
[R5]: ../src/styles/components.css
[R6]: ../DESIGN_SYSTEM_ARCHITECTURE.md
[R7]: ./AI-DESIGN-SYSTEM-GUIDELINES.md
[R8]: ../themes/carlsberg-group/THEME.md
[R9]: ../themes/aid-modern/THEME.md
[R10]: ./COMPONENT-ARCHITECTURE.md
