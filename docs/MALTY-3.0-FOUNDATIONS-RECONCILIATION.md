# Malty 3.0 foundations reconciliation

Date: 2026-12-28

Status: **partial foundations audit**; local variables extracted, proposed
application mappings not approved. This report does not authorize changes.

## 1. Executive summary

Read-only Figma MCP queries returned **1,068 unique local variables in four
collections**, including all nine modes of `themes`, and **69 local styles**
(50 text, three effect and 16 paint). Their selected properties, raw variable
values, mode IDs and alias relationships are in the structured appendices:

- [Local-variable inventory](./MALTY-3.0-LOCAL-VARIABLES.json)
- [Local-style inventory](./MALTY-3.0-LOCAL-STYLES.json)

The local source contains colour palettes, semantic roles, responsive
typography and grid variables, font sets, size, radius, border, duration and
z-index variables. The repository has an existing semantic token structure,
but several **candidate comparisons differ**, including primary foreground
colours, grid columns and gutters. Equal values are not proof of equal
meaning. The Figma `malty` mode is not automatically equivalent to the
application's AiD Modern theme.

**Boundary:** Local variable coverage is complete against the returned local
collection membership and modes, not against all linked libraries, node-level
overrides, styles, or every foundation in the document. No pinned Figma file
revision was provided by the queries. Neither the extracted source nor this
report approves a theme mapping, establishes accessibility or contrast
compliance, or demonstrates production readiness.

## 2. Figma source information

- [Malty 3.0 file, Carlsberg colour section](https://www.figma.com/design/364pOAA9SI9kB856FKhdHH/Malty-3.0?node-id=4343-3042),
  file key `364pOAA9SI9kB856FKhdHH`, section `4343:3042`.
- MCP metadata identified this node as `Brand Theme / Colours / Carlsberg`;
  its explicit `themes` mode is `carlsberg` and its resolved `screens` mode
  is `xs`. Node-level resolved modes also reference collections outside the
  four local collections.
- The Foundations page is `2015:11314`; the Themes page is `2273:82889`.
  Local variables are file-level definitions, not an assertion that every
  variable is bound to the selected node.
- Source revision/version: **unavailable from these queries**. Values are an
  observation at extraction time, not a pinned historical release.

## 3. MCP extraction method

`get_variable_defs` retrieved node-scoped values for `4343:3042`;
`get_metadata` identified the selected section and page inventory. A
read-only `use_figma` query used the Figma Plugin API
`getLocalVariableCollectionsAsync` and `getLocalVariablesAsync`. Eleven
bounded responses captured IDs, names, collection IDs, types and **all
`valuesByMode` entries**; a separate response supplied collection membership
and mode metadata. Further read-only queries obtained local text, effect and
paint style properties and the node's explicit/resolved modes.

The variable appendix retains the source `valuesByMode` unchanged, including
literal values and alias IDs. It adds target names and an alias-resolution
chain for each mode. **Resolution assumes the variable's stated mode and the
default modes of other collections.** It is a reproducible context, not a
claim about all possible screen, language, theme or node combinations.
Original Figma RGB(A) values remain normalized floating-point numbers; hex
values in this report are rounded to the nearest 8-bit channel for readability.

The appendix includes per-batch SHA-256 checksums. The 1,068 unique IDs
exactly match the union of collection membership lists, and all 3,892
reported local variable/mode entries have a value and resolve under the stated
default context. All 2,737 alias references point to a variable in the local
export. This validates this extraction's internal coverage, not the contents
of remote collections or Figma's future state.

## 4. Repository baseline

At inspection, branch `feature/component-library-architecture` was at
`06d1ad0`, with the earlier [partial audit](./MALTY-3-FOUNDATIONS-AUDIT.md)
already untracked. That earlier audit records a historical failed MCP attempt;
this extraction adds new evidence without overwriting it.

- [`tokens.css`](../tokens.css) is the canonical editable source. It uses
  `--ds-foundation-*` candidates, `--ds-palette-*` theme primitives,
  `--ds-role-*` semantics, compatibility aliases and `--ds-status-*` metadata.
- [Token architecture](./TOKEN-ARCHITECTURE.md) records current values as
  legacy, proposed or pending; metadata is descriptive, not an approval gate.
  The [generator](../scripts/generate-theme-tokens.cjs) emits standalone
  exports from the canonical CSS. [Component recipes](../src/styles/components.css)
  consume semantic roles and existing sizing aliases.
- [Group](../themes/carlsberg-group/THEME.md) and
  [AiD Modern](../themes/aid-modern/THEME.md) are separate, unapproved theme
  proposals. The [system architecture](../DESIGN_SYSTEM_ARCHITECTURE.md)
  records property-scoped source authority. The [component decision
  register](./COMPONENT-ARCHITECTURE.md#10-decision-and-approval-register)
  retains accessibility, mode, owner and release decisions.

## 5. Collection and mode inventory

Counts are local variables, not the number of variable/mode values.

| Collection | ID | Variables | Modes in source order; default in bold |
| --- | --- | ---: | --- |
| `screens` | `VariableCollectionId:2119:47931` | 674 | **xs**, sm, md, lg |
| `themes` | `VariableCollectionId:2119:48509` | 100 | **malty**, carlsberg, feldschloesschen, beerlao, saku, svyturys, aldaris, sinebrychoff, calrsbergbritvic |
| `global` | `VariableCollectionId:2183:431` | 292 | **Mode 1** |
| `font-set` | `VariableCollectionId:20665:56836` | 2 | **latin-languages**, non-latin-languages |

`calrsbergbritvic` is the mode name returned by Figma; the spelling is
preserved. The export contains 495 FLOAT, 277 COLOR and 296 STRING variables.
Names and IDs for every variable, mode and alias are in the inventory.

## 6. Global foundations inventory

The `global` collection includes 121 `colors/*`, 56 `brand-colors/*`,
39 `sizes/*`, nine `font-weight/*`, seven `border-radius/*`, four
`border-width/*`, nine `z-index/*`, seven `duration/*` and additional
opacity, typography and other variables. These are counts by name prefix,
not proof that all palette roles are covered.

Examples, source `Mode 1`:

- `font-weight/regular` = 400, `semibold` = 600 and `black` = 900.
- `border-radius/sm` = 4, `md` = 8, `lg` = 16, `xl` = 32;
  `border-width/sm`, `md`, `lg` = 1, 2, 4.
- `z-index/back` = -100, `z-index/front` = 999999, and `z-index/auto`
  is the string `auto`; these are source observations, not a recommended CSS
  stacking policy.
- `duration/*` includes string values from `50ms` through `3000ms`, with
  individual values listed in the inventory.
- `sizes/full` = 10000001; `border-radius/round` aliases it. Do not silently
  replace it with a different conventional CSS sentinel.

FLOAT values above are raw Figma numbers; units and use in CSS require
context. Local effect styles include `shadow/dark` and `shadow/light`;
their actual offsets, radius, colour and variable bindings are preserved in
the [style appendix](./MALTY-3.0-LOCAL-STYLES.json), not inferred from names.

## 7. Typography and font configuration

`font-set/fonts/primary` is the literal `Montserrat` for
`latin-languages` and `Noto Sans Lao Looped` for `non-latin-languages`.
`fonts/secondary` is the string `Verdana, Arial, sans-serif` in both modes.
This does not establish that the non-Latin choice covers every script, nor
does it settle font licensing, file delivery or application fallback policy.

The `screens` collection includes 572 `typography/*` variables plus
12 `font-size/*`, 12 `line-height/*` and 12 `paragraph-spacing/*` variables.
For example, `typography/text/semibold/md/font-size` is 14 in xs/sm and
16 in md/lg; the matching line-height is 20 and 22 respectively. Its weight
aliases `global/font-weight/semibold` = 600. Its font-face aliases the global
`latin-languages/primary` variable; do not assume switching `font-set` alone
changes every typography alias.

The 50 local text styles and selected properties are separately exported.
One example, `text/regular/md`, reports Montserrat Medium, variation weight
500, size 14 and line height 20 pixels. Its name must not be interpreted as
proof that its weight is 400; intended usage requires design review.

## 8. Grid and responsive foundations

`screens` provides explicit numeric values by mode:

| Source variable | xs | sm | md | lg |
| --- | ---: | ---: | ---: | ---: |
| `grid/min-width` | 320 | 768 | 1024 | 1440 |
| `grid/max-width` | 767 | 1023 | 1439 | 5000 |
| `grid/columns` | 6 | 6 | 12 | 12 |
| `grid/margin` | 20 | 20 | 24 | 32 |
| `grid/gutter` | 20 | 20 | 20 | 24 |

These are source variable numbers. Confirm intended units, interval
boundaries, viewport behavior and whether `5000` is a sentinel before
translating them to a CSS breakpoint contract. The local candidate grid uses
mobile/tablet/desktop labels rather than these four modes; their mapping is
not established.

## 9. Theme and alias analysis

All 100 local `themes` variables have nine mode entries. Comparing raw alias
assignments for `malty` and `carlsberg`, **86 are identical and 14 differ**;
identical alias assignments do not guarantee that the two application themes
should adopt the same values.

Examples from the export:

| Source semantic variable | `malty` alias and resolved value | `carlsberg` alias and resolved value |
| --- | --- | --- |
| `colors/foreground/default/primary` | `colors/black/800` → `#132321` | same |
| `colors/background/default/primary` | `colors/white/900` → `#ffffff` | same |
| `colors/background/inverse/secondary` | `brand-colors/malty/ma-darkgray` → `#3f5552` | `brand-colors/carlsberg/cb-green` → `#006939` |
| `colors/system/error` | `colors/red/600` → `#dc2626` | same |

Other mode differences include inverse tertiary/quaternary backgrounds,
gradients, focus/active references and voucher colours. The structured
inventory preserves **every** mode and source alias, including the other
brand modes. Direct alias equality is not a semantic or accessibility review.
Selected-node `get_variable_defs` provides values in node context but is not
a complete mode/alias export; effective overrides for descendants are not
reconstructed here.

## 10. Comparison with existing canonical tokens

The tables below are **candidate comparisons**, not approved one-to-one
mappings. For all rows, source evidence is the linked variable inventory,
repository evidence is [`tokens.css`](../tokens.css) unless otherwise
specified, and owner approval is required before adoption. Figma FLOAT
values are shown as source numbers; CSS values include units.

| Category | Source variable / value | Current repository | Finding and possible impact |
| --- | --- | --- | --- |
| Font family | `font-set/fonts/primary`: Latin `Montserrat`, non-Latin `Noto Sans Lao Looped` | `--ds-foundation-font-family: "Montserrat", system-ui, sans-serif` | Latin family name matches; script-aware behavior and fallback stack differ or are unspecified. Equal family names do not prove equal font files. |
| Grid columns | `screens/grid/columns`: 6/6/12/12 | `--ds-foundation-grid-columns-mobile/tablet/desktop`: 4/8/12 | Candidate numerical mismatch for likely smaller-layout comparisons; exact mode-to-device equivalence is unconfirmed. |
| Grid gutter | `screens/grid/gutter`: 20/20/20/24 | `--ds-foundation-grid-gutter-mobile/tablet/desktop`: 16/24/32px | Candidate values differ; verify contexts and units before changing layout. |
| Spacing/sizing | `global/sizes/*` includes 4, 8, 12, 16, 24, 32, 48, 64 | `--ds-space-1..8` uses those same numbers in px | Numeric overlap only, not a confirmed spacing-scale mapping or proof of intended use. |
| Control size | `global/sizes/40`: 40 | `--ds-foundation-control-height-m: 40px` | Numeric overlap only; source size primitive does not establish control semantics. |
| Icon size | `screens/icons/md` aliases `global/sizes/24`: 24 in every screen mode | `--ds-foundation-icon-canvas: 24px` | Candidate numerical match; verify icon canvas versus rendered icon size. |
| Radius | `global/border-radius/sm` = 4; `lg` = 16 | `--ds-radius-control`: Group 4px; Modern 16px | Values occur in the source, but control role assignments remain unverified. |
| Motion | `global/duration/*` includes `100ms` and `200ms` | `--ds-duration: 180ms` | Existing duration is not one of the returned named global duration values; usage and reduced-motion behavior need review. |
| Breakpoints and stacking | `screens/grid/min-width` and `max-width`; `global/z-index/*` exist | No shared numeric breakpoint or z-index scale in canonical tokens | Source coverage exceeds current canonical vocabulary; do not introduce a scale without an approved consumer need and contract. |

Existing tokens such as table densities, topbar height, chart-line width,
card shadows and application-specific chart/tag extensions have **no
identified source equivalent in this audit**. This does not prove no
equivalent exists. Conversely, many M3 variables have no identified
repository counterpart; consult the complete export rather than assuming
every primitive belongs in the shared public API.

## 11. Comparison with existing theme mappings

| Candidate role | Figma source and mode | Existing Group / Modern base | Assessment |
| --- | --- | --- | --- |
| Primary text | `colors/foreground/default/primary` → `#132321` in `carlsberg` and `malty` | `--ds-role-text-primary`: `#0c1a14` / `#212833` | Values differ. Name similarity is a hypothesis, not proof of identical application context. |
| Primary background | `colors/background/default/primary` → `#ffffff` in both modes | `--ds-role-surface-raised`: `#ffffff` / `#ffffff` | Exact candidate colour match; page-versus-surface semantics remain unverified. |
| Secondary background | `colors/background/default/secondary` → `#f7f8f8` in both modes | `--ds-role-surface-subtle`: `#eaece8` / `#f0f2f3` | Values differ for this possible pairing; scope and context need review. |
| Secondary border | `colors/border/default/secondary` → `#bbc3c2` in both modes | `--ds-role-border-default`: `#b7c5bc` / `#d7e0e2` | Values differ; no equivalence between default and secondary border roles has been approved. |
| Carlsberg brand | `brand-colors/carlsberg/cb-green` → `#006939`; used by `colors/background/inverse/secondary` in Carlsberg mode | `--ds-role-action-primary-background`: `#00321e` / `#212833` | Different values and different role names. An inverse background must not be silently mapped to a primary action. |
| Feedback | `colors/system/error` → `#dc2626` | `--ds-role-error`: `#932a35` / `#9c2525` | Candidate foreground/status meaning and contextual pairs need confirmation before comparing or changing usage. |

The base values above do not establish dark-mode behavior. The repository's
Modern dark mapping and the correct Figma mode(s) for Modern require explicit
owner selection. `malty` is a source mode, not a grant of approval to replace
Modern's current design.

## 12. Discrepancy register

Every proposed resolution below requires the relevant design owner's approval;
component or accessibility impacts also require engineering or accessibility
review. Source/current values are detailed in sections 10–11.

| ID | Difference / impact | Recommended resolution |
| --- | --- | --- |
| D1 | Primary text candidates differ; contrast and visual hierarchy could change. | Verify intended text role and pair in each approved mode; measure actual component contexts before any change. |
| D2 | Candidate secondary surfaces and borders differ; visual separation could change. | Compare role anatomy and context, not colour alone; approve each role pair. |
| D3 | Carlsberg inverse background and local primary action are different values and potentially different meanings. | Obtain a source-backed action-role mapping; do not substitute the brand colour by name. |
| D4 | Grid columns/gutters differ across non-equivalent mode labels; reflow and spacing could change. | Agree mode-to-viewport semantics, source units and migration tests. |
| D5 | Modern non-Latin font policy is absent from the local shared stack; text rendering may differ. | Confirm language coverage, assets, fallbacks and licensing before proposing tokens. |
| D6 | Local motion duration is not in the extracted named duration list. | Confirm interaction role and reduced-motion requirements; preserve existing behavior until approved. |
| D7 | Figma defines z-index, screen ranges and responsive typography without corresponding complete canonical scales. | Decide which scales consumers need and define versioned semantic contracts. |
| D8 | Figma system error differs from local error tokens; application meaning and paired backgrounds are unresolved. | Verify intended semantic role, all contexts and accessible foreground/background pairs. |
| D9 | Existing theme and application-specific values lack demonstrated source equivalence. | Classify each retained value as a documented exception, approved mapping, or pending; do not delete aliases automatically. |
| D10 | Figma node depends on non-local collections and the source revision is not pinned. | Obtain access/versioned exports and evaluate node-level effective modes and overrides before claiming complete coverage. |

## 13. Proposed alignment recommendations

1. Retain the semantic/foundation/palette layering and compatibility aliases;
   add source identifiers and explicit approval records to future proposals.
2. Compare per-context source aliases to component roles, including field,
   popup, focus, selected, disabled, feedback and inverse contexts. Add roles
   only when a reviewed use requires them.
3. Keep Group and Modern separate. Select each theme's source mode and
   language/screen behavior independently; do not merge themes by matching
   variable names or colours.
4. If future approved changes exceed the generator's flat CSS selector
   assumptions, revise its contract and tests deliberately. Preserve existing
   export IDs and verify all modes, alias resolution and consumers.
5. In a later authorized change, make catalogue foundation entries link to
   source IDs, mode, provenance and approval state, distinguishing specimens
   from approved component recipes.
6. Validate component focus, responsiveness, contrast and theme isolation in
   actual supported environments before making conformance claims.

## 14. Design owner approval requirements

Name design/brand, accessibility and engineering owners; confirm the source
revision, appropriate source modes for each application theme, semantic role
pairs, font and language policy, responsive range semantics, motion and
stacking rules. Decide compatibility, alias deprecation and release policy
before modifying canonical CSS. Existing decisions T1–T8 and C1–C7 in the
[token](./TOKEN-ARCHITECTURE.md#conflict-and-approval-register) and
[component](./COMPONENT-ARCHITECTURE.md#10-decision-and-approval-register)
registers remain pending until owners record outcomes.

## 15. Unresolved questions

- Which Figma source mode and node contexts govern AiD Modern, including dark
  appearance, and are any exceptions explicitly authorized?
- Are source grid widths CSS pixels and are the named ranges inclusive?
- Which non-local collections and component-level modes/overrides affect the
  actual application recipes?
- Which colour pairs and role meanings apply to each component state?
- How should language/script selection propagate through global typography
  aliases and actual font assets?
- Which source values, if any, should be exposed as stable consumer-facing
  design tokens, and how will existing aliases be migrated?

## 16. Extraction limitations

- The export covers local variables and selected local style properties, not
  all remote libraries, node descendants, effective context combinations,
  component recipes or design annotations. The selected node references
  non-local collections, so four local collections are not the whole context.
- No version ID was obtained and the source may change after extraction.
- No exhaustive comparison of every repository value against every variable
  is claimed. Candidate discrepancies do not establish semantic equivalence.
- The node-scoped `get_variable_defs` response reports `font-size/md` as 16
  and `line-height/md` as 18, while the local `screens` variables in xs are
  14 and 20. The cause was not established; potential node descendants,
  overrides, scopes or tool behavior need investigation rather than assuming
  a single effective value.
- No contrast, accessibility, browser or production-readiness validation was
  performed.

## 17. Evidence and source references

- [Figma Carlsberg node](https://www.figma.com/design/364pOAA9SI9kB856FKhdHH/Malty-3.0?node-id=4343-3042);
  MCP `get_variable_defs`, `get_metadata`, and read-only `use_figma`.
- [All retrieved local variable definitions](./MALTY-3.0-LOCAL-VARIABLES.json),
  including original values, modes, membership and resolution assumptions.
- [Selected properties of all retrieved local styles](./MALTY-3.0-LOCAL-STYLES.json).
- [Canonical CSS](../tokens.css), [token architecture](./TOKEN-ARCHITECTURE.md),
  [component recipes](../src/styles/components.css), [AI guidelines](./AI-DESIGN-SYSTEM-GUIDELINES.md),
  [Group proposal](../themes/carlsberg-group/THEME.md) and
  [Modern proposal](../themes/aid-modern/THEME.md).
- [Earlier partial audit](./MALTY-3-FOUNDATIONS-AUDIT.md), preserved as
  historical evidence of the prior access limitation.

## 18. Recommended next milestone

Conduct an owner-led review of a **pinned** source export and relevant linked
collections. Resolve theme-mode selection, semantic role pairs and
accessibility targets, then approve a small, versioned consumer pilot and
migration plan before implementation.

## 19. Approval statement

**Confirmed:** The exported definitions and local repository declarations
were retrieved and compared within the stated scope. **Proposed:** Candidate
mappings and recommendations in this report are for investigation.
**Unverified:** Full source coverage, semantic equivalence and accessibility.
**Requires approval:** Any canonical value, component recipe or theme change.
No existing mapping becomes approved merely because a value or name matches.
