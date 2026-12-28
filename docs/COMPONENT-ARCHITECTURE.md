# Shared component architecture

Date: 2026-12-22  
Status: framework-neutral contract; bounded React implementations for Button, Input, Search, Select, Badge, Card, Dialog and Table plus seven application-level compositions added
Extends: [Design system architecture](../DESIGN_SYSTEM_ARCHITECTURE.md) and [canonical token architecture](./TOKEN-ARCHITECTURE.md).

## 1. Purpose and scope

Define the common component contract for **Carlsberg Group** and **Carlsberg
AiD Modern**. A theme may change an approved component's appearance through
tokens; it must not change its anatomy, interaction, accessibility behavior,
or application/business logic.

This document remains the shared behavior and specification contract. The
React package implements bounded Button, Input, Search, Select, Badge, Card,
Dialog and Table components under `src/components/`, plus PageHeader,
KpiPanel, FilterBar, FormLayout, DataTablePattern, ConfirmationDialog and
EmptyState under `src/patterns/`. The patterns compose the public primitives
and do not add application business logic. These implementations do not change
canonical tokens or approve any design values. Unimplemented behaviors and
pending mappings remain governed by the contracts below.

## 2. Current state and evidence boundary

- [`index.html`](../index.html) contains catalogue examples for foundations,
  navigation, progress bars and fixed-theme patterns. Button, Input, Search,
  Select, Badge, Card, Dialog and Table entries mount the actual public React
  components. The application-pattern entries mount the actual public pattern
  exports; other examples remain illustrative. Some navigation/tab examples
  are non-interactive spans.
- [`styles.css`](../styles.css) defines catalogue styles directly and is not a
  distributable component stylesheet. Namespaced component recipes live in
  [`src/styles/components.css`](../src/styles/components.css).
- [`tokens.css`](../tokens.css) provides shared foundations, selected semantic
  roles, theme primitives and compatibility aliases. Colour and semantic
  mappings remain unapproved. No `--ds-component-*` token family exists yet.
- [`themes/aid-modern.css`](../themes/aid-modern.css) and
  [`themes/carlsberg-group.css`](../themes/carlsberg-group.css) remain generated
  token exports. They do not include component behavior or recipes.
- [`src/index.ts`](../src/index.ts) exports the eight bounded components, the
  seven application-level patterns and their public types. The Vite library
  build emits ESM and TypeScript declarations; the private package declares
  React/React DOM `>=18 <20`, with bounded smoke checks on React 18.3.1 and
  19.2.0. The library and integrated catalogue have build, type, consumer API,
  component and repository-test coverage. Browser smoke checks cover the two
  official theme selections, pattern mounts, dialog behavior, console errors
  and horizontal overflow at one tested narrow viewport. This is not a
  published package or a claim of WCAG conformance, contrast compliance,
  design approval or production readiness.
- [`app-theme-previews.css`](../app-theme-previews.css) is a limited adapter
  for app-token comparisons, not application components.
- The Group and AiD Modern theme proposals contain component observations and
  design recommendations, but explicitly classify unresolved mappings and
  behavior as pending. They are evidence inputs, not approved component specs.

Therefore, a consumer must not interpret catalogue CSS, a token export or
these initial component recipes as proof of design approval, accessibility
conformance or production readiness. Use the documented package exports and
their bounded implementation status.

## 3. Source authority and conflict handling

| Source | Component authority | Use and boundary |
| --- | --- | --- |
| Malty 3.0 | Shared foundations and all current color values | Authoritative for approved foundation and color roles. Exact variables and component-state mappings are not yet extracted; keep those values pending. |
| Carlsberg Digital Style Guide and UI Kit | Compatible Carlsberg component anatomy, layout, sizing, spacing, typography guidance, table/chart conventions and UI patterns | Use only where compatible with Malty 3.0. Its older colors do not set current theme roles. |
| CarlShare | Carlsberg Group visual expression and application-pattern evidence | Inform the Group skin; distinguish documented brand direction from application-specific markup, styling and behavior. |
| Portfolio Hub | AiD Modern visual direction and application-pattern evidence | Inform the Modern skin; its React/Tailwind/Radix implementation details do not become framework-independent contracts by copying. |
| Connected Worker | Cross-application implementation validation | Compare anatomy, states and contextual behavior; do not transplant its brand tokens or library choice. |
| Ant Design | Functionality, interaction and accessibility coverage reference | Use to challenge missing states and behaviors only. It is not a Carlsberg visual/token source and does not authorize an Ant Design dependency. |
| WAI-ARIA Authoring Practices Guide | Pattern-specific keyboard and ARIA behavior reference | Use when a custom widget pattern is necessary. Prefer native HTML semantics and browser behavior where they meet the requirement. An APG pattern is not a substitute for testing or a WCAG conformance claim. |

When references disagree, record the property, component, state, mode,
context, exact evidence and source location. Apply the authority above; do not
average dimensions, copy whichever application is newest, or resolve color
conflicts with a visually similar value. Leave the target pending until the
appropriate owner confirms it. See the [Group source register](../themes/carlsberg-group/THEME.md)
and [AiD Modern source register](../themes/aid-modern/THEME.md) for detailed
observations and unresolved decisions.

## 4. Architecture: four separable contracts

### 4.1 Shared component specification

The specification describes a component's intent, anatomy, supported
capabilities, state model, accessibility expectations, responsive behavior,
token requirements and usage limits. It is normative across both themes once
approved. It does not encode app workflows or theme-specific business meaning.

Each component entry must include:

1. Purpose and when to use it.
2. Semantic anatomy and accessible name/relationships.
3. Supported variants and size roles.
4. Behavior and applicable states.
5. Keyboard, focus and assistive-technology expectations.
6. Content, localization, zoom and responsive constraints.
7. Required semantic and optional component token roles.
8. Theme-specific appearance boundary.
9. Do/don't examples and a testable acceptance checklist.
10. Evidence, approval state and unresolved decisions.

### 4.2 Shared component behavior

Behavior is owned by a framework-neutral contract and must be identical under
both themes. Applications may implement it with native HTML or their existing
accessible primitives. A framework adapter may expose a framework-idiomatic
API, but it must preserve the same semantics, state transitions and keyboard
behavior.

Theme switches must not change actions, navigation destinations, validation
rules, data ordering, selection logic, loading behavior, or business decisions.
The design system does not prescribe application data, authorization,
persistence, routing, or workflow transitions.

### 4.3 Shared structure

Prefer semantic HTML and predictable content regions. Where a composite widget
is needed, specify its trigger, popup/content, selected/current item, status
message and dismissal/focus behavior as a single contract. Do not impose a
specific React, Tailwind, Radix, web-component, or Ant Design API at this layer.

An application adapter may compose multiple shared primitives (for example a
label, input, hint and error message as a form field). It must not duplicate
the theme mapping or silently change the primitive's behavior.

### 4.4 Theme-specific styling

Theme styles are mappings from semantic roles to approved theme values.
Components consume semantic roles first and use a component token only for a
repeated component-specific decision that cannot be expressed as a shared
foundation. Theme styles may vary color, typography treatment, borders,
elevation, shape, spacing, and density only where the relevant value is
approved for that theme. They may not create different control semantics or
state behavior.

Group's traditional corporate expression and AiD Modern's neutral/black
direction remain separate proposals. Montserrat is a user requirement, but
font assets, exact weights, licensed delivery and M3 compatibility remain open.
No component-level numeric style is approved by this document.

```text
data-theme / approved mode
        ↓
theme semantic-role mappings
        ↓
shared component tokens (only where needed)
        ↓
shared component recipe / application adapter
        ↓
same semantic behavior, theme-specific appearance
```

Theme selection does not imply light/dark support. Mode behavior is a separate
pending decision (C5); only approved theme/mode combinations may be exposed.

The theme boundary belongs on the consuming application/container. A portal
rendered outside that container must receive the same theme and any required
visual context explicitly; it must not accidentally inherit a different
surface or fall back to an unthemed browser default.

## 5. Token contract

### 5.1 Consumption rules

1. Component styling must not contain raw palette values or copy values from
   the PDF, an application stylesheet, a screenshot, or Ant Design.
2. Use semantic roles for purpose: text, surface, action, field, popup,
   navigation, feedback, state and focus.
3. Use a component token only when a repeated component contract needs its own
   size, spacing, shape, elevation or motion role. Component tokens should map
   to shared foundations or semantic roles rather than introduce new raw values.
4. Never use `--ds-status-*` metadata as a styling input.
5. Keep the existing `--ds-*` aliases for compatibility. New component
   contracts should not depend on an alias whose meaning is broader than the
   role they need.
6. An unresolved token is a design/implementation blocker. Do not invent a
   fallback value that makes the component look complete.

### 5.2 Existing roles and gaps

The following role names already appear in `tokens.css`; current values and
mappings remain proposal/legacy status as recorded in
[`TOKEN-ARCHITECTURE.md`](./TOKEN-ARCHITECTURE.md):

| Existing role family | Current names | Component uses |
| --- | --- | --- |
| Page and surfaces | `--ds-role-page-background`, `--ds-role-surface-raised`, `--ds-role-surface-subtle` | Page, card/panel and grouped content backgrounds |
| Text and boundaries | `--ds-role-text-primary`, `--ds-role-text-secondary`, `--ds-role-border-default`, `--ds-role-border-control` | Labels, content hierarchy, separators and control boundaries |
| Primary action | `--ds-role-action-primary-background`, `--ds-role-action-primary-foreground`, `--ds-role-action-primary-hover` | Primary button pair and hover |
| Focus and controls | `--ds-role-focus-indicator`, `--ds-role-field-background` | Focus indication and field fill |
| Popups and states | `--ds-role-popup-background`, `--ds-role-popup-foreground`, `--ds-role-state-hover`, `--ds-role-state-selected` | Select/menu surfaces and item states |
| Navigation | `--ds-role-navigation-background`, `--ds-role-navigation-foreground`, `--ds-role-navigation-indicator` | Top and optional left navigation contexts |
| Feedback | `--ds-role-success`, `--ds-role-success-background`, warning/error foreground and backgrounds | Feedback messages and status representations |

These are not a complete component contract. Names visible in CSS do not
establish that every required foreground/background pair has sufficient
contrast or that values are M3-approved.

### 5.3 Required role distinctions to verify before recipes

The following semantic distinctions are gaps to verify against M3, not new
token declarations or proposed color values:

- Secondary, quiet, destructive and inverse action foreground/background,
  border and interactive-state pairs.
- Field foreground, placeholder, default/hover/focus/invalid/success/disabled
  boundary and background roles.
- State roles that distinguish hover, pressed, selected/current, disabled,
  invalid and busy. Do not collapse focused and selected.
- Feedback information role and status foreground/background/border pairs.
- Navigation hover/current/focus roles, including inverse context.
- Popup border, focus/active/selected item roles and contextual surface mapping.
- Focus treatment on ordinary, inverse and forced-color surfaces.

Resolve the roles required by a component through C1/C2 before characterizing
its implementation contract or writing recipes. A component recipe must not
begin while any required role lacks an approved mapping.

Potential `--ds-component-*` families may be registered for button/control
size, field spacing, card regions, table density, navigation and overlay depth
only after repeated usage and source approval justify them. Their names,
mapping and numeric values are deliberately not fixed here. The current
`--ds-foundation-control-height-*` and table-row values are candidates, not
automatically approved component sizes.

## 6. Shared behavior and accessibility baseline

These are architecture requirements, not a completed accessibility audit or a
claim that the themes conform to a specified WCAG target. The target standard,
supported browsers and assistive-technology matrix remain pending in the
architecture decision register.

- Use the native element that matches the action: links navigate; buttons
  perform actions; form controls edit or select values. Do not create clickable
  `div`/`span` substitutes.
- Every input has a persistent programmatic label. Help, required, invalid and
  error information is associated with its control and is not communicated by
  color alone. Placeholder text is not the label.
- Keyboard operation follows the native element or the applicable
  [WAI-ARIA APG pattern](https://www.w3.org/WAI/ARIA/apg/patterns/). If the
  chosen pattern cannot be implemented and tested, use a simpler native control.
- Keyboard focus remains visible in both themes and on inverse surfaces.
  Focus is not removed without an equally visible replacement.
- State is exposed through native semantics or accurate accessible state
  attributes. Current, selected, expanded, pressed, checked, disabled, busy
  and invalid states remain distinguishable where applicable.
- Icon-only actions have an accessible name; decorative icons are hidden from
  assistive technology. Do not use an icon or color as the only instruction.
- Dialogs have an accessible title, appropriate description and predictable
  focus entry, containment, Escape behavior and focus restoration. Destructive
  decisions are explicit and use action labels that describe the result.
- Alerts and asynchronous feedback are announced at a suitable priority
  without stealing focus. Do not use transient toast feedback as the only
  record of a critical error.
- Progress has an accessible name and determinate values when known; otherwise
  it is announced as indeterminate. Status and charts have text/structural
  alternatives.
- Respect zoom, text resizing, reduced motion, forced colors and
  reduced-transparency preferences. Never make blur, opacity, animation or
  hover the only way to understand a state.
- Do not impose an arbitrary minimum touch size in this architecture document.
  Approve a target in the accessibility/density decision and test the rendered
  control, including its interactive area.

The [Ant Design component references](https://ant.design/components/button/)
can help review functional coverage, but its variants and visual defaults are
not adopted. APG describes widget behavior, not brand styling or conformance
certification.

## 7. Component specification registry

The registry below defines the shared scope and candidate contracts. It does
not create component APIs or finalize token mappings. “Sizes” are semantic
roles; exact values and assignment remain pending M3 compatibility and the
accessibility decision.

### 7.1 Action components

| Component | Purpose and anatomy | Variants / sizes | Behavior, states and accessibility | Responsive and token contract |
| --- | --- | --- | --- | --- |
| Button | Performs an operation. Native button contains optional decorative icon and label; icon-only form is a separately named action. | Primary, secondary, quiet, destructive, inverse-context; default and compact/comfortable/large role only if approved. | Explicit `type`; keyboard activation; disabled blocks activation; busy state prevents duplicate action and exposes progress; hover, pressed and focus-visible are distinct. Destructive variant requires explicit action text. | Label may wrap or stack with icon; never clip an action name. Uses action pair, state, focus, typography, spacing and optional button-size tokens. |
| Link | Navigates to a URL or route. Native anchor has descriptive text; external/new-window behavior is identified when used. | Inline/content link; navigation link; action-looking link only where navigation semantics remain clear. | Enter activates; normal browser link operations remain available. Do not use a link for mutation, and do not use a button for navigation. Current-page state is semantic and not color-only. | Text wraps; focus remains visible. Uses text/link, navigation/current, focus and typography roles; avoid copying button behavior or styling if that obscures meaning. |
| Icon button | Compact button for a single well-known operation, with an accessible name and decorative icon. | Standard action priority; size governed by approved control targets. | Same action behavior as button; tooltip may supplement but never replace the accessible name. | Does not shrink its target to glyph size. Uses button tokens plus icon geometry once assets are approved. |

**Do:** use one clear primary action per relevant action region and visible
labels for consequential actions. **Don't:** create a custom control with
`onclick` on text or infer a destructive action from its color.

### 7.2 Form components

| Component | Purpose and anatomy | Variants / sizes | Behavior, states and accessibility | Responsive and token contract |
| --- | --- | --- | --- | --- |
| Form field | Groups a label, optional required indicator, control, help text and validation message. | Required/optional; horizontal layout only when content and narrow view permit. | Label is explicitly associated; help and error IDs are connected; requiredness is communicated in text/semantics; errors explain correction and are not cleared visually while still invalid. | Stack label/help at narrow widths; long messages wrap. Uses text, field, feedback, focus and field-spacing roles. |
| Text input | Edits a single-line value. Anatomy: label/field, optional leading/trailing action, help/error. | Text, search, password, numeric/date only when native semantics fit; compact/default/comfortable roles require approval. | Native editing, selection and autocomplete; required, invalid, read-only, disabled, focused and busy states remain distinct. Search affordances do not submit implicitly. | Preserve full entered value and allow zoom; do not truncate editable text. Uses field surface/text/border, placeholder, state and focus roles. |
| Textarea | Edits multiline text with the same field contract. | Content-sized; bounded resize behavior may be an application requirement. | Same field states; label and instructions remain available. | Reflow with content; do not clip required text or assume a fixed line count. Uses field roles and approved typography/spacing tokens. |
| Checkbox | Toggles one independent option; may be used for a partially checked group when that behavior is explicit. | Checked, unchecked, optional mixed state. | Space toggles; native checkbox preferred; label is clickable and associated; mixed state is exposed; group label and error relationship are explicit. | Label wraps with control; target follows approved accessibility decision. Uses action/state/focus and control tokens. |
| Radio group | Selects one option among a small mutually exclusive set. | Horizontal/vertical presentation based on content. | Group has a legend/accessible name; native radio behavior preferred; arrow/selection behavior follows the chosen native or APG contract; exactly one selected where required. | Reflow to a vertical list when necessary; no content hidden to retain columns. Uses selected, focus, text and control tokens. |
| Switch | Changes an immediate on/off setting, not a multi-choice selection. | On/off; controlled/disabled states. | State and accessible name announced; native checkbox or APG switch semantics; associated label communicates what the setting enables. | Label may wrap; keep state text available when ambiguity exists. Uses state/focus and control tokens. |
| Form feedback | Explains field or submission status, and next action when relevant. | Help, invalid, success, warning, submission failure. | Inline errors associate with fields; submission errors summarize and focus/announce appropriately; success does not imply a failed backend operation. | Wraps without overlap; message remains visible at zoom. Uses approved feedback and text roles, never raw palette colors. |

**Do:** associate every control with a persistent label and actionable
validation. **Don't:** use placeholder-only labels, color-only validation,
or disabled styling to represent a read-only value.

### 7.3 Selection, search and overlay components

| Component | Purpose and anatomy | Variants / sizes | Behavior, states and accessibility | Responsive and token contract |
| --- | --- | --- | --- | --- |
| Select | Chooses one or more values from a known set. Anatomy: labelled trigger, current value, popup, options, selected indicator and optional group labels. | Single/multiple only when required; clearable/searchable are explicit capabilities, not implicit behavior. | Prefer native `<select>` where popup styling is not a requirement. A custom widget follows one APG pattern end-to-end, including expanded state, keyboard navigation, disabled options and focus return. Selection is visibly distinct from active focus. | Long labels remain discoverable; popup stays in viewport and scrolls independently. Trigger uses themed field roles; popup uses distinct themed popup roles, not a default white/black fill. Portal propagates theme/context. |
| Search field | Finds content in a collection. Anatomy: labelled editable input, optional decorative search icon, optional explicit clear/submit action and result region. | Immediate filtering or explicit submit according to the host application; no global minimum query or debounce policy. | Text editing remains available; clear action has a name; result count/empty/loading/error status is announced without moving focus unexpectedly. Search terms are not treated as selected values. | Input and results adapt to width; preserve full query. Uses field/search, popup/result, status and focus roles. |
| Combobox / searchable selector | Searches and selects an option from a list; distinct from free text search and action menus. | Single or multiple only when a consumer requires it. | Follow the chosen APG combobox pattern. Maintain active option separately from selected value; announce groups, no results and loading; clear/focus behavior tested. | Popup alignment/available space handled by adapter; provide a native fallback where custom rendering is unavailable. Uses field, popup, selected/hover/focus and component size roles. |
| Menu / action menu | Presents commands or navigation actions from a trigger. | Triggered menu; nested menus only where task complexity requires them. | Menu items perform actions or contain navigation links; keyboard movement, Escape, activation and focus restoration follow the chosen menu pattern. Do not implement a menu as a Select. | Popup repositions and scrolls; long labels and nested entries remain reachable. Uses popup, action, state and overlay roles. |
| Popover / tooltip | Adds supplementary non-modal information or a small contextual interaction. | Tooltip for concise description; popover for richer interactive content. | Tooltip is not the sole source of essential information. Trigger relationship, dismissal, pointer and keyboard access are explicit; interactive content is not placed inside a tooltip. | Avoid off-screen content and hover-only access on touch. Uses popup surface/text/border/focus and overlay tokens. |
| Dialog | Interrupts the current page for a focused task or decision. Anatomy: labelled title, optional description, content, action region, close control, backdrop. | Modal confirmation/task; alert dialog only when interruption and immediate response are justified. | Accessible name; focus enters and remains appropriately contained, Escape/close behavior is defined, focus returns to trigger; destructive action and cancel are explicit. Async failure is announced in-dialog. | Fits viewport, scrolls content independently and keeps actions reachable at zoom. Uses surface, text, border, scrim, focus, action and optional dialog tokens. |

**Do:** distinguish Select (choose a value), combobox (search and choose), search
(find content) and menu (invoke actions). **Don't:** depend on OS popup colors
for a custom appearance, assume portal content inherits context, or use a
tooltip for interactive controls.

### 7.4 Content, data and feedback components

| Component | Purpose and anatomy | Variants / sizes | Behavior, states and accessibility | Responsive and token contract |
| --- | --- | --- | --- | --- |
| Card / panel | Groups a self-contained summary or related information. Anatomy may include heading, metadata, body, optional media and independent actions. | Neutral/emphasized surface; linked card only when one clear destination exists. | A card is not interactive by default. Keep nested links/buttons independently operable; preserve heading hierarchy; expose all meaningful content. | Content expands and wraps; optional media has a stated crop/alternative. No universal height or truncation. Uses surface, text, border, spacing, shape and optional elevation roles. |
| Badge / status | Short text label for category or state. | Neutral category; semantic status only when the domain meaning is stable. | Include status text; never communicate meaning through color alone. Do not use workflow-stage colors as universal component states. | Wrap or remain legible at zoom; do not rely on tiny color dots. Uses semantic feedback/status pair plus typography/shape tokens. |
| Progress | Communicates completed or ongoing work. | Determinate / indeterminate; linear or other form only if its semantics are clear. | Accessible name; known value and range exposed; unknown progress not assigned fabricated percentages; status text communicates milestones. | Scales to container; no animation required to understand progress. Uses progress roles and reduced-motion behavior. |
| Alert / inline notice | Presents an important persistent message in the page or a local region. | Information, success, warning, error; dismissible only if safe to dismiss. | Choose announcement priority intentionally; title/body/action are clear; dismissal does not remove required error context. | Text/action wrap; important content is not truncated. Uses feedback foreground/background/border, icon, focus and spacing roles. |
| Toast / transient notice | Confirms a non-critical asynchronous result or offers a short-lived action. | Success/failure/information where appropriate; duration and persistence remain product decisions. | Announce without focus theft; avoid time-critical actions that disappear; retain a durable route to critical failure details. | Avoid obstructing controls and support narrow viewports. Uses popup/feedback/overlay tokens; timing is pending, not borrowed from an app. |
| Empty / loading / error state | Explains a data region before, during or after a result is available. | Empty, loading, recoverable error, terminal error. | State is described in text; loading is announced appropriately; error includes a recovery action when available; empty state is not treated as failure. | Keep action visible and content readable; skeletons are optional and must not imply real data. Uses text, surface, feedback, progress and action roles. |
| Data table | Presents structured relationships in rows and columns. Anatomy: caption/label, header, body, optional footer, sorting controls and row actions only when required. | Static semantic table by default; sorting/selection/filter/pagination are explicit capabilities, not implied by appearance. | Use `<table>`, header cells and scope/associations; sorting state is named; row selection has separate semantics and state; keyboard interaction follows native controls. Do not use ARIA grid for a static table. | Preserve column meaning at narrow widths through horizontal scroll, prioritization or an approved alternative. Long values wrap or remain available; row density candidates from the PDF are not assigned without approval. Uses surface/text/border/state, typography, spacing and table-density tokens. |
| Tabs | Switches among related panels within the same page/context. | Manual or automatic activation only when content loading/performance supports the choice. | Use links for navigation. For actual tabs, follow APG roles, selected state, roving focus and arrow-key behavior; connect tab and panel IDs. A visual underline alone is not a tab component. | Tab list may scroll or adapt; labels remain accessible and selected tab remains in view. Uses navigation/state/focus and optional tab indicator roles. |
| Pagination | Moves through a paginated collection. | Previous/next, page items and optional page-size control according to the data contract. | Native links/buttons with names and current-page state; disabled boundaries are not actionable; result context is announced when it changes. | Preserve reachable controls and current context on small screens; avoid silently hiding page actions. Uses action, navigation, state, focus and control tokens. |

**Do:** use semantic tables for static data and reserve interactive grid
behavior for a real spreadsheet-like need. **Don't:** make every card clickable,
truncate required data, use a static span as functional tabs, or turn a loading
indicator into a fake determinate percentage.

### 7.5 Navigation and application shell

Top navigation is the preferred application pattern; left navigation is an
alternative composition. They share navigation semantics, current-location
behavior, keyboard access and action placement. The choice of layout must not
change routes, permissions or business behavior.

An application shell may compose:

- Brand/identity region.
- Primary navigation with current-location indication.
- Utility actions and account/context region.
- Responsive overflow/menu strategy and skip link.
- Main content landmark.

Use native `<nav>` and links, an accessible name, a visible current location,
and a skip link to the main content. Keep focus order aligned with visual order.
The navigation indicator and text/background pairs use navigation roles, not
the primary action role by default. Left-navigation width, collapse behavior,
mobile transformation and all breakpoint values remain pending. The PDF's
topbar diagram is source evidence, not a committed dimension or six-item cap.

**Do:** preserve active-location context when navigation overflows. **Don't:**
copy Portfolio Hub routes, account workflows or mobile bottom navigation as
universal design-system behavior.

### 7.6 Component inventory boundaries

The following are patterns or domain extensions, not universal primitives:

- Business-specific lifecycle/stage labels, AI tags and portfolio KPI cards.
- Product/editorial hero cards, brand campaigns and media treatments.
- Chart types and categorical series order.
- Calendar availability rules, search-result business fields and workflow forms.

They may be specified for a real consumer, but must build on the shared
contracts and receive their own evidence/approval. No workflow in Carlsberg
Group, AiD Modern, Portfolio Hub, Connected Worker or CarlShare is imposed on
every future application.

### 7.7 Application-level patterns

These compositions are lightweight React exports that reuse the shared
primitives. They provide structure only; consuming applications retain
ownership of data, routing, validation, filtering and business decisions.

| Pattern | Bounded contract | Deferred behavior |
| --- | --- | --- |
| `PageHeader` | Page-level heading with optional description, breadcrumbs and actions | Navigation structure, action destinations and non-page heading levels |
| `KpiPanel` | Keyed metric items rendered with `Card`; optional descriptions and `Badge` status | Metric calculation, fetching, business status meaning and charting |
| `FilterBar` | Flexible `search`, `filters` and `actions` slots for consumer-controlled controls | Filter schema, query interpretation and data filtering |
| `FormLayout` | Native form structure with optional title, description, children and footer | Form state, validation, submission and field behavior |
| `DataTablePattern` | Generic `Table` composition with columns, rows, optional row actions and empty content | Sorting, pagination, filtering, selection and data-grid behavior |
| `ConfirmationDialog` | Controlled `Dialog` with confirm/cancel actions and optional confirmation loading/disabled state | Confirmation business logic, persistence and application navigation |
| `EmptyState` | Named no-data, no-results or initial content with optional visual and actions | Mandatory iconography, action behavior and application-specific recovery |

The catalogue renders these public exports under the currently selected
official theme. Their existence and unit/build checks establish implementation
coverage only; theme mappings remain proposals and do not establish design
approval, accessibility conformance or production readiness.

## 8. Theme-specific appearance contract

| Shared contract | Carlsberg Group appearance boundary | Carlsberg AiD Modern appearance boundary |
| --- | --- | --- |
| Same anatomy, role names and supported component behaviors | Traditional Carlsberg corporate identity, adapted from the Group proposal and CarlShare evidence | Modern neutral/black-oriented identity, adapted from AiD Modern and Portfolio Hub evidence |
| Same meaning for focus, selected, disabled, invalid, success and destructive states | Use approved Group mappings only; do not assume every brand color is a status color | Use approved Modern mappings only; do not conflate dark mode with the Modern brand |
| Same field, search, popup and navigation role separation | Exact themed fills and inverse navigation values pending M3/design approval | Explicit tinted/themed field and popup backgrounds required; exact values pending M3/design approval |
| Same layout and density API | Theme may alter visual treatment only when an approved token maps the difference | Theme may alter visual treatment only when an approved token maps the difference |

No theme-specific selector may redefine what an action does, whether a control is
keyboard-operable, how a form validates, or what business state means.

## 9. Usage guidance for AI coding agents

### Do

- Read this architecture, the canonical token architecture and the selected
  theme proposal before adding application UI.
- Choose Carlsberg Group or Carlsberg AiD Modern in the application's planning
  record; keep it separate from application workflow decisions.
- Reuse the application's accessible primitives and map them to the shared
  component contract.
- Consume approved semantic/component tokens. If a necessary role is pending,
  stop and surface the gap rather than adding a local hex/dimension workaround.
- Test each implemented state under both themes, relevant modes/contexts,
  keyboard operation, narrow layouts and assistive technology as applicable.
- Record any approved theme-specific exception with its component, theme,
  source, owner/approver, rationale and approval date in the component entry or
  a linked decision record.

### Don't

- Copy a visual specimen and claim a production component exists.
- Import an application stylesheet or component library solely because its
  screenshot resembles a theme.
- Create a custom keyboard widget when a native control meets the need.
- Let theme selection alter workflow, permissions, routing, validation logic or
  business data.
- Introduce color-only states, unlabelled icon actions, hover-only access, or
  hidden focus outlines.
- Treat pending dimensions, colors, breakpoints or mode support as approved.

## 10. Decision and approval register

| ID | Decision still pending | Needed before |
| --- | --- | --- |
| C1 | Extract/verify the relevant Malty 3.0 foundation, color and state roles | Approving any theme value or shared state-pair mapping |
| C2 | Confirm component roles and foreground/background/border pairs, including tinted field/search/popup and inverse navigation contexts | Approving existing candidate theme styles or adding production recipes |
| C3 | Confirm shared density/size assignments, target touch size, responsive breakpoints and table narrow-layout policy | Publishing component measurements or production recipes |
| C4 | Confirm accessibility conformance target and supported browser/input/assistive-technology matrix | Claiming conformance or releasing a tested component set |
| C5 | Confirm whether AiD Modern officially supports dark mode and define mode behavior | Claiming supported modes or shipping theme-mode guarantees |
| C6 | Confirm component API and distribution strategy: CSS recipes, framework adapters, package/versioning and release governance | Publishing a stable API or making migration promises |
| C7 | Assign design, brand, accessibility and engineering approvers; record decision IDs | Promoting a proposal to an approved contract |

None of these choices is needed to record this architecture. The current
catalogue and exports remain unchanged; this document does not approve their
legacy values.

## 11. Remaining approval and validation sequence

The repository now contains the bounded React components, application
patterns, public exports, namespaced recipes and live catalogue mounts. The
sequence below applies to remaining evidence, approval, validation and release;
it does not imply that implementation is still awaiting a scaffold.

1. **Resolve foundations and token gaps.** Verify M3 evidence, settle semantic
   role pairs and approve size/mode/accessibility decisions. Do not promote
   existing candidate mappings to approved values without that evidence.
2. **Reconcile contracts and implementations.** Compare the framework-neutral
   registry with current public APIs and tests; document gaps such as
   standalone Link and Navigation behavior, then record compatibility
   expectations before extending the library.
3. **Review and approve visual recipes.** Existing namespaced CSS consumes
   semantic roles, but recipes and role mappings remain proposals. Revise or
   approve them only through the documented governance and evidence process.
4. **Complete catalogue coverage deliberately.** Keep live public component
   and pattern examples connected to the source-traceable entries. Remaining
   static specimens stay labelled as specimens until actual behavior exists.
5. **Validate before release.** Test keyboard/screen-reader semantics, state
   transitions, contrast on approved pairs, zoom/reflow, both themes and every
   approved mode. Publish only after source, visual and accessibility approvals
   and an authorized consumer/package release pilot.
6. **Add adapters only for proven consumers.** Keep app-specific business
   components outside the shared core; do not select a component library from
   the Ant Design reference alone.

### Acceptance criteria before production adoption or release

- Each in-scope component has one shared behavior contract and no theme-specific
  business or interaction fork.
- Every style resolves through approved semantic or component tokens; no raw
  palette/measurement is introduced in a component recipe.
- Required accessible names, relationships, keyboard transitions, state
  announcements and focus behavior have executable tests.
- Official themes render the same component states with approved visual
  mappings; nested/portal content uses the correct theme/context.
- Responsive, zoom, forced-color and reduced-motion behavior is verified for
  the confirmed support matrix.
- Existing catalogue examples, legacy IDs and standalone token exports remain
  compatible unless a separate migration is approved.
