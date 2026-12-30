# Standalone consumer and AI agent guide

The private `carlsberg-aid-design-system` React package provides shared
components, patterns, CSS tokens and two theme proposals. It has no dependency
on the AiD repository or its runtime. The catalogue is a separate development
showcase, not an application dependency.

## Install a local artifact

There is no approved registry or published release yet. To build a local
artifact from a checkout, run `npm ci`, `npm run build:library`, then
`npm pack`. Install the resulting `carlsberg-aid-design-system-0.1.0.tgz`
in the consuming React application with `npm install /path/to/the.tgz`.
The consumer must also provide React and React DOM `>=18 <20`. The package
exports ESM and TypeScript declarations. A production registry, access policy,
package owner and release process remain to be decided.

## Apply a theme and use components

```tsx
import { Button, Card, PageHeader } from "carlsberg-aid-design-system";
import "carlsberg-aid-design-system/tokens.css";
import "carlsberg-aid-design-system/themes/carlsberg-group.css";
import "carlsberg-aid-design-system/styles.css";

export function Example() {
  return (
    <main>
      <PageHeader title="Initiatives" description="Review current work." />
      <Card><p>Ready to begin?</p><Button type="button">Continue</Button></Card>
    </main>
  );
}
```

Set `data-theme="carlsberg-group"` on the document or a containing element.
Alternatively import `themes/aid-modern.css` through the package and select
`data-theme="aid-modern"`. Modern's existing `data-mode="dark"` is a
compatibility implementation; official dark-mode support is pending. Group
currently has a light mapping. Use one theme consistently within a given
application context; theme selection does not configure persistence.

Use semantic `--ds-role-*` variables for application styling and
`--ds-space-*` for existing spacing; `--ds-palette-*` values are theme
primitives, not component shortcuts. For example, a consumer surface can use
`background: var(--ds-role-surface-raised)` and
`color: var(--ds-role-text-primary)`. Provide any licensed Montserrat assets
separately; the package provides a fallback stack but no font files.

Public components: `Badge`, `Button`, `Card`, `Dialog`, `Input`, `Search`,
`Select`, `Table`. Public patterns: `ConfirmationDialog`, `DataTablePattern`,
`EmptyState`, `FilterBar`, `FormLayout`, `KpiPanel`, `PageHeader`. Their
corresponding exported prop types are available from the same package entry.
The application owns routing, data, validation and action handlers.

## Guidance for coding agents

1. Inspect the consumer's existing architecture and requirements; choose its
   assigned theme. Do not invent another theme or duplicate shared components.
2. Import existing public components, patterns and styles; prefer semantic
   tokens instead of hard-coded palette values. Do not treat static catalogue
   specimens as exported components.
3. Keep labels and accessible names, keyboard operation and visible focus;
   verify dialog focus and dismissal in the actual consumer. Test narrow
   layouts, zoom and relevant states without treating sample breakpoints as
   approved shared tokens.
4. Run the consumer's type, test, lint and build commands where available,
   and inspect the actual rendered result. Report gaps and assumptions.

Theme mappings and visual recipes remain proposals or legacy/unapproved
compatibility values. A successful build, demonstration or automated check
does not establish design approval, accessibility or contrast compliance.
Font licensing, approved modes, supported browser/assistive-technology matrix,
source revision and production release authority remain unresolved.

## Development and versioning

In the Design System checkout, run `npm run dev` to inspect the catalogue;
`npm test`, `npm run typecheck`, `npm run build` and `npm run test:package`
exercise repository tests, builds and a temporary packed consumer. There is
no configured lint script. The package is private at `0.1.0`; its proposed
semantic-versioning and compatibility rules are not a stable-release promise.
Breaking API, CSS, token or theme changes require migration guidance and
appropriate approvals before release.
