# AI Design System Guidelines

## Purpose and status

Use this guide when an AI coding agent creates or changes application UI using
the Carlsberg AiD Design System. It explains how to consume the current
framework-neutral token proposals, theme specifications, component contracts
and catalogue examples; it is not a component package or an approval of design
values.

The official theme proposals are **Carlsberg Group** (`carlsberg-group`) and
**Carlsberg AiD Modern** (`aid-modern`). Their mappings remain proposals where
not verified and approved. The catalogue is a reference and preview, not
evidence of design approval. The current React package implements Button,
Input, Search, Select, Badge, Card, Dialog and Table, plus seven application
patterns, for bounded use and validation. These implementations are not
automatically production-ready. A token export, specimen, passing test or
rendered page does not establish design approval, accessibility conformance
or contrast compliance.

## Read these sources first

For a UI task, inspect the target application's architecture and existing
behavior, then consult the applicable system sources:

1. [Design system architecture](../DESIGN_SYSTEM_ARCHITECTURE.md) for scope,
   source authority, compatibility and repository boundaries.
2. [Canonical token architecture](./TOKEN-ARCHITECTURE.md) and the editable
   root [`tokens.css`](../tokens.css) for token layers, provenance, status and
   generated exports.
3. [Shared component architecture](./COMPONENT-ARCHITECTURE.md) for component
   behavior, semantics, state coverage and accessibility expectations.
4. The selected [Carlsberg Group theme proposal](../themes/carlsberg-group/THEME.md)
   or [AiD Modern theme proposal](../themes/aid-modern/THEME.md) for scoped
   visual evidence and unresolved decisions.
5. [Catalogue architecture](./CATALOGUE-ARCHITECTURE.md) and the linked
   catalogue entry for its lifecycle status, example type, source locators and
   validation limits.

These are deliberately linked rather than copied here. Follow more specific
source details there and retain their evidence and approval status.

## Operating principles

- Inspect before editing. Identify existing application conventions, requested
  theme, current behavior, consumers and relevant design-system contracts.
- Keep visual styling separate from application behavior. A theme may change
  token-backed presentation; it must not change semantics, actions, routing,
  validation, permissions, data or business rules.
- Prefer existing semantic tokens and component contracts. Avoid duplicated
  values, speculative token families, unnecessary refactoring and unrelated
  redesign.
- Treat catalogue specimens as bounded visual or interaction demonstrations.
  The React package implements a limited set of reusable components, but these
  implementations and their theme mappings are not automatically approved or
  production-ready.
- Keep proposal, observation, approval and pending status distinct. Surface
  assumptions, missing evidence and unresolved decisions instead of silently
  promoting a candidate.
- Preserve existing application behavior and compatibility contracts unless
  the user explicitly authorizes a change.
- Do not claim accessibility, contrast or production readiness without the
  corresponding defined assessment and evidence.

## Source authority and conflicts

Use the existing property-scoped source hierarchy; no single source overrides
all others:

| Source | Use | Boundary |
| --- | --- | --- |
| Malty 3.0 | Authority for shared foundations and current colour values | Exact values/mappings not extracted or approved remain pending. Do not substitute legacy values. |
| Carlsberg Group theme proposal and CarlShare evidence | Group-specific visual expression | Application observations and recommendations are not automatically approved shared values. |
| AiD Modern theme proposal and Portfolio Hub evidence | AiD Modern visual expression | Application observations do not override Malty 3.0 or approve a mapping. |
| Carlsberg Digital Style Guide/UI Kit | Conditional layout, grid, typography, spacing, sizing and UI-pattern evidence | Use only within its documented scope and where compatible with Malty 3.0; its older colours are not current palette authority. |
| Connected Worker and Portfolio Hub implementations | Implementation and visual validation references within their stated scope | They are application evidence, not new theme authorities or portable runtime dependencies. |
| `tokens.css` and component architecture | Current token structure and shared component proposal contracts | Token structure is implemented; theme values and component recipes are not thereby approved or production-ready. |
| Catalogue specimens | Illustrative appearance or explicitly bounded interaction evidence | A specimen does not certify behavior, accessibility, source approval or production readiness. |
| Ant Design | Functionality, interaction and accessibility coverage reference | Not a source of Carlsberg branding, visual tokens, component dependency or conformance certification. |

When sources conflict:

1. Name the property, component/state, theme/mode and competing source
   locators.
2. Classify each as a verified observation, proposed adaptation, approved
   decision or pending evidence/decision.
3. Apply authority for that property and scope; do not average, blend or choose
   the nearest-looking value.
4. Keep unresolved outcomes pending. Ask for approval or report the blocker
   when it materially affects the implementation.
5. Record any approved exception with its decision reference, owner, rationale
   and affected consumer. Do not represent a local workaround as a system
   decision.

## Token usage rules

`tokens.css` at the repository root is the canonical editable source. Its
layers are:

1. `--ds-foundation-*`: shared foundation requirements and candidates.
2. `--ds-palette-*`: theme-specific primitives used to define roles.
3. `--ds-role-*`: semantic roles for application/component styling.
4. Existing `--ds-*` names: compatibility aliases and theme-specific
   extensions.
5. `--ds-status-*`: descriptive proposal/evidence metadata, never visual values.

Prefer a semantic role in component styling; use palette primitives to define
theme mappings, not as an application component shortcut. Preserve existing
aliases and do not create a duplicate token for a value that already has the
appropriate role.

```css
/* Use semantic roles; each selected theme supplies its own mapping. */
.primary-action {
  background: var(--ds-role-action-primary-background);
  color: var(--ds-role-action-primary-foreground);
}
```

Do not replace a role with a guessed literal or use a status marker as a style:

```css
/* Avoid: bypasses the theme mapping and invents an untraceable value. */
.primary-action {
  background: #00321e;
}

/* Avoid: --ds-status-* describes evidence; it is not a colour token. */
.primary-action {
  color: var(--ds-status-colours);
}
```

Current theme mappings and colours remain legacy/unapproved until verified
against Malty 3.0 and explicitly approved. Use existing names where the
consumer needs compatibility, but preserve that status in documentation and
handoffs. Do not treat documented candidate measurements as approved sizes.
Update `tokens.css` when a token change is explicitly in scope; regenerate
exports with `node scripts/generate-theme-tokens.cjs`. Never hand-edit
generated files under `themes/`. Preserve IDs, filenames and aliases unless an
explicit compatibility decision authorizes migration.

## Theme selection

Use the theme required by the consuming application:

- `data-theme="carlsberg-group"`
- `data-theme="aid-modern"`

These are the two official proposal IDs, not a third-party style choice. Keep
one assigned theme for an application unless runtime switching is an explicit
requirement. The existing catalogue mechanism sets `data-theme` on its root;
consumer applications should follow their own established theme configuration
and avoid inventing a second selector or persistence mechanism.

Theme selection changes presentation through shared semantic roles only.
Shared component anatomy, behavior, accessibility semantics and business logic
remain the same. Preserve legacy identifiers such as `aid`,
`carlsberg-global` and `carlsberg` when maintaining existing consumers; they
are compatibility surfaces, not additional official themes. Connected Worker
and Portfolio Hub are application previews, not official theme choices.

If no theme is specified, check the application’s recorded decision and ask
for clarification when the choice materially affects the work. If proceeding
with a reversible assumption is appropriate, state it and do not imply owner
approval. Do not infer a theme from a screenshot, existing CSS snapshot or
theme name alone.

## Component consumption

Start with the shared component contract and its catalogue entry. Reuse the
consumer application's accessible primitives; use catalogue specimens only
as visual/source evidence. The package implements a bounded set of APIs, but
their visual and semantic mappings remain proposals rather than approved
standards.

| Component category | Agent guidance |
| --- | --- |
| Buttons | Use a native button for an operation and an anchor for navigation. Keep a visible, meaningful name and preserve distinct states. |
| Text inputs | Use a persistent associated label; connect help and validation text. Do not use placeholder text as the only label. |
| Search | Keep editable search distinct from selecting a value or opening an action menu. Do not invent result, debounce or submission behavior. |
| Select controls | Prefer native `<select>` when it meets the need. Custom popup behavior requires a complete, tested keyboard/focus contract and explicit theme/context propagation. |
| Navigation | Use semantic links and expose current location. Preserve destinations and behavior across themes. |
| Cards | Use for content grouping. Do not make an entire card clickable when it contains independent actions or infer interaction from its appearance. |
| Status badges | Include readable status text; never rely on colour alone or universalize application-specific lifecycle meanings. |
| Tables | Use table semantics for structured relationships. Do not imply sorting, selection, filtering or pagination unless implemented and specified. |
| Dialogs | Use a native or established accessible dialog primitive where suitable. Specify title/description, actions, close policy and focus behavior; verify behavior in the consuming environment. |

Represent only the states needed by the user flow, but do not collapse distinct
states such as disabled/read-only, active/selected, error/warning or loading/
success. If a required variant, token or behavior is missing, do not invent a
system-wide rule: identify the gap, use an explicitly scoped and reversible
application solution only when safe, and report its assumptions and limits.
A repeated cross-application need should be raised as a new design-system
proposal, not silently inserted into an existing contract.

## Accessibility, interaction and responsive guidance

- Prefer native semantic elements when they meet the requirement. A custom
  widget must preserve the complete behavior pattern, not just its appearance.
- Give controls programmatic names; associate labels, help and validation text
  with their fields.
- Preserve keyboard operation, visible focus, meaningful state indication and
  appropriate focus return/management. Do not make hover or colour the sole
  way to discover meaning or action.
- For dialogs, review focus entry/return, Escape and outside-close policy,
  narrow layout, zoom and assistive-technology behavior in the actual consumer.
- Allow content to wrap and controls to remain usable at narrow widths and
  zoom. Use documented responsive evidence only within its scope; no official
  numeric breakpoint is established by the current proposals.
- Separate interaction behavior from styling and test behavior under each
  supported theme where the consumer supports theme switching.

These are implementation guidance and validation prompts, not a claim of WCAG
conformance. Follow the consuming application's accessibility requirements;
request specialist assessment when the target or evidence is unclear. Report
contrast and assistive-technology coverage accurately.

## Anti-patterns

- Hardcoding raw colours or dimensions instead of using existing semantic roles.
- Arbitrarily mixing Group and AiD Modern values or adding a third official
  theme.
- Treating legacy values as verified Malty 3.0 values or proposed mappings as
  approved standards.
- Copying a catalogue specimen and calling it a production component.
- Replacing established application primitives with inconsistent custom UI.
- Adding a framework, component library, token family or architecture rewrite
  without a justified and authorized need.
- Changing application behavior when only presentation was requested.
- Claiming contrast/accessibility compliance without a defined assessment.
- Silently resolving source conflicts or deleting compatibility aliases.
- Editing generated exports instead of their canonical source.

## Implementation workflow

1. **Understand:** inspect the application, requested theme, existing behavior,
   styling conventions and relevant system sources.
2. **Map:** connect application styles to semantic roles and component
   contracts; list missing tokens, variants, evidence and decisions.
3. **Plan:** identify files, intended presentation changes, behavior risks,
   validation and reversible assumptions before broad changes.
4. **Implement:** make focused changes with existing application primitives,
   semantic tokens and shared behavior; avoid unrelated refactoring.
5. **Validate:** run relevant automated tests; inspect both theme appearances
   when applicable; exercise component interactions, navigation and narrow
   layouts. Record accessibility/contrast checks only if actually performed.
6. **Report:** state changed files, theme/token/component choices, tests and
   browser checks, assumptions, pending decisions and validation limits.

## Reusable agent instruction

> Before changing application UI, inspect the application and read this
> Design System guide plus the relevant token, component, catalogue and selected
> theme specifications. Use the assigned `carlsberg-group` or `aid-modern`
> theme and existing semantic tokens; keep behavior consistent across themes.
> Treat all unapproved mappings and catalogue specimens as proposals, not
> production standards. Do not invent values, silently resolve source conflicts,
> alter behavior for a styling-only task, or claim accessibility/contrast
> compliance without evidence. Validate the affected UI and report files,
> checks, assumptions and pending decisions.

## Validation and handoff

Run the consuming application's relevant lint, type, unit/integration and
build checks. Where applicable, verify theme selection and styling, the
component's relevant states and keyboard behavior, navigation, and narrow
layouts. For changes to this catalogue/token repository, use its documented
checks:

```sh
node scripts/generate-theme-tokens.cjs --check
node --test tests/*.test.cjs
node scripts/generate-app-theme-previews.cjs --check
```

Report:

- Files changed and the selected theme.
- Semantic tokens and component contracts used or any scoped exception.
- Automated tests and browser checks actually run.
- Assumptions, source conflicts, pending decisions and known gaps.
- Accessibility, contrast, responsive and production-readiness limits.

Passing repository checks establishes only the tested implementation scope; it
does not approve theme values or certify accessibility, contrast or production
readiness.
