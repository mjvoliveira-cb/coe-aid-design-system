# Step 17C: Standalone AI-coded application adoption test

Date: 2026-12-30

Result: **PASS WITH ISSUES**

## Objective and result

Test whether an AI coding agent can use the existing Design System package to
build and render a small standalone React application without the AiD
repository or runtime. The test succeeded for one local package artifact and
one browser environment. It does not establish production readiness,
accessibility conformance, approved theme values, or published distribution.

## Consumer and agent

A separate general-purpose coding subagent, launched through this Copilot SDK
session, created the consumer. It reported reading the repository's [README](../README.md),
[AI guidelines](./AI-DESIGN-SYSTEM-GUIDELINES.md), [packaging guidance](./LIBRARY-PACKAGING-AND-AID-INTEGRATION.md),
component and theme sources before implementation. The task gave the agent the
Design System repository path; this tests guided discovery, not discovery from
an unknown package name or an installed package alone.

The temporary consumer is a Vite, React 19.2.0 and TypeScript application
outside both repositories. Its single page has a title, description, primary
action, supporting cards and responsive layout. The button reveals a short
getting-started list. No other component library was added.

## Package, components and theme

The agent packed the existing local `carlsberg-aid-design-system@0.1.0` build
and installed that tarball as a `file:` dependency. It did not copy component
source or use `@factory/ui`. This is a local artifact test, not a registry
installation. The tarball SHA-256 is
`6c5a6fcf3d1f76de5659a7e5b77a75c24ab22ccc80f8bc6238524454619ac55c`.

- Public components/pattern: `Button`, `Card`, `PageHeader`.
- CSS subpaths: `tokens.css`, `themes/carlsberg-group.css`, `styles.css`.
- Initial experience: `data-theme="carlsberg-group"` and `data-mode="light"`.
- Consumer layout uses existing semantic colour, font, spacing and content-width
  tokens. Its responsive grid calculation is consumer-specific, not an
  approved Design System breakpoint.
- The package's existing Group mappings remain legacy/unapproved; no design
  decision is implied by rendering them.

Inspection of the consumer manifest, source, lockfile and production dependency
tree found no AiD repository path, `@factory/ui`, or AiD runtime dependency.
Creating the local tarball did require the Design System checkout; dependency
installation used npm and its registry/cache. Published distribution and
access from a clean external environment remain unverified.

## Validation and browser evidence

| Check | Result and scope |
| --- | --- |
| Dependency installation | Passed in the temporary consumer, including the local tarball; `npm ls` confirmed package and peers. |
| TypeScript | `npm run typecheck` passed; the consumer enables `skipLibCheck`. |
| Lint | Not run: the temporary app has no lint configuration or script. |
| Production build | `npm run build` passed with Vite 8.4.6; emitted JS and CSS. |
| Runtime | The built app was served with `npm exec -- vite preview` and returned HTTP 200. Its temporary server was stopped after testing. |
| Browser | The page rendered its title, action and two information sections. Clicking the action revealed the list and set `aria-expanded="true"`; no page errors were observed during this check. |
| Theme and styles | Browser inspection showed Group/light attributes; the primary background token `#00321e` resolved to `rgb(0, 50, 30)` on the button and the cards rendered white. |
| Responsive | At actual reported viewport widths of 1024 and 300 CSS pixels, the information grid changed from two visible columns to one, with document scroll width equal to viewport width. This is a bounded smoke check, not a full responsive or accessibility assessment. |

The browser captured wide and narrow screenshots as `browser-wide.png` and
`browser-narrow.png` in the temporary consumer directory. No screen-reader,
contrast, complete keyboard, cross-browser or approved-standard assessment was
performed.

## Issues and limitations

1. The package is private and no approved registry or publication path was
   tested. An independently installed production version is not yet proven.
2. The tarball contains the README but not `docs/`, although the README links
   to detailed consumer and AI guidance there. This agent had access to the
   source checkout; a package-only agent would need separately accessible,
   versioned guidance.
3. There is no configured consumer lint script. The first attempt to use
   `npm run preview` failed because no preview script exists; direct Vite
   preview served the built output successfully.
4. The local font stack falls back when Montserrat is not supplied. Font
   delivery and licensing remain separate decisions.
5. The tarball used an existing local library build, not a newly published
   artifact or a clean source-to-package reproducibility test.

## Temporary files and repository boundaries

All consumer files and evidence are under
`/Users/mjoaooliveira/.copilot/session-state/928d0a10-daaf-4ed2-9023-fb40e0e3bc29/files/step-17c-consumer/`:
`package.json`, `package-lock.json`, `tsconfig.json`, `index.html`,
`src/main.tsx`, `src/styles.css`, the package tarball, two screenshots, and the
generated `node_modules/`, `.npm-cache/`, `.tmp/` and `dist/` directories.
They are temporary, isolated and removable as a single named directory.

The Design System branch was `feature/component-library-architecture` at
`c9636b687cc439ee074a4867d38f3a6b68b0a488`. No canonical components, tokens
or themes were changed. AiD was not modified; its pre-existing untracked
Step 17B report remained untouched.

## Recommendation for Step 18

Proceed to bounded end-to-end validation with the demonstrated local artifact.
Before claiming independent release readiness, verify an approved versioned
distribution and agent-accessible guidance, and obtain the outstanding theme,
accessibility and consumer approvals. Repeat the relevant checks in an
authorized real consumer and agreed browser/accessibility matrix.
