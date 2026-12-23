const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const attribute = (markup, name) =>
  markup.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1];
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

  assert.ok(sections.length > 0);
  assert.ok(ids.every(Boolean), "Every catalogue section has a stable anchor ID");
  assert.equal(new Set(ids).size, ids.length, "Catalogue section IDs are unique");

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
  const sectionIds = new Set(
    [...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(([, id]) => id),
  );
  const navigation = html.match(/<nav aria-label="Sections">([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(navigation, "Section navigation exists");

  for (const [, target] of navigation.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(sectionIds.has(target), `Navigation target #${target} exists`);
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
