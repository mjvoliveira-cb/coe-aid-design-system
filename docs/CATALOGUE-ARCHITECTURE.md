# Design-system catalogue architecture

Status: proposed catalogue information architecture; stable structure and
token/theme behavior are preserved, with eight bounded entries backed by the
React package
Scope: catalogue navigation, entry metadata, source traceability and AI-agent
consumption only. This document does not approve design values or implement
production components.

The selected-theme colour inventory derives token names from the canonical
stylesheet and displays their current computed colour values, grouped as
semantic roles, palette primitives, and other colours or compatibility aliases.
It refreshes when the theme or appearance changes and omits tokens undefined
for that selection. This is a preview, not source approval.

## Purpose and boundaries

The catalogue is a browsable reference and integrated preview for the two
official theme proposals, shared foundations, component contracts and reusable
application patterns. It is not itself a certification or a replacement for the
[component architecture](./COMPONENT-ARCHITECTURE.md), [token architecture](./TOKEN-ARCHITECTURE.md)
or per-theme source specifications.

`index.html`, `styles.css` and `main.js` retain the existing catalogue structure
and theme controller. Button, Input, Search, Select, Badge, Card, Dialog and
Table mount the package exports from `src/catalogue/main.tsx`; unrelated
specimens retain their prior implementation. Do not introduce a second
catalogue, duplicate the component registry, or move token ownership out of
`tokens.css`. The canonical specifications live under `docs/`.

## Information hierarchy

Keep one catalogue with these top-level areas:

1. **Foundations** — design principles; typography; color and semantic roles;
   spacing and sizing; layout and grids; borders, radii and elevation;
   responsive behavior; accessibility.
2. **Components** — application shell and navigation; page structure; actions
   and buttons; form controls; data display and tables; cards, panels and
   containers; status indicators and badges; feedback and notifications;
   dialogs, menus and overlays; loading, empty and error states.
3. **Patterns** — common interactions; page composition; search and filtering;
   data review and action workflows; responsive application layouts; reusable
   patterns for AI-assisted application development.
4. **Adoption and sources** — theme/token usage, source traceability, validation
   guidance and the architecture/specification links.

The existing left navigation remains the table of contents for the single-page
catalogue. Its anchors are stable entry identifiers. Reclassify existing
sections under the hierarchy above rather than creating duplicate pages:

| Area | Existing catalogue anchors | Canonical source records | Coverage boundary |
| --- | --- | --- | --- |
| Foundations | `colour`, `type`, `shape`, `space`, `motion`, `layout` | [Token architecture](./TOKEN-ARCHITECTURE.md), [Group proposal](../themes/carlsberg-group/THEME.md), [AiD Modern proposal](../themes/aid-modern/THEME.md) | The catalogue now compares proposed semantic colour mappings and shows typography, spacing, grid and narrow-layout specimens. Exact Malty 3.0 values, official breakpoints, accessibility and several foundation decisions remain unverified or pending. |
| Components | `buttons`, `forms`, `panels`, `tags`, `text`, `data`, `dialog-demo` and linked entry IDs | [Component architecture](./COMPONENT-ARCHITECTURE.md), [token architecture](./TOKEN-ARCHITECTURE.md), both theme proposals | Button, Input, Search, Select, Badge, Card, Dialog and Table mount bounded public React implementations. Their component entries are marked `implemented-validated` only for named checks; styling and mappings remain proposals. Other entries remain specimens/guidance. The library does not provide a complete application shell, notification system, menu/overlay suite or full loading/error framework. |
| Patterns | `application-patterns`, `aid-patterns`, `carlsberg-patterns`, and the layout/data specimens | [Component architecture](./COMPONENT-ARCHITECTURE.md) and the relevant Group/AiD Modern proposal | The application-pattern entries mount the public `PageHeader`, `KpiPanel`, `FilterBar`, `FormLayout`, `DataTablePattern`, `ConfirmationDialog` and `EmptyState` compositions. They provide structure only, not end-to-end workflows or business logic. Fixed legacy-theme previews remain static. |
| Adoption and sources | `usage`, `sources` | [Catalogue architecture](./CATALOGUE-ARCHITECTURE.md), [token architecture](./TOKEN-ARCHITECTURE.md), both theme proposals | These sections link to token downloads and source guidance. They do not grant approval to use pending values. |

Items not represented by a catalogue anchor are **Pending**, not silently
implied to exist. Add an entry only when it has a named purpose, a stable ID,
status, evidence boundary and owner for unresolved decisions.

## Catalogue status model

Use exactly one lifecycle status for each catalogue entry:

| Display status | Metadata value | Meaning and exit evidence |
| --- | --- | --- |
| **Implemented & validated** | `implemented-validated` | The described implementation exists and passed the validation checks named on the entry. State the tested scope, environment and date/revision where practical. Validation is limited to those checks. |
| **Proposed** | `proposed` | The entry is documented or demonstrated, but design/source approval or broader validation is still outstanding. |
| **Pending** | `pending` | Required evidence, decisions, implementation or a validation plan is incomplete; do not present a complete recommendation as available. |

Do not infer approval from a stylesheet, token export, screenshot, catalogue
render or test pass. “Implemented & validated” reports implementation evidence,
not design approval, production readiness, accessibility conformance or
contrast compliance. Mark those approvals separately and only with recorded
evidence.

The token architecture has a more granular value-provenance vocabulary. Keep
that vocabulary intact; map a token-backed catalogue entry to this three-state
catalogue lifecycle without changing the token's own status.

## Entry metadata and example types

Use each existing section `id` as its stable, URL-addressable catalogue ID.
Catalogue sections expose the lifecycle using `data-catalogue-status` and
identify what the example actually is using `data-example-type`:

| Example type | Metadata value | What it demonstrates | What it does not establish |
| --- | --- | --- | --- |
| Static visual specimen | `static-specimen` | Appearance, content hierarchy or token application in the rendered example | Functional control behavior, reusable implementation, approval, accessibility or production readiness |
| Interactive demonstration | `interactive-demo` | A bounded interaction, such as changing the catalogue's selected theme | Application workflow behavior, full component correctness or accessibility conformance |
| Reusable component pattern | `component-pattern` | A documented composition/behavior contract with usage and implementation guidance | That a production component library is shipped |
| Implemented component | `implemented-component` | A component implementation and its explicitly named consumer/API | Validation beyond the checks recorded on its entry |
| Documentation entry | `documentation` | Guidance, source registers or adoption instructions | That linked proposals are approved |

Every entry should make these fields discoverable without requiring an agent to
infer them from appearance:

- Stable `id` and human-readable name.
- Catalogue category and one lifecycle `status`.
- Example type and whether the example uses the selected theme or a fixed
  comparison theme.
- Shared token dependencies and theme-specific mappings, linked to the token
  architecture rather than redefined locally.
- Source IDs/locations and evidence classifications.
- Usage guidance, do/don't constraints, accessibility and responsive notes.
- Validation scope, limitations, and unresolved decision/approval references.

Keep the current DOM metadata small and explicit. The stable anchor, lifecycle
status, example type and theme scope are machine-readable on each catalogue
section; detailed evidence and token inventories remain in the linked canonical
specifications. The selectors carry stable IDs and the same status/type metadata;
the root theme selector's validation scope is recorded explicitly. Add a
separate JSON registry only if a consumer needs to query entries independently
of the HTML; do not maintain duplicate metadata pre-emptively.

Button, labelled Input, Search, Select, Badge, Card, Dialog and Table entries
use the React package exports and have bounded implementation metadata. Their
tests do not approve visual mappings or establish accessibility conformance.
Other forms, navigation and fixed-theme previews remain specimens; the global
theme selector remains an interactive demonstration. These examples do not
establish a complete component library, production readiness or theme approval.
The badge's information variant uses neutral tokens because an information
semantic role is not defined; Card elevation remains pending.

## Theme handling and comparison

The catalogue's root theme selector remains the presentation control. It sets
`data-theme` on the document root; the appearance control updates existing
`data-mode` attributes. Theme selection may alter only token-backed
presentation, not specimen actions, semantics or application/business logic.
Keep both official IDs available:

- `carlsberg-group`
- `aid-modern`

Legacy identifiers and Connected Worker/Portfolio Hub previews remain clearly
labelled as legacy or application references, not additional official themes.
Preserve generated CSS exports and selectors.

Use the selected root theme for ordinary examples. A side-by-side comparison
may be used where a component's visual differences need direct comparison:
place each specimen inside its own theme-scoped container, keep identical
content/anatomy/behavior, and label the comparison as proposal evidence.
Do not add duplicate themed markup for every entry. The catalogue's semantic
colour comparison scopes panels to the two official proposals; the separate AiD
and Group examples remain fixed legacy-theme demonstrations, not comparisons of
the official proposals.

Both official theme values remain proposals pending source/design approval.
Only expose modes supported by the existing implementation and state their
limits; the catalogue does not settle the separate light/dark-mode decision.

## Source traceability and evidence

Use the established authority and conflict handling in the
[component architecture](./COMPONENT-ARCHITECTURE.md), [token architecture](./TOKEN-ARCHITECTURE.md)
and the [Group](../themes/carlsberg-group/THEME.md) and
[AiD Modern](../themes/aid-modern/THEME.md) specifications. Catalogue entries
are mapped to those records in the information-hierarchy table and `sources`
section. The canonical specs contain the detailed evidence tables; catalogue
pages should link to them rather than copy their evidence.

Trace evidence to a source ID and locator: Malty 3.0 Figma page/node; Carlsberg
Digital Style Guide PDF page; CarlShare or Portfolio Hub file/selector; existing
AiD token/selector; Connected Worker file/selector; or a canonical design
specification section. Record source version/hash or access date where known.
The Carlsberg Digital Style Guide PDF and sibling application repositories are
local inspection references and are not bundled here; retain their identifying
locators but do not create broken links or imply that the files ship with this
catalogue.

Separate evidence classes:

| Evidence class | Use |
| --- | --- |
| Verified source observation | A value or pattern directly observed at the cited locator; observation does not make it a design-system decision. |
| Proposed adaptation | A recommendation derived from one or more sources; label it Proposed until approved. |
| Approved decision | An explicit owner decision with a decision reference and compatible source evidence. No theme-wide approval is implied by current CSS. |
| Pending decision/evidence | A required value, conflict resolution or approval that is not established; label it Pending and do not fill the gap by inference. |

Malty 3.0 remains authoritative for shared foundations and current colors.
Apply the existing source hierarchy to conflicts; never average competing
values. Ant Design informs interaction coverage only, not Carlsberg visual or
token values. A local implementation observation must not be reported as
independent source verification.

## Guidance for AI coding agents

1. Select one of the two official themes for the target application; do not
   infer one from an example or an existing application's CSS.
2. Open the catalogue entry by stable anchor, read its status and example type,
   then follow its linked component/token/theme specification.
3. Reuse only approved token mappings. If a required value or decision is
   Proposed/Pending, surface the gap instead of inventing a local override.
4. Treat specimens as visual reference only. Implement behavior from the shared
   component contract using the consumer's appropriate accessible primitives.
5. Keep anatomy, semantics, behavior and business logic the same across themes;
   vary presentation only through theme token mappings.
6. Before claiming validation, run and report the checks required by the
   component contract. State environment and limits; do not equate browser
   rendering with accessibility or contrast conformance.
7. Keep source locators and approval references with any changed entry.

## Validation and current limits

Catalogue checks should verify that section IDs are unique, each section has
one recognized lifecycle status and example type, sidebar anchors resolve,
both official themes remain selectable, and the theme controller still updates
the root theme. Token export generators must remain unchanged and pass their
existing checks.

These structural and smoke checks do not certify color contrast, WCAG
conformance, screen-reader behavior, complete keyboard interaction, responsive
quality, font licensing/rendering, or design approval. Those remain explicit
follow-up validations and owner decisions.
