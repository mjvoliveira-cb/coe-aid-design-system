const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const attribute = (markup, name) =>
  markup.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1];
const catalogueEntries = (html) => {
  const entries = [];
  const openings = /<(article|section|div)\b(?=[^>]*\bdata-catalogue-entry=)[^>]*>/g;

  for (const match of html.matchAll(openings)) {
    const [opening, tagName] = match;
    const remaining = html.slice(match.index);
    const tags = new RegExp(`<\\/?${tagName}\\b[^>]*>`, "g");
    let depth = 0;
    let end;

    for (const tag of remaining.matchAll(tags)) {
      depth += tag[0].startsWith("</") ? -1 : 1;
      if (depth === 0) {
        end = match.index + tag.index + tag[0].length;
        break;
      }
    }

    assert.ok(end, `${opening} has a closing ${tagName} tag`);
    entries.push(html.slice(match.index, end));
  }

  return entries;
};
const statusLabels = {
  "implemented-validated": "Implemented &amp; validated",
  proposed: "Proposed",
  pending: "Pending",
};
const exampleTypes = new Set([
  "static-specimen",
  "interactive-demo",
  "component-pattern",
  "implemented-component",
  "documentation",
]);

test("catalogue sections have stable IDs, lifecycle status and example metadata", () => {
  const html = read("index.html");
  const sections = [...html.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/g)]
    .map(([markup]) => markup);
  const ids = sections.map((markup) => attribute(markup, "id"));
  const allIds = [...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);

  assert.ok(sections.length > 0);
  assert.ok(ids.every(Boolean), "Every catalogue section has a stable anchor ID");
  assert.equal(new Set(ids).size, ids.length, "Catalogue section IDs are unique");
  assert.equal(new Set(allIds).size, allIds.length, "All document IDs are unique");

  for (const section of sections) {
    const id = attribute(section, "id");
    const status = attribute(section, "data-catalogue-status");
    const exampleType = attribute(section, "data-example-type");
    assert.ok(statusLabels[status], `${id} has a recognized status`);
    assert.ok(exampleTypes.has(exampleType), `${id} has a recognized example type`);
    assert.ok(attribute(section, "data-theme-scope"), `${id} declares its theme scope`);
    assert.match(
      section,
      new RegExp(`<span class="catalogue-status" data-status="${status}">${statusLabels[status]}<\\/span>`),
      `${id} visibly repeats its machine-readable status`,
    );
  }
});

test("catalogue navigation links resolve to sections or the architecture guide", () => {
  const html = read("index.html");
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id));
  const navigation = html.match(/<nav aria-label="Sections">([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(navigation, "Section navigation exists");

  for (const [, target] of navigation.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.has(target), `Navigation target #${target} exists`);
  }
  assert.match(navigation, /href="docs\/CATALOGUE-ARCHITECTURE\.md"/);
  assert.ok(fs.existsSync(path.join(root, "docs/CATALOGUE-ARCHITECTURE.md")));
});

test("both official themes remain selectable and the controller switches the root theme", () => {
  const html = read("index.html");
  const controller = read("main.js");
  for (const theme of ["carlsberg-group", "aid-modern"]) {
    assert.match(html, new RegExp(`<option value="${theme}">`));
  }
  assert.match(html, /data-catalogue-id="theme-selector" data-catalogue-status="implemented-validated"/);
  assert.match(html, /value="aid" selected/);
  assert.match(html, /data-theme="aid-modern"/);
  assert.match(controller, /document\.documentElement\.dataset\.theme = selector\.value/);
  assert.ok(controller.includes('document.querySelectorAll("[data-mode]")'));
});

test("catalogue marks examples as specimens rather than validated production components", () => {
  const html = read("index.html");
  const architecture = read("docs/CATALOGUE-ARCHITECTURE.md");
  assert.match(html, /Static visual specimen/);
  assert.match(html, /no application actions/);
  assert.match(architecture, /production component library is present/);
  assert.doesNotMatch(html, /data-example-type="implemented-component"/);
});

test("catalogue architecture links existing authoritative specifications", () => {
  const html = read("index.html");
  const architecture = read("docs/CATALOGUE-ARCHITECTURE.md");
  for (const file of [
    "docs/COMPONENT-ARCHITECTURE.md",
    "docs/TOKEN-ARCHITECTURE.md",
    "themes/carlsberg-group/THEME.md",
    "themes/aid-modern/THEME.md",
  ]) {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} exists`);
  }
  assert.match(architecture, /\]\(\.\/COMPONENT-ARCHITECTURE\.md\)/);
  assert.match(architecture, /\]\(\.\/TOKEN-ARCHITECTURE\.md\)/);
  const sources = html.match(/<section id="sources"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(sources, "Source entry exists");
  for (const file of [
    "themes/carlsberg-group/THEME.md",
    "themes/aid-modern/THEME.md",
    "docs/COMPONENT-ARCHITECTURE.md",
    "docs/TOKEN-ARCHITECTURE.md",
    "docs/CATALOGUE-ARCHITECTURE.md",
  ]) {
    assert.ok(sources.includes(`href="${file}"`), `${file} is linked from Sources`);
  }
});

test("foundation specimens compare both official proposals and identify source-backed candidates", () => {
  const html = read("index.html");
  const colour = html.match(/<section id="colour"[^>]*>[\s\S]*?<\/section>/)?.[0];
  const typography = html.match(/<section id="type"[^>]*>[\s\S]*?<\/section>/)?.[0];
  const spacing = html.match(/<section id="space"[^>]*>[\s\S]*?<\/section>/)?.[0];
  const layout = html.match(/<section id="layout"[^>]*>[\s\S]*?<\/section>/)?.[0];

  assert.ok(colour?.includes('data-theme="carlsberg-group"'));
  assert.ok(colour?.includes('data-theme="aid-modern"'));
  for (const role of [
    "--ds-role-page-background",
    "--ds-role-surface-raised",
    "--ds-role-action-primary-background",
    "--ds-role-field-background",
    "--ds-role-popup-background",
    "--ds-role-success-background",
  ]) {
    assert.ok(colour.includes(role), `${role} is represented in the comparison`);
  }
  assert.match(typography, /Montserrat/);
  assert.match(typography, /72px\/64px/);
  assert.match(typography, /28px\/32px/);
  assert.match(spacing, /Guide p\. 11/);
  assert.match(spacing, /32\/40\/48\/56px/);
  assert.match(spacing, /48\/56\/64px/);
  assert.match(layout, /760px CSS rule/);
  assert.match(layout, /not a design-system breakpoint/);
  assert.match(layout, /data-catalogue-status="pending"/);
});

test("core component entries include lifecycle, theme, token and source guidance", () => {
  const html = read("index.html");
  const entries = catalogueEntries(html);
  const expected = [
    "button",
    "text-input",
    "search-field",
    "select",
    "select-control",
    "card",
    "navigation",
    "dialog",
    "dialog-pattern",
    "status-badge",
    "data-table",
  ];
  const names = entries.map((markup) => attribute(markup, "data-catalogue-entry"));

  for (const name of expected) {
    assert.ok(names.includes(name), `${name} has a catalogue entry`);
  }
  for (const entry of entries) {
    const id = attribute(entry, "id");
    const status = attribute(entry, "data-catalogue-status");
    assert.ok(id, "Every component entry has a stable ID");
    assert.equal(status, "proposed", `${id} remains a proposal`);
    assert.ok(attribute(entry, "data-example-type"), `${id} identifies its example type`);
    assert.equal(attribute(entry, "data-theme-scope"), "selected-theme", `${id} uses the selected theme`);
    assert.ok(attribute(entry, "data-source-refs"), `${id} records its source references`);
    assert.match(entry, /<span class="catalogue-status" data-status="proposed">Proposed<\/span>/, `${id} visibly says Proposed`);
    assert.match(entry, /docs\/COMPONENT-ARCHITECTURE\.md/, `${id} links the shared component contract`);
    assert.match(entry, /docs\/TOKEN-ARCHITECTURE\.md/, `${id} links token guidance`);
    assert.match(entry, /themes\/carlsberg-group\/THEME\.md/, `${id} links the Group proposal`);
    assert.match(entry, /themes\/aid-modern\/THEME\.md/, `${id} links the Modern proposal`);
    assert.match(entry, /Accessibility|accessibility/, `${id} states accessibility guidance`);
    assert.match(entry, /Validation|validation/, `${id} states validation limits`);
  }
});

test("select and dialog specimens use themed roles and retain bounded native behavior", () => {
  const html = read("index.html");
  const css = read("styles.css");
  const controller = read("main.js");
  assert.match(html, /id="example-select"/);
  assert.match(html, /id="example-dialog" aria-labelledby="example-dialog-title"/);
  assert.match(html, /data-dialog-open="example-dialog"/);
  assert.match(css, /select, input:not\(\[type="checkbox"\]\), textarea[^}]*background: var\(--ds-role-field-background\)/);
  assert.match(css, /select option[^}]*background: var\(--ds-role-popup-background\)/);
  assert.match(css, /dialog[^}]*background: var\(--ds-role-surface-raised\)/);
  assert.match(controller, /target\.showModal\(\)/);
  assert.match(html, /<form method="dialog">/);
});

test("all local catalogue links resolve and responsive examples are bounded to existing catalogue rules", () => {
  const html = read("index.html");
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id));
  const links = [...html.matchAll(/\bhref="([^"]+)"/g)].map(([, href]) => href);
  const css = read("styles.css");

  for (const href of links) {
    if (href.startsWith("#")) {
      assert.ok(ids.has(href.slice(1)), `Anchor ${href} resolves`);
    } else if (!/^[a-z][a-z\d+.-]*:/i.test(href)) {
      assert.ok(fs.existsSync(path.join(root, href)), `Local link ${href} resolves`);
    }
  }
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?\.grid-demo \{ grid-template-columns: repeat\(4/);
  assert.match(html, /catalogue.*breakpoint only/i);
});
