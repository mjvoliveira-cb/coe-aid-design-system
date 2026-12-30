const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const { JSDOM } = require("jsdom");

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

test("catalogue mounts the public components with bounded implementation metadata", () => {
  const html = read("index.html");
  const entry = read("src/catalogue/main.tsx");
  const publicApi = read("src/index.ts");
  assert.match(html, /src="\/src\/catalogue\/main\.tsx"/);
  for (const preview of [
    "button-library-preview",
    "input-library-preview",
    "search-input-library-preview",
    "select-library-preview",
    "card-library-preview",
    "badge-library-preview",
    "foundation-badge-preview",
    "project-update-badge-preview",
    "table-library-preview",
    "dialog-library-preview",
  ]) {
    assert.match(html, new RegExp(`id="${preview}"`), `${preview} is registered in the catalogue`);
  }
  for (const entryId of [
    "button-entry",
    "text-input-entry",
    "search-field-entry",
    "select-entry",
    "card-entry",
    "badge-entry",
    "table-entry",
    "dialog-entry",
  ]) {
    const entryMarkup = html.match(new RegExp(`<article\\b[^>]*id="${entryId}"[^>]*>`))?.[0];
    assert.ok(entryMarkup, `${entryId} exists`);
    assert.match(entryMarkup, /data-catalogue-status="implemented-validated"/);
    assert.match(entryMarkup, /data-example-type="implemented-component"/);
    assert.match(entryMarkup, /data-theme-scope="selected-theme"/);
    assert.match(entryMarkup, /data-catalogue-validation="component-unit-tests-and-browser-theme-smoke"/);
    assert.match(entryMarkup, /data-source-refs="[^"]+"/);
  }
  assert.match(entry, /<Search label="Search initiatives"/);
  assert.match(entry, /<Select/);
  assert.match(entry, /<Card>/);
  assert.match(entry, /<Badge variant="success">/);
  assert.match(entry, /<Table/);
  assert.match(entry, /<Dialog/);
  assert.match(publicApi, /export \{ Badge \} from "\.\/components\/Badge"/);
  assert.match(publicApi, /export \{ Button \} from "\.\/components\/Button"/);
  assert.match(publicApi, /export \{ Card \} from "\.\/components\/Card"/);
  assert.match(publicApi, /export \{ Dialog \} from "\.\/components\/Dialog"/);
  assert.match(publicApi, /export \{ Input \} from "\.\/components\/Input"/);
  assert.match(publicApi, /export \{ Search \} from "\.\/components\/Search"/);
  assert.match(publicApi, /export \{ Select \} from "\.\/components\/Select"/);
  assert.match(publicApi, /export \{ Table \} from "\.\/components\/Table"/);
  assert.doesNotMatch(html, /class="button (?:primary|secondary)"[^>]*>(?:Primary action|Secondary action)/);
  assert.doesNotMatch(html, /id="example-name"/);
  assert.doesNotMatch(html, /id="example-select"/);
  assert.doesNotMatch(html, /id="example-dialog"/);
});

test("library exposes explicit token/theme styles and keeps component selectors namespaced", () => {
  const pkg = JSON.parse(read("package.json"));
  const css = read("src/styles/components.css");

  assert.deepEqual(pkg.peerDependencies, { react: ">=18 <20", "react-dom": ">=18 <20" });
  assert.equal(pkg.exports["./styles.css"], "./dist/styles.css");
  assert.equal(pkg.exports["./tokens.css"], "./tokens.css");
  assert.equal(pkg.exports["./themes/aid-modern.css"], "./themes/aid-modern.css");
  assert.equal(pkg.exports["./themes/carlsberg-group.css"], "./themes/carlsberg-group.css");
  assert.match(pkg.scripts["build:library"], /vite build --config vite\.library\.config\.ts/);
  assert.match(pkg.scripts["build:library"], /tsc -p tsconfig\.library\.json/);
  assert.doesNotMatch(css, /(?:^|\n)\s*(?:html|body|button|input|select|textarea|:root)\b/m);
  assert.match(css, /\.aid-ds-button/);
  assert.match(css, /\.aid-ds-field/);
  for (const selector of [
    ".aid-ds-badge",
    ".aid-ds-card",
    ".aid-ds-dialog",
    ".aid-ds-table",
    ".aid-ds-select",
  ]) {
    assert.ok(css.includes(selector), `${selector} styles are present`);
  }
  assert.match(css, /--ds-role-success-background/);
  assert.match(css, /--ds-role-warning-background/);
  assert.match(css, /--ds-role-error-background/);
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
    assert.match(html, new RegExp(`<option value="${theme}"(?: selected)?>`));
  }
  assert.match(html, /data-catalogue-id="theme-selector" data-catalogue-status="implemented-validated"/);
  assert.match(html, /value="aid-modern" selected/);
  assert.match(html, /data-theme="aid-modern"/);
  assert.match(controller, /document\.documentElement\.dataset\.theme = selector\.value/);
  assert.ok(controller.includes('document.querySelectorAll("[data-mode]")'));
});

test("colour inventory updates role and palette values when the theme changes", () => {
  const dom = new JSDOM(`<html data-theme="aid-modern" data-mode="light"><body>
    <select id="theme"><option value="aid-modern">Modern</option><option value="carlsberg-group">Group</option></select>
    <select id="appearance"><option value="light">Light</option><option value="dark">Dark</option></select>
    <div id="colour-token-inventory"></div></body></html>`);
  const { document, Event } = dom.window;
  const values = {
    "aid-modern": { "--ds-role-text-primary": "#212833", "--ds-palette-ink": "#212833", "--ds-chart-1": "#16875a", "--ds-tag-tint": "4%" },
    "carlsberg-group": { "--ds-role-text-primary": "#0c1a14", "--ds-palette-green": "#00321e", "--ds-chart-1": "#22c55e" },
  };
  vm.runInNewContext(read("main.js").replace('import tokenSource from "./tokens.css?raw";', ""), {
    document,
    tokenSource: read("tokens.css"),
    CSS: { supports: (_property, value) => value.startsWith("#") },
    getComputedStyle: () => ({
      getPropertyValue: (name) => values[document.documentElement.dataset.theme]?.[name] ?? "",
    }),
  });
  const inventory = document.querySelector("#colour-token-inventory");
  assert.match(inventory.textContent, /--ds-role-text-primary#212833/);
  assert.match(inventory.textContent, /--ds-palette-ink#212833/);
  assert.match(inventory.textContent, /--ds-chart-1#16875a/);
  assert.doesNotMatch(inventory.textContent, /--ds-tag-tint/);
  document.querySelector("#theme").value = "carlsberg-group";
  document.querySelector("#theme").dispatchEvent(new Event("change"));
  assert.match(inventory.textContent, /--ds-role-text-primary#0c1a14/);
  assert.match(inventory.textContent, /--ds-palette-green#00321e/);
  assert.match(inventory.textContent, /--ds-chart-1#22c55e/);
  assert.doesNotMatch(inventory.textContent, /--ds-palette-ink/);
  dom.window.close();
});

test("catalogue distinguishes bounded component implementations from proposed specimens", () => {
  const html = read("index.html");
  const architecture = read("docs/CATALOGUE-ARCHITECTURE.md");
  assert.match(html, /Static visual specimen/);
  assert.match(html, /Component implementation is available; design and token mapping remain proposals/);
  assert.match(architecture, /mount bounded public React implementations/);
  assert.match(html, /data-example-type="implemented-component"/);
  assert.match(html, /info presentation intentionally falls back to neutral/);
  assert.match(html, /Elevation remains pending/);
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
    "page-header-pattern",
    "kpi-panel-pattern",
    "filter-bar-pattern",
    "form-layout-pattern",
    "data-table-pattern",
    "confirmation-dialog-pattern",
    "empty-state-pattern",
  ];
  const names = entries.map((markup) => attribute(markup, "data-catalogue-entry"));

  for (const name of expected) {
    assert.ok(names.includes(name), `${name} has a catalogue entry`);
  }
  for (const entry of entries) {
    const id = attribute(entry, "id");
    const status = attribute(entry, "data-catalogue-status");
    assert.ok(id, "Every component entry has a stable ID");
    const implemented = [
      "button-entry",
      "text-input-entry",
      "search-field-entry",
      "select-entry",
      "card-entry",
      "dialog-demo",
      "dialog-entry",
      "badge-entry",
      "table-entry",
      "page-header-pattern",
      "kpi-panel-pattern",
      "filter-bar-pattern",
      "form-layout-pattern",
      "data-table-pattern",
      "confirmation-dialog-pattern",
      "empty-state-pattern",
    ].includes(id);
    assert.equal(status, implemented ? "implemented-validated" : "proposed", `${id} has bounded lifecycle metadata`);
    assert.ok(attribute(entry, "data-example-type"), `${id} identifies its example type`);
    assert.equal(attribute(entry, "data-theme-scope"), "selected-theme", `${id} uses the selected theme`);
    assert.ok(attribute(entry, "data-source-refs"), `${id} records its source references`);
    if (implemented) {
      assert.match(entry, /<span class="catalogue-status" data-status="implemented-validated">Implemented &amp; validated<\/span>/, `${id} identifies its bounded validation`);
      assert.match(entry, /data-catalogue-validation="component-unit-tests-and-browser-theme-smoke"/, `${id} names its bounded validation`);
    } else {
      assert.match(entry, /<span class="catalogue-status" data-status="proposed">Proposed<\/span>/, `${id} visibly says Proposed`);
    }
    assert.match(entry, /docs\/COMPONENT-ARCHITECTURE\.md/, `${id} links the shared component contract`);
    assert.match(entry, /docs\/TOKEN-ARCHITECTURE\.md/, `${id} links token guidance`);
    assert.match(entry, /themes\/carlsberg-group\/THEME\.md/, `${id} links the Group proposal`);
    assert.match(entry, /themes\/aid-modern\/THEME\.md/, `${id} links the Modern proposal`);
    assert.match(entry, /Accessibility|accessibility/, `${id} states accessibility guidance`);
    assert.match(entry, /Validation|validation/, `${id} states validation limits`);
  }
});

test("application pattern entries mount the exported library patterns", () => {
  const html = read("index.html");
  const catalogue = read("src/catalogue/main.tsx");
  const publicApi = read("src/index.ts");
  const previews = [
    ["page-header-pattern", "page-header-pattern-preview", "PageHeader"],
    ["kpi-panel-pattern", "kpi-panel-pattern-preview", "KpiPanel"],
    ["filter-bar-pattern", "filter-bar-pattern-preview", "FilterBar"],
    ["form-layout-pattern", "form-layout-pattern-preview", "FormLayout"],
    ["data-table-pattern", "data-table-pattern-preview", "DataTablePattern"],
    ["confirmation-dialog-pattern", "confirmation-dialog-pattern-preview", "ConfirmationDialog"],
    ["empty-state-pattern", "empty-state-pattern-preview", "EmptyState"],
  ];

  for (const [entryId, previewId, component] of previews) {
    const entry = html.match(new RegExp(`<article\\b[^>]*id="${entryId}"[^>]*>`))?.[0];
    assert.ok(entry, `${entryId} has a catalogue entry`);
    assert.match(entry, /data-catalogue-status="implemented-validated"/);
    assert.match(entry, /data-example-type="implemented-component"/);
    assert.match(entry, /data-theme-scope="selected-theme"/);
    assert.match(entry, /data-source-refs="[^"]+"/);
    assert.match(html, new RegExp(`id="${previewId}"`));
    assert.match(catalogue, new RegExp(`<${component}\\b`), `${component} is mounted from the library`);
    assert.match(publicApi, new RegExp(`export \\{ ${component} \\} from "\\.\\/patterns\\/`));
  }
});

test("select and dialog entries render the reusable native components", () => {
  const html = read("index.html");
  const css = read("styles.css");
  const controller = read("main.js");
  const catalogueEntry = read("src/catalogue/main.tsx");
  const componentCss = read("src/styles/components.css");
  assert.match(html, /id="select-library-preview"/);
  assert.match(html, /id="dialog-library-preview"/);
  assert.match(catalogueEntry, /<Select/);
  assert.match(catalogueEntry, /<Dialog/);
  assert.match(componentCss, /\.aid-ds-field \.aid-ds-select[^}]*background-color: var\(--ds-role-field-background\)/);
  assert.match(componentCss, /\.aid-ds-dialog[^}]*background-color: var\(--ds-role-surface-raised\)/);
  assert.doesNotMatch(html, /<dialog\b/);
  assert.doesNotMatch(controller, /showModal/);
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
