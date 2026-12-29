# Design owner alignment and pilot authorization

Date: 2026-12-28

## 1. Executive summary

**Authorization status: pending.** This package asks the appropriate
authorities to review a limited primary-text and raised-surface pilot. It
does not authorize implementation, approve either mapping or approve a theme.
Named approvers, source revision, supported modes, accessibility standard and
consumer authorization are not established in the current evidence.

The candidate source text colour differs from both existing base-theme values.
The candidate surface colour matches both numerically, but its intended
page-versus-raised-surface meaning remains unresolved. Review each theme and
role independently; a matching name or colour is not semantic approval.

## 2. Purpose and context

Prepare a finite decision on whether and how to validate the two roles in
Carlsberg Group and Carlsberg AiD Modern. The current CSS implements both
roles, but the theme mappings remain legacy/unapproved. Group and Modern are
separate theme proposals; Figma `malty` must not be assumed to mean Modern.

**Status distinctions:**

| Status | Meaning here |
| --- | --- |
| Proposed | Candidate comparison or future activity; no permission or approval. |
| Technically verified | A specific observation supported by recorded source and context; not design approval. The existing extraction verifies local definitions in its stated default context only. |
| Owner approved | A named authorized owner records a specific decision, scope and evidence. No pilot mapping has that status here. |
| Implemented | A change exists in code. The current legacy roles are implemented; the proposed pilot changes are not. |
| Validated | Specified checks were performed with recorded results and scope. Pilot validation has not been performed. |

## 3. Evidence and source references

- [Foundations approval package](./FOUNDATIONS-APPROVAL-PACKAGE.md), especially
  A1–A2, O1–O2, O5–O7 and V1–V3/V5.
- [Malty reconciliation](./MALTY-3.0-FOUNDATIONS-RECONCILIATION.md), the
  [local variable inventory](./MALTY-3.0-LOCAL-VARIABLES.json) and
  [local style inventory](./MALTY-3.0-LOCAL-STYLES.json). The export records
  1,068 local variables and 69 local styles, not all linked collections.
- [Historical foundations audit](./MALTY-3-FOUNDATIONS-AUDIT.md): its failed
  MCP retrieval predates the later successful extraction.
- [Canonical tokens](../tokens.css),
  [component styles](../src/styles/components.css),
  [token governance](./TOKEN-ARCHITECTURE.md) and
  [component decisions](./COMPONENT-ARCHITECTURE.md#10-decision-and-approval-register).
- [Group proposal](../themes/carlsberg-group/THEME.md),
  [Modern proposal](../themes/aid-modern/THEME.md) and the existing
  [source-authority policy](../DESIGN_SYSTEM_ARCHITECTURE.md#formal-source-authority).

Figma evidence: file `364pOAA9SI9kB856FKhdHH`, [Carlsberg section
`4343:3042`](https://www.figma.com/design/364pOAA9SI9kB856FKhdHH/Malty-3.0?node-id=4343-3042).
The export has no pinned revision. Alias resolutions below use the specified
`themes` mode and defaults in other collections; they are not proof of a
specific component's effective value. Hex is rounded from exported RGB.

## 4. Proposed primary-text mapping

**Candidate only:** `themes/colors/foreground/default/primary`,
`VariableID:236:75444`, aliases `global/colors/black/800`,
`VariableID:2201:667`, resolving to `#132321` in both `carlsberg` and
`malty` modes. Compare with `--ds-role-text-primary`:

| Existing theme and mode | Current canonical mapping | Candidate comparison |
| --- | --- | --- |
| Group base/light | `var(--ds-palette-ink)` → `#0c1a14` | Different from `#132321`. Carlsberg is a source-mode candidate, not an approved Group assignment. |
| Modern base/light | `var(--ds-palette-ink)` → `#212833` | Different from `#132321`. The appropriate Modern source mode is unresolved; `malty` is comparison evidence only. |
| Modern dark | Explicit `#ffffff` | No verified Figma dark-mode counterpart; excluded unless separately scoped and approved. |

**Confidence:** high in recorded export values and CSS declarations; low in
cross-system semantic equivalence. Does Figma's default foreground represent
the same text on each intended component surface, in each selected mode?
**Required approval:** named design/brand authority per included theme, with
accessibility and engineering review; no substitution is authorized.

## 5. Proposed raised-surface mapping

**Candidate only:** `themes/colors/background/default/primary`,
`VariableID:236:75458`, aliases `global/colors/white/900`,
`VariableID:2349:40396`, resolving to `#ffffff` in both `carlsberg` and
`malty` modes. Compare with `--ds-role-surface-raised`:

| Existing theme and mode | Current canonical mapping | Candidate comparison |
| --- | --- | --- |
| Group base/light | `var(--ds-palette-surface)` → `#ffffff` | Numerical match only; source default-background versus raised-surface meaning is unresolved. |
| Modern base/light | `var(--ds-palette-surface)` → `#ffffff` | Numerical match only; Modern source-mode selection and role meaning remain unresolved. |
| Modern dark | Explicit `#212833` | No verified Figma dark-mode counterpart; excluded unless separately scoped and approved. |

**Confidence:** high in recorded values and CSS declarations; low in semantic
equivalence. Is this Figma background intended for raised cards, tables and
dialogs rather than the page canvas, and does it pair with the selected text
role? **Required approval:** named design/brand authority per included theme,
with accessibility and engineering review.

## 6. Pilot scope and exclusions

**In scope:** source and semantic mapping validation for these two roles;
theme compatibility; impact assessment of representative existing components;
validation in an authorized existing application if available; recorded
findings, risks and owner decisions.

**Out of scope:** full token migration, broad palette replacement, typography
migration, full accessibility certification, full theme approval, component
redesign, new components, production rollout and unrelated application
styling. Do not create a separate application. Preserve existing token names,
theme IDs, legacy aliases and component behavior unless a separate migration
is authorized.

## 7. Validation approach

1. **Technical source verification:** obtain an immutable Figma revision or
   owner-provided source snapshot; verify both variable IDs, modes, alias
   targets, linked collections and relevant node/component overrides. Record
   the source and effective context; the current unpinned export alone does
   not complete this gate.
2. **Design review:** a named design/brand authority determines each role's
   meaning, source mode and supported theme, or explicitly defers it. This
   decision is separate from extracting values.
3. **Impact and compatibility:** inspect existing uses, including Card,
   Table, Dialog and secondary Button; check primary text in fields and other
   affected contexts. Compare the selected themes and approved modes, scoped
   tokens, generated exports and legacy selectors without changing behavior.
4. **Accessibility:** agree the organization's applicable standard, target,
   environment and test matrix with its accessibility authority. Measure
   selected text/surface pairs and relevant contrast and interaction states,
   documenting methods, results and limits. A contrast result alone is not
   full accessibility certification.
5. **Consumer:** with owner permission, assess representative screens in an
   existing application and document baseline, selected theme, package/CSS
   integration, regression evidence and rollback. No consumer or owner
   authorization is currently recorded. If unavailable, record a specific
   exception and obtain the appropriate owner's approval; do not claim
   consumer validation or external-release readiness.
6. **Decision and handoff:** record evidence, differences, exceptions,
   approvers and a finite next scope. Any implementation starts only after
   its separate authorization and prerequisites below.

## 8. Risks and dependencies

- The unpinned source and unresolved linked collections or node overrides may
  change effective values. Confirm before approving a source mapping.
- `--ds-role-text-primary` is used on more than raised surfaces, including
  fields and subtle surfaces; checking the proposed pair alone is insufficient.
- Existing Modern dark overrides do not establish an approved Figma mode.
- An unapproved accessibility target or unavailable consumer limits evidence.
  An exception records a limitation; it does not certify accessibility or
  authorize external release.
- Changing shared roles can affect multiple components and existing CSS
  consumers; preserve compatibility and require a rollback plan.

## 9. Owner decision register

All decisions are **pending**. Authority roles are to be assigned; no named
owner or approval is inferred. `S` means section in this document.

| ID / decision | Evidence and recommendation | Authority / required approval | Dependency | If approved / if deferred |
| --- | --- | --- | --- | --- |
| P1 Source authority and snapshot | Existing property-scoped policy, S3; use Malty within that policy and pin selected evidence. | Design/brand governance; source-scope approval. | Revision/snapshot and linked evidence, S7.1. | Use the recorded source for review / keep mapping unverified. |
| P2 Source modes | S4–S5; select independently for each theme; do not equate `malty` with Modern. | Design/brand authority; mode and theme-scope approval. | P1 and effective contexts. | Review only selected combinations / exclude unresolved theme or mode. |
| P3 Primary text semantics | S4; review Figma foreground against local text role and all affected pair contexts. | Design/brand approval, with accessibility and engineering review. | P1–P2, S7.1–7.2. | Permit the approved mapping into the separately authorized scope / retain current unapproved value and exclude it. |
| P4 Raised-surface semantics | S5; determine page versus raised-surface use even where values match. | Design/brand approval, with accessibility and engineering review. | P1–P2, S7.1–7.2. | Permit the approved mapping into the separately authorized scope / retain current value as unapproved. |
| P5 Group compatibility | S4–S8; assess Group base against its selected source and representative components. | Group design/brand authority and engineering compatibility approval. | P2–P4 and scoped impact evidence. | Include approved Group scope / exclude Group changes. |
| P6 Modern compatibility | S4–S8; assess Modern independently; keep dark out unless separately approved. | Modern design authority and engineering compatibility approval. | P2–P4 and scoped impact evidence. | Include approved Modern scope / exclude Modern changes. |
| P7 Accessibility standard | S7.4; agree target, environments and evidence before checks. | Organization's accessibility/product authority; standard and test-plan approval. | Named authority and selected scope. | Execute and report checks / document limitation; no conformance or release claim. |
| P8 Consumer/application | S7.5; use an authorized existing application, or request a bounded exception if unavailable. | Consumer owner plus product/engineering authority; access or exception approval. | Selected scope and available consumer. | Test agreed application / record limitation and obtain exception approval before pilot closure. |
| P9 Implementation permission | S6–S7; separately authorize only approved role/theme changes and minimal regression checks. | Named design/brand and engineering/product authorities; explicit implementation authorization. | P1–P4 for included roles, P5/P6 as applicable, agreed P7 plan, compatibility/rollback plan. P8 approval or exception is required for pilot closure; consumer validation remains a release gate. | Begin the explicitly bounded implementation / remain read-only; no token changes. |

Record each final decision with named approver, date, scope, source revision,
evidence, rationale, affected themes and consumers, and any exception.
Deferral is not approval; selecting a source mode does not authorize code.

## 10. Pilot acceptance criteria

For **each included theme and role**, record the evidence and decision:

- [ ] Selected source variable, alias, mode, effective context and revision or
      immutable source snapshot are traceable.
- [ ] Proposed mappings and representative component impacts are reviewed;
      semantic assignments are approved or explicitly deferred.
- [ ] Theme compatibility is assessed, with excluded modes identified.
- [ ] Accessibility checks against the agreed standard are performed with
      results, or the unavailable checks and limitations are documented.
      No compliance claim is made without sufficient evidence.
- [ ] Authorized consumer validation is complete, **or** an explicit,
      scoped exception is approved by the appropriate authority; no
      unperformed validation is reported as passed.
- [ ] Differences, risks, exceptions and named owner decisions are recorded.
- [ ] Any subsequent implementation scope is finite and separately authorized;
      deferred roles and themes remain unchanged.

Pilot completion with deferred mappings or documented accessibility
limitations is a bounded assessment outcome, not full theme approval or
production readiness. Accessibility and consumer checks remain required where
the organization's release policy requires them.

## 11. Authorization options

1. **Authorize read-only validation only:** specify themes, modes, owners and
   source access; no code or consumer changes are implied.
2. **Authorize a bounded implementation later:** after P9 prerequisites,
   record exact approved role/theme pairs, tests, consumer conditions and
   rollback; release remains a separate decision.
3. **Defer or reject:** record reasons and retain the existing unapproved
   mappings. These options are proposals, not selections made here.

## 12. Recommended next action

Assign design/brand, accessibility, engineering and consumer authorities.
Ask them to select option 1, narrow the included themes, and arrange a pinned
source plus effective-context review. Return P1–P9 decisions with evidence
before requesting any implementation authorization.

## 13. Explicit approval status and limitations

No pilot, mapping, exception, consumer use or implementation is approved by
this document. Source extraction is partial and revision-unpinned; Figma
default-context values may not equal effective values in a real component.
No new accessibility, contrast, consumer or browser validation was
performed. Full token, theme and production approval remains outside scope.
