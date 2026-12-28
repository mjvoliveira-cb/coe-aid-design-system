# Foundations approval package

Date: 2026-12-28

**Status: decision preparation only.** No mapping, theme, implementation
change or exception is approved by this document. The package can be ready
for review while individual decisions remain pending.

## 1. Executive summary

The [Malty reconciliation](./MALTY-3.0-FOUNDATIONS-RECONCILIATION.md)
records 1,068 local variables in four collections and 69 local styles. It is
partial: linked collections, effective node overrides and a pinned Figma
revision are not established. The [earlier audit](./MALTY-3-FOUNDATIONS-AUDIT.md)
is historical evidence of a prior access limitation, not the current
extraction result.

The most useful near-term decision is whether to validate a small set of
primary text and raised-surface roles in each proposed theme. The source
values differ for primary text and match numerically for the candidate
surface; neither result establishes semantic equivalence or approval.
Group and AiD Modern remain separate proposals. All current theme colour
mappings remain legacy/unapproved pending the existing governance process.

## 2. Source-of-truth proposal

This proposal applies the existing
[property-scoped authority policy](../DESIGN_SYSTEM_ARCHITECTURE.md#formal-source-authority);
it does not replace it.

| Layer | Proposed relationship and approval boundary |
| --- | --- |
| Malty 3.0 | Authoritative source for shared foundations and current colour values under the existing policy. A retrieved variable, alias or style is source evidence, not an approved application mapping. Verify revision, mode and context. |
| Canonical Design System tokens | [`tokens.css`](../tokens.css) is the current editable implementation and compatibility contract, not independent proof of Malty equivalence. Generated theme files are derived outputs. |
| Carlsberg Group | [Group proposal](../themes/carlsberg-group/THEME.md) uses CarlShare as application direction within Malty; the selected Figma section uses `carlsberg` mode, but each role still requires confirmation. |
| Carlsberg AiD Modern | [Modern proposal](../themes/aid-modern/THEME.md) uses Portfolio Hub as application direction within Malty. Figma `malty` is a source mode, not a confirmed Modern theme mapping. |
| Component styling | [Recipes](../src/styles/components.css) consume local semantic roles and sizing aliases. Their use does not approve their visual mappings, accessibility or behavior. |
| Decisions | A named authority must approve each in-scope mapping or exception with its scope, source, rationale and decision reference. Existing unapproved values retain their status until that happens. |

## 3. Foundations alignment principles

1. Trace each candidate to its Figma variable or style ID, collection, mode,
   revision, alias chain and effective context; retain the raw source evidence.
2. Compare semantics and state pairs before values. Equal numbers or names
   alone establish neither a mapping nor accessibility.
3. Keep semantic roles stable across themes where their meanings are shared;
   allow separately approved theme values and preserve component behavior.
4. Preserve current theme IDs, legacy aliases and generated exports until a
   separately approved compatibility and migration plan exists. Do not edit
   generated files as a substitute for their canonical source.
5. Escalate source conflicts; do not average values or silently borrow from
   applications, screenshots or another theme. Mark unverified items pending.
6. Treat font licensing, mode support, accessibility and consumer validation
   as independent decisions, not consequences of extraction.

## 4. Existing theme status

| Theme | Current implementation | Remaining decision |
| --- | --- | --- |
| Carlsberg Group | Legacy Carlsberg Global-derived mappings and aliases; Group base is light. | Confirm source roles and permitted visual expression against Malty and brand authority. |
| Carlsberg AiD Modern | AiD/Portfolio-derived base mappings with retained dark overrides. | Choose and verify its Figma source modes and contexts, including whether dark is supported. |

Both use common local semantic names; neither is an approved Malty theme
mapping. Do not infer Modern's source from the name `malty` or merge the two.
See the [token status and compatibility register](./TOKEN-ARCHITECTURE.md#theme-and-semantic-mapping-registry).

## 5. Key discrepancy summary

Values below are **candidate comparisons**, not prescribed replacements.
`G` and `M` mean the current Group and Modern base mappings. Figma colours
are rounded to 8-bit hex in the [reconciliation](./MALTY-3.0-FOUNDATIONS-RECONCILIATION.md#11-comparison-with-existing-theme-mappings);
FLOAT values are raw source numbers, not verified CSS units. Source evidence
is the [variable inventory](./MALTY-3.0-LOCAL-VARIABLES.json) and current
values are in [`tokens.css`](../tokens.css). **All proposed adoptions require
design approval**, with accessibility or engineering review as applicable.
Confidence is high for the recorded source/current values and low for
unverified role equivalence.

| ID / scope | Malty source, mode and value | Current token / value; difference and impact | Proposed resolution; dependency |
| --- | --- | --- | --- |
| A1 primary text | `themes/colors/foreground/default/primary`, `malty` and `carlsberg`: alias `colors/black/800` → `#132321` | `--ds-role-text-primary`: G `#0c1a14`, M `#212833`. Different candidate values could change hierarchy and contrast. | Confirm each theme's text context and paired surface before choosing; depends on O1, O2 and V1–V3. |
| A2 raised surface | `themes/colors/background/default/primary`, both modes: alias `colors/white/900` → `#ffffff` | `--ds-role-surface-raised`: G/M `#ffffff`. Exact colour match, but page/surface meaning is unverified. | Verify intended surface role and text pair; depends on O1, O2 and V1–V3. |
| A3 secondary surface and border | `themes/colors/background/default/secondary` → `#f7f8f8`; `colors/border/default/secondary` → `#bbc3c2`, both modes | `--ds-role-surface-subtle`: G `#eaece8`, M `#f0f2f3`; `--ds-role-border-default`: G `#b7c5bc`, M `#d7e0e2`. Candidate pairs differ and may affect separation. | Verify role/context rather than equating “secondary” and “default”; defer unless selected; O2, V2–V3. |
| A4 action and feedback | Carlsberg `colors/background/inverse/secondary` → `brand-colors/carlsberg/cb-green` → `#006939`; both modes `colors/system/error` → `#dc2626` | `--ds-role-action-primary-background`: G `#00321e`, M `#212833`; `--ds-role-error`: G `#932a35`, M `#9c2525`. Meanings and paired states may differ. | Find the actual action and feedback role pairs; never substitute inverse background by colour alone. O1, O2, V2–V3. |
| A5 fonts | `font-set/fonts/primary`: Latin `Montserrat`, non-Latin `Noto Sans Lao Looped`; `fonts/secondary`: `Verdana, Arial, sans-serif` in both modes | `--ds-foundation-font-family`: Montserrat, system-ui, sans-serif. Latin name matches; script coverage and fallback behavior are not established. | Decide language coverage, actual assets, license and fallback; O3, V4. |
| A6 spacing and sizing | `global/sizes/*` contains 4, 8, 12, 16, 24, 32, 48, 64; `sizes/40` = 40, `Mode 1` | `--ds-space-1..8` uses those numbers in px; `--ds-foundation-control-height-m` is 40px. Numerical overlap does not establish spacing or control semantics. | Compare intended usage and units before mapping; O4, V2. |
| A7 grid and responsiveness | `screens/grid/columns`: 6/6/12/12; `grid/gutter`: 20/20/20/24 for xs/sm/md/lg | Local column candidates are 4/8/12 and gutters 16/24/32px for mobile/tablet/desktop. Candidate mismatch could affect reflow; mode correspondence is unknown. | Verify viewport ranges, inclusivity, units and role mapping before choosing; O4, V2. |
| A8 radius and icon | `global/border-radius/sm` = 4, `lg` = 16, `Mode 1`; `screens/icons/md` aliases `global/sizes/24` = 24 in every screen mode | `--ds-radius-control`: G 4px/M 16px; `--ds-foundation-icon-canvas`: 24px. Numbers overlap, but role and geometry are unverified. | Review control context and icon canvas versus rendered geometry; O4, V2. |
| A9 aliases and theme modes | `themes/colors/background/inverse/secondary`: `malty` aliases `ma-darkgray` → `#3f5552`; `carlsberg` aliases `cb-green` → `#006939` | Local `--ds-role-navigation-background` resolves to G `#00321e`, M `#212833`; candidate contexts may differ. | Preserve source alias chain; select modes and verify navigation/inverse semantics independently. O1, O2, V1–V2. |
| A10 uncovered foundations | `screens/grid/min-width` = 320/768/1024/1440 by xs/sm/md/lg; `global/z-index/front` = 999999, `Mode 1`; responsive type variables exist. | No shared numeric breakpoint or z-index scale in canonical tokens. Conversely, local table density, topbar, chart and tag tokens have no identified Malty equivalent in this audit. | Inventory only what an authorized consumer needs; classify local values as pending or documented exceptions, not absent from Figma. O4, O5, V1–V2. |
| A11 motion and style | `global/duration/100` = `100ms`, `duration/200` = `200ms`, `Mode 1`; local Figma `shadow/dark` and `shadow/light` are in the [style inventory](./MALTY-3.0-LOCAL-STYLES.json). | `--ds-duration` = `180ms`; local card shadows exist. Motion is not one of the returned named global duration values; shadow equivalence is unverified. | Review interaction, reduced-motion and elevation roles; preserve current behavior until decided. O4, V2–V3. |

The detailed [discrepancy register D1–D10](./MALTY-3.0-FOUNDATIONS-RECONCILIATION.md#12-discrepancy-register)
retains additional context. The source export includes other brand modes and
values; inclusion is not a request to adopt all of them.

## 6. Decision register

All rows are **pending**. No individual owner names are established in the
repository; roles below identify the required authority to assign, not an
appointment. Choices are review options, not approved outcomes.

| ID | Question and evidence | Choices / recommended proposal | Authority to assign | Implementation dependency |
| --- | --- | --- | --- | --- |
| O1 | Which source modes and contexts apply to each theme, including Modern dark? A1, A9; [theme analysis](./MALTY-3.0-FOUNDATIONS-RECONCILIATION.md#9-theme-and-alias-analysis). | Select independently per theme; alternatively retain as pending and exclude that theme/mode from the pilot. Do not assume `malty` = Modern. | Design/brand owner | Required for any changed theme mapping. |
| O2 | Which text, surface, action, border and feedback pairs have equivalent meanings? A1–A4, A9; T2, T4–T5, C2. | Approve a bounded role-by-role mapping, approve a documented exception, or defer. Start with A1–A2 only. | Design/brand and accessibility owners | Required per changed pair, following V1–V3. |
| O3 | Which fonts, scripts, assets and fallback rules are supported? A5; [typography evidence](./MALTY-3.0-FOUNDATIONS-RECONCILIATION.md#7-typography-and-font-configuration). | Confirm scope and licensing or defer typography changes. | Design/brand and font-asset authority | Required before font or script changes; V4. |
| O4 | Which spacing, grid, radius, icon, motion, breakpoint and stacking contracts are in scope? A6–A8, A10–A11; T3, T6, C3. | Review by role and consumer need; defer scales outside the pilot. | Design and engineering owners | Required before changing corresponding foundations; V2. |
| O5 | How are existing IDs, aliases, exceptions, releases and consumers governed? A10; T7–T8, C6. | Preserve existing compatibility surfaces pending a versioned migration; record affected consumers and rollback. | Engineering/package owner and product authority | Required before any incompatible change or external release. |
| O6 | What accessibility target, supported environments and release evidence are required? C4. | Define target and test matrix before evaluating selected pairs and components. | Accessibility and product authorities | Required for claims and release; V3. |
| O7 | Who can approve the source revision, roles, exceptions and authorized consumer pilot? C7; T1. | Assign named design, brand, accessibility, engineering and consumer authorities; retain pending status until recorded. | Product/design governance | Required before relevant approvals or external pilot; V1, V5. |

T1–T8 refer to the [token register](./TOKEN-ARCHITECTURE.md#conflict-and-approval-register);
C2–C7 refer to the [component register](./COMPONENT-ARCHITECTURE.md#10-decision-and-approval-register).
The correct Modern source, exact role equivalence, named owners and supported
accessibility target **cannot be determined from current evidence**.

## 7. Technical validation gaps

These are verification activities, not design approvals. Limit them to the
roles, themes and consumer selected for the next milestone.

| ID | Minimum evidence needed | Blocking scope |
| --- | --- | --- |
| V1 source and linked collections | Pin a Figma revision or owner-provided immutable export; verify any linked collection and alias needed by selected roles. The current extract has no revision ID and the selected node references non-local collections. | Before treating selected mappings as verified source evidence. |
| V2 effective context | Inspect selected component/node bindings, theme and screen modes, inherited overrides and alias chains. Resolve the documented node-scoped `font-size/md` 16 and `line-height/md` 18 versus local xs 14 and 20 before using those typography values. Confirm grid units/range semantics if grid is selected. | Before deciding an affected role or foundation. |
| V3 accessibility and theme behavior | Once O6 defines the target/matrix, test selected foreground/background and interaction pairs, focus, supported modes, zoom/reflow and relevant component behavior. Record results; extraction alone proves none of them. | Before an accessibility claim or release of affected recipes. |
| V4 typography | For any selected font work, verify actual font files, loading, weights, language/script behavior and rights; the local `text/regular/md` style reports Medium weight 500. | Before a font or typography change. |
| V5 consumer and compatibility | With authorization, test the selected theme/roles in a real consumer, including package/CSS integration, existing aliases, visual regressions and rollback. No external consumer or packed-artifact pilot is recorded. | Before external adoption or release; not required to close this preparation package. |

## 8. Owner approval requirements

Record the decision ID, named approver and authority, date, source revision,
variable/style and mode, intended component context, rationale, affected
themes and consumers, validation evidence, and any exception or rollback
boundary. Design/brand approval is distinct from accessibility evidence,
engineering compatibility and consumer authorization. An unresolved item may
remain pending or be deferred; an exception is not approved merely because it
is documented here.

## 9. Proposed implementation boundaries

**Proposal only:** After O1 and O2 are resolved for a selected theme, restrict
a first implementation candidate to A1–A2: primary text and raised-surface
role mappings and the minimal associated theme/export regression tests.
Include a theme only if its source and mapping are approved; otherwise exclude
it without substituting another mode. Preserve public token names, aliases,
theme IDs, and component behavior.

Before that implementation starts, obtain selected-scope source evidence
(V1–V2), named design decisions, and an agreed accessibility validation
plan (O6/V3). Run the applicable accessibility and consumer checks before
external release. Grid, typography, feedback, dark-mode changes, new token
families, catalogue redesign and broad component changes are outside this
candidate unless separately scoped and approved. No implementation is
authorized by this package.

## 10. Finite milestone exit criteria

**Preparation is ready to close for owner review when all are true:**

- [ ] Source authority and mapping boundaries are documented and linked.
- [ ] A1–A11 and the detailed reconciliation register identify relevant
      differences, evidence limits and implementation dependencies.
- [ ] O1–O7 identify the decisions, responsible authority roles and pending
      statuses; names may remain unassigned and no approval is implied.
- [ ] V1–V5 identify material verification gaps and their blocking scope.
- [ ] Approved, proposed, legacy and unverified states remain distinguishable;
      unresolved decisions and exceptions are explicitly pending.
- [ ] The A1–A2 candidate, its prerequisites and excluded work are explicit
      enough for an owner to accept, revise or defer it.

Closing this **preparation** milestone does not close technical validation,
approve values, authorize implementation, or approve production adoption.
The next implementation milestone starts only after its own selected-scope
dependencies and authorizations are met; unrelated pending items need not all
be resolved to continue planning.

## 11. Recommended next milestone

Hold an owner-led review of O1–O7 and select or reject the bounded A1–A2
pilot. Pin its source, verify its effective contexts, record named approvals
and an accessibility plan, then separately authorize implementation and an
appropriate consumer pilot. If owners defer a theme, keep its existing
unapproved mapping unchanged and exclude it from the change.

## 12. Explicit limitations and unresolved issues

The [variable export](./MALTY-3.0-LOCAL-VARIABLES.json) resolves aliases in a
documented default context; it does not cover every node override or linked
collection. The [style export](./MALTY-3.0-LOCAL-STYLES.json) includes
selected local style properties, not all design-system styles. Source
revision, theme/mode correspondence, role equivalence, owner assignments and
accessibility target remain unresolved. No accessibility, contrast,
production-readiness or external-consumer validation is claimed.
