# Carlsberg AiD Design System

A browser-based catalogue for a shared design-token foundation and two official
theme proposals: **Carlsberg Group** and **Carlsberg AiD Modern**. Historical
themes and Connected Worker / Portfolio Hub application previews remain
available for compatibility and comparison. Source values are not automatically
approved design decisions; consult the token status and source register.

For local tarball installation, package imports, theme selection and concise
AI-agent instructions, use the packaged [standalone consumer guide](./docs/STANDALONE-CONSUMER.md).
The package is private and is not published to a registry.

## Run locally

Install dependencies once with `npm install`, then use:

```sh
npm run dev
npm run typecheck
npm run build
npm test
npm run test:package
```

The catalogue is served at `/` and `/design-system` by the same Vite app. The
original static HTML structure and navigation remain in `index.html`. Preview
mounts render the actual library exports: Button, Input, Search, Select, Badge,
Card, Dialog, Table and the seven application-level patterns.

## Official theme token exports

| Theme proposal | Generated file | Canonical attribute | Mode in current implementation |
| --- | --- | --- | --- |
| Carlsberg Group | [`carlsberg-group.css`](./themes/carlsberg-group.css) | `data-theme="carlsberg-group"` | Light compatibility mapping |
| Carlsberg AiD Modern | [`aid-modern.css`](./themes/aid-modern.css) | `data-theme="aid-modern"` | Existing light/dark compatibility mapping |

These are source-backed proposals, not approved final theme values. Existing
Carlsberg Group and AiD colors are retained as **legacy/unapproved compatibility
values** until their mappings are verified against Malty 3.0 and approved.
CSS custom properties beginning `--ds-status-*` expose candidate status
metadata only; they are not visual values.

## Catalogue structure and status

The catalogue uses one information hierarchy for **Foundations**, **Components**,
**Patterns**, and **Adoption and sources**. Its current section anchors are the
stable entry IDs; status and example-type metadata distinguish proposed
specimens from bounded demonstrations. The [catalogue architecture](./docs/CATALOGUE-ARCHITECTURE.md)
defines the lifecycle labels, source-traceability rules, theme comparison
approach, current coverage gaps and guidance for AI coding agents.
The [AI Design System Guidelines](./docs/AI-DESIGN-SYSTEM-GUIDELINES.md)
provide the practical workflow for applying these proposals in consuming
applications.
The React + TypeScript library follows the
[Component Library Architecture](./docs/COMPONENT-LIBRARY-ARCHITECTURE.md).
It implements eight bounded primitives and seven lightweight compositions,
with a Vite library/catalogue build, public exports and declarations,
consumer-type examples, component/repository tests and generated-theme checks.
The repository implementation is validated only within that stated scope; it
is not a fully approved production design system. External consumer integration,
package publication, design approval and full accessibility/contrast
validation remain pending. The patterns are
`PageHeader`, `KpiPanel`, `FilterBar`, `FormLayout`, `DataTablePattern`,
`ConfirmationDialog` and `EmptyState`.

The catalogue remains an illustrative reference with live mounts for the
implemented library entries; it is not itself a production component library.
“Implemented & validated” applies only to explicitly listed checks and does
not imply design approval, accessibility conformance, contrast compliance or
production readiness.
The Foundations and core Components sections include source-traceable specimens
for both official theme proposals. Their presence does not imply that the
specimens are production components or that the proposed values are approved.
For source-backed entry details, use the [Carlsberg Group theme proposal](./themes/carlsberg-group/THEME.md),
[AiD Modern theme proposal](./themes/aid-modern/THEME.md), [shared component contract](./docs/COMPONENT-ARCHITECTURE.md)
and [token architecture](./docs/TOKEN-ARCHITECTURE.md).

## Application-level patterns

The patterns compose exported primitives without taking ownership of
application data or business rules. Search and filter values, form validation
and submission, confirmation behavior, and data-table actions remain controlled
by the consuming application.

```tsx
import {
  Badge,
  DataTablePattern,
  FilterBar,
  PageHeader,
  Search,
  Select,
  type TableColumn,
} from "carlsberg-aid-design-system";

type Initiative = { id: string; name: string; status: "success" | "warning" };

const columns: readonly TableColumn<Initiative>[] = [
  { key: "name", header: "Initiative", render: (row) => row.name },
  {
    key: "status",
    header: "Status",
    render: (row) => <Badge variant={row.status}>{row.status}</Badge>,
  },
];

function InitiativeList({ rows }: { rows: readonly Initiative[] }) {
  return (
    <>
      <PageHeader title="Initiatives" description="Review current work." />
      <FilterBar
        search={<Search aria-label="Search initiatives" />}
        filters={<Select label="Category" options={[]} />}
      />
      <DataTablePattern columns={columns} rows={rows} getRowKey={(row) => row.id} />
    </>
  );
}
```

`KpiPanel` composes `Card` and optional `Badge` status content. `FormLayout`
provides native form structure without form state or validation. `ConfirmationDialog`
wraps the controlled `Dialog`; the caller changes its `open` prop in response to
the callbacks. `EmptyState` provides optional actions and visuals without a
mandatory icon dependency. See the
[component architecture](./docs/COMPONENT-ARCHITECTURE.md#77-application-level-patterns)
for the bounded contracts and deferred behaviors.

The package declares React and React DOM as peer dependencies (`>=18 <20`).
The checked-in setup uses React 19; compatibility smoke tests cover React
18.3.1 and 19.2.0, not every release in that range. Build declarations and run
the complete local checks with:

```sh
npm run build
npm test
node scripts/generate-theme-tokens.cjs --check
node scripts/generate-app-theme-previews.cjs --check
```

Build the catalogue locally with `npm run dev`, then open `/` or
`/design-system`. The catalogue selects either Carlsberg Group or Carlsberg AiD
Modern; theme selection changes token-backed styling, not component behavior.

```html
<html data-theme="aid-modern" data-mode="light">
  <head><link rel="stylesheet" href="aid-modern.css"></head>
  <body>
    <button style="background:var(--ds-role-action-primary-background);
                   color:var(--ds-role-action-primary-foreground)">
      Continue
    </button>
  </body>
</html>
```

`tokens.css` at the repository root is the canonical editable source; there is
no `themes/tokens.css`. It is also exported as `carlsberg-aid-design-system/tokens.css`.
The official proposal styles are available at:

```ts
import "carlsberg-aid-design-system/tokens.css";
import "carlsberg-aid-design-system/themes/aid-modern.css";
import "carlsberg-aid-design-system/styles.css";

document.documentElement.dataset.theme = "aid-modern";
```

Use `themes/carlsberg-group.css` for the Carlsberg Group proposal instead.
Theme CSS sets tokens only; choose one of the two official theme IDs on the
document or a scoped container. Theme selection changes styling, not component
behavior. Existing theme CSS and token values retain their current approval
and evidence status.

The component package exports the following components and their prop types:

```tsx
import {
  Badge,
  Button,
  Card,
  Dialog,
  Input,
  Search,
  Select,
  Table,
} from "carlsberg-aid-design-system";

<Button variant="secondary" type="button">Cancel</Button>
<Input label="Project name" required helperText="Use a short name." />
<Search aria-label="Search initiatives" placeholder="Search by name" />
<Select label="Category" options={[{ value: "data", label: "Data" }]} />
<Badge variant="success">On track</Badge>
<Card><h2>Initiative summary</h2></Card>
<Table columns={columns} rows={rows} getRowKey={(row) => row.id} />
<Dialog open={open} title="Review action" onClose={close}>
  Review details
</Dialog>
```

The package is private and version `0.1.0` to prevent accidental publication
while the package name, registry and API policy remain unresolved. React and
React DOM are peer dependencies (`>=18 <20`). The checked-in development setup
uses React 19.2.0; the built package was smoke-tested with React 18.3.1 and
19.2.0. This bounded verification does not cover every version in the peer
range.

## Package verification

Run the packed-consumer smoke test with:

```sh
npm run test:package
```

The check builds the library, creates a temporary consumer project, installs
the generated npm tarball with React 19.2.0, imports the public component
and pattern exports, and type-checks the import. It does not publish or
create a production release.

The canonical token file layers:

1. Shared `--ds-foundation-*` candidates.
2. Theme-specific `--ds-palette-*` values.
3. Semantic `--ds-role-*` mappings.
4. Existing `--ds-*` aliases for compatibility.

Theme-specific optional extensions (chart/domain tags and display/shadow
recipes) are not automatically shared component contracts. The
[canonical token architecture](./docs/TOKEN-ARCHITECTURE.md) documents source
authority, exact token status, mappings, conflicts, migration and guidance for
AI coding agents. The [shared component architecture](./docs/COMPONENT-ARCHITECTURE.md)
defines the proposed cross-theme behavior, anatomy, accessibility and token
contract. Button, Input, Search, Select, Badge, Card, Dialog and Table have
bounded React implementations, as do the seven compositions listed below.
Their styles and token mappings remain proposals, not approved design values.
The info badge uses neutral tokens
because no information semantic role exists; Card elevation remains pending.
See the [Group proposal](./themes/carlsberg-group/THEME.md) and
[AiD Modern proposal](./themes/aid-modern/THEME.md) for detailed evidence.

Montserrat is the required family, but the CSS font stack does not bundle font
files or establish licensing, numeric weights or glyph coverage. Provide
approved fonts through the consuming application's licensed hosting strategy.

## Legacy exports

| Compatibility theme | File | Supported legacy attribute |
| --- | --- | --- |
| Carlsberg AiD system | [`aid.css`](./themes/aid.css) | `data-theme="aid"` |
| Malty Global | [`malty.css`](./themes/malty.css) | `data-theme="malty"` |
| Carlsberg Global | [`carlsberg-global.css`](./themes/carlsberg-global.css) | `data-theme="carlsberg-global"`; aliases `carlsberg` and `carlsberg-group` |

The legacy AiD export also responds to `aid-modern`; the Group export also
responds to `carlsberg-group`, `carlsberg-global` and `carlsberg`. Existing
files and selectors are preserved. A future alias removal requires a separate
compatibility decision. The standalone exports include shared tokens; use
[`tokens.css`](./tokens.css) when one stylesheet must support both official and
legacy identifiers.

## Maintain token files

Edit [`tokens.css`](./tokens.css), then run:

```sh
node scripts/generate-theme-tokens.cjs
node scripts/generate-theme-tokens.cjs --check
node --test tests/*.test.cjs
```

Generated files must not be hand-edited. The generator produces the two
official exports plus the three preserved legacy exports.

## Application theme previews

The catalogue continues to preview Connected Worker and Portfolio Hub from
[`connected-worker.css`](./themes/connected-worker.css) and
[`portfolio-hub.css`](./themes/portfolio-hub.css). These are application
stylesheets requiring Tailwind compilation, not standalone theme exports.
[`app-theme-previews.css`](./app-theme-previews.css) is generated by a separate
adapter that maps application variables to existing catalogue specimens; it
does not reproduce all application components.

After editing either application stylesheet, run and verify:

```sh
node scripts/generate-app-theme-previews.cjs
node scripts/generate-app-theme-previews.cjs --check
```

The catalogue adds official theme options/downloads while retaining legacy and
application-reference options. Its preview selector does not change any other
application. The explicit token/theme CSS exports remain separate from the
component entry point; importing only those CSS files does not install
components or a runtime theme selector.

## Source and validation limits

- Malty 3.0 owns current shared foundations and all current color values.
  Exact Figma variable values remain to be verified; existing hex values are
  not proof of Malty 3.0 conformance.
- The Carlsberg Digital Style Guide/UI Kit supplies conditional non-colour
  candidates; its older colors are not used as current palette authority.
- Group and AiD Modern each have source-backed proposals and token status
  markers. M3 mappings, semantic pairs and design/accessibility approvals remain
  pending.
- Theme previews and tests validate token generation/contract integrity, not
  color contrast, full browser behavior, font rendering or accessibility
  conformance. Validate these in consuming applications before production use.
