# Library packaging and AiD integration

Date: 2026-12-29

## 1. Executive summary

Step 16 established a private, versioned library contract and a real
transitional integration in the accessible AiD repository. The Design System
package builds, packs and is usable from an isolated React 19 TypeScript
consumer. AiD is linked to the sibling checkout through npm workspaces and
exposes shared exports through `@factory/ui/shared-design-system`.

This is not publication or stable release. Package owner, registry, support
policy and theme/accessibility approvals remain unresolved. Existing AiD
components remain in place; the shared package is additive.

## 2. Library packaging architecture

The package is an ESM React library:

- Components and patterns: `src/index.ts`
- Library JavaScript: `dist/index.js`
- Type declarations: `dist/types/index.d.ts`
- Component CSS: `dist/styles.css`
- Canonical tokens: `tokens.css`
- Official theme exports: `themes/aid-modern.css` and
  `themes/carlsberg-group.css`
- Catalogue: unchanged as a separate Vite application target

Vite library mode builds the package and TypeScript declaration emit provides
the public types. The catalogue remains a separate visual validation build.
Component CSS uses `aid-ds-*` selectors and semantic `--ds-role-*` tokens.

## 3. Package identity and ownership status

| Item | Current status |
| --- | --- |
| Proposed name | `carlsberg-aid-design-system` |
| Initial version | `0.1.0` |
| Source of truth | This repository |
| Publication status | Private; no publication performed |
| Package owner | Unassigned |
| Registry | Unselected |
| Release responsibility | Pending external approval |
| Support responsibility | Pending external approval |

The name and version are technical identifiers, not approved governance
decisions. Do not publish until the named owner, registry and access model are
confirmed.

## 4. Distribution and unresolved decisions

The viable distribution routes are a private npm-compatible registry or an
approved internal Carlsberg package mechanism. GitHub Packages is possible
only if permissions, CI publishing and consumer authentication are confirmed.
No infrastructure was configured or release created.

The sibling npm workspace is a local integration mechanism only. It does not
work for an independently cloned application and must be replaced by an
approved versioned dependency for normal distribution.

## 5. Installation and consumption

After registry publication or an approved internal distribution mechanism,
install the package in a React consumer and import the required CSS:

```tsx
import "carlsberg-aid-design-system/tokens.css";
import "carlsberg-aid-design-system/styles.css";

import {
  Button,
  Card,
  PageHeader,
} from "carlsberg-aid-design-system";
```

Use one official theme ID through the consuming application:

```html
<html data-theme="aid-modern" data-mode="light">
```

Theme and token approval remain outside this package contract. Importing a
stylesheet or component does not approve a value or establish accessibility.

## 6. Public exports

The package exports the following component families:

- Badge, Button, Card, Dialog, Input, Search, Select and Table
- ConfirmationDialog, DataTablePattern, EmptyState, FilterBar, FormLayout,
  KpiPanel and PageHeader

All corresponding public prop and table types are exported. CSS and theme
files are explicit subpath exports. Private source files and catalogue modules
are not public exports.

## 7. Tokens and themes

`tokens.css` is the canonical editable source. Components consume semantic
roles and theme CSS supplies theme primitives. Existing Group and AiD Modern
values remain legacy/unapproved.

Official exports are:

- `carlsberg-aid-design-system/themes/aid-modern.css`
- `carlsberg-aid-design-system/themes/carlsberg-group.css`

Existing compatibility exports remain additive and do not acquire new
approval status.

## 8. Component and pattern usage

Use native semantics and public props. Components control presentation,
controlled open/value state and bounded composition, while applications retain
business data, routing, validation and workflow behavior.

Patterns do not own application state or actions. A consumer supplies data,
validation, callbacks and application navigation.

## 9. Versioning and compatibility

The initial package is `0.x`; use semantic-version rules when released:

- Patch: bug fix or implementation defect without public API/theme-contract
  changes
- Minor: backward-compatible component, pattern, export or documentation
  additions
- Major or explicit prerelease migration: breaking props, CSS selectors,
  exports, theme IDs or token contract changes
- Theme/token changes: separately approved with migration and compatibility
  notes

Every release needs source and approval notes. Legacy exports remain until
usage and deprecation are separately resolved. React support and the stable
`1.0` API require named owner approval.

## 10. Release and update workflow

No production release workflow is configured. Before publishing:

1. Assign the package owner and registry.
2. Confirm React/TypeScript/bundler support.
3. Confirm theme/mode and CSS import policy.
4. Run build, repository tests and packed-consumer smoke tests.
5. Record design/accessibility approvals for changed visual contracts.
6. Generate release notes and a migration plan.
7. Publish only through the approved registry and CI process.

The browser catalogue remains a pre-release validation environment and is not
a package dependency.

## 11. AiD integration architecture

AiD connects to the sibling Design System package through an npm workspace.
`@factory/ui` exposes an additive shared subpath:

```ts
import { Button, Card } from "@factory/ui/shared-design-system";
```

The shared package remains canonical for common components and patterns.
AiD-specific components and workflows stay in AiD. Existing `@factory/ui`
exports remain available for compatibility.

## 12. Relationship with `@factory/ui`

The existing `@factory/ui` package remains the AiD adapter and application
component layer. It is not replaced by this step. The bridge only re-exports
the externally defined common components and types.

Overlapping components include Button/Card and some public layout/form
components, but their APIs and AiD-specific behaviors differ. No blind
replacement or visual remapping was performed.

AiD-specific components, including public voice/stage/process components,
admin primitives and application patterns, remain outside the shared package.

## 13. AiD migration and compatibility considerations

AiD applications should migrate in bounded slices after the external package
contract is approved. A migration must preserve routes, data, workflows,
theme behavior and application-specific components.

For a real package dependency, replace the sibling workspace with the
approved private package version and run AiD build, lint, unit and integration
checks. Until then, the sibling checkout is the only verified integration
mechanism.

## 14. Independent application consumption

The package does not import or depend on AiD runtime packages or services.
An independent application needs:

- React and React DOM in the supported range
- The approved package version
- CSS/token/theme imports
- Its own theme and application behavior configuration

The packed-consumer test verifies that the package tarball and public imports
work in an isolated React 19 TypeScript project.

## 15. Remaining approvals and dependencies

Unresolved:

- Package owner and release permissions
- Registry and authentication
- React/TypeScript support policy
- Stable API policy
- Theme/mode approval
- Font and brand-asset licensing
- Accessibility target and test matrix
- Authorized external consumer
- Consumer migration rollback policy

Design and accessibility decisions are separate from this technical integration.

## 16. Validation performed

Design System:

- `npm test`: 28 component tests and 21 repository tests passed
- `npm run build`: library, catalogue and consumer typecheck passed
- `npm run test:package`: packed React 19 consumer smoke passed
- Theme/app-preview generator checks passed

AiD:

- `npm install`: sibling workspace linked successfully
- `npm run typecheck`: passed
- `npm run lint`: passed
- `npm run build`: Next.js compiled, TypeScript completed, static/dynamic
  routes generated and page optimization completed successfully

No design values or theme mappings were changed.
