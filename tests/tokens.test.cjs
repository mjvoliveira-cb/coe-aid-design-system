const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const declarations = (css, selector) => {
  const rules = [...css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{([^{}]*)\}/g)];
  const rule = rules.find(([, key]) => key.trim().replace(/\s+/g, " ") === selector);
  assert.ok(rule, `Missing selector ${selector}`);
  return rule[2].trim();
};

test("standalone files are generated from the canonical tokens", () => {
  execFileSync(process.execPath, [path.join(root, "scripts/generate-theme-tokens.cjs"), "--check"]);
});

test("each export has its own theme and shared tokens", () => {
  const canonical = read("tokens.css");
  const common = "[data-theme]";
  const aid = '[data-theme="aid-modern"], [data-theme="aid"]';
  const aidDark = '[data-theme="aid-modern"][data-mode="dark"], [data-theme="aid"][data-mode="dark"]';
  const group = '[data-theme="carlsberg-group"], [data-theme="carlsberg-global"], [data-theme="carlsberg"]';
  const themes = [
    ["themes/aid-modern.css", [aid, aidDark]],
    ["themes/aid.css", [aid, aidDark]],
    ["themes/malty.css", ['[data-theme="malty"]']],
    ["themes/carlsberg-group.css", [group]],
    ["themes/carlsberg-global.css", [group]],
  ];
  for (const [file, selectors] of themes) {
    const css = read(file);
    const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
    assert.equal(rules.length, selectors.length + 1, `${file} contains unexpected rules`);
    for (const selector of [...selectors, common]) {
      assert.equal(declarations(css, selector), declarations(canonical, selector), `${file}: ${selector}`);
    }
    const themeProperties = file === "themes/malty.css"
      ? ["--ds-bg", "--ds-primary", "--ds-focus"]
      : [
          "--ds-role-page-background",
          "--ds-role-action-primary-background",
          "--ds-role-focus-indicator",
          "--ds-chart-3",
          "--ds-font",
          "--ds-radius-card",
        ];
    for (const property of themeProperties) {
      assert.match(declarations(css, selectors[0]), new RegExp(`${property}:`), `${file}: ${property}`);
    }
    for (const property of ["--ds-space-1", "--ds-space-8", "--ds-content-width", "--ds-duration"]) {
      assert.match(declarations(css, common), new RegExp(`${property}:`), `${file}: ${property}`);
    }
  }
});

test("canonical roles reference theme primitives and unresolved values carry status", () => {
  const css = read("tokens.css");
  assert.match(css, /--ds-role-page-background:\s*var\(--ds-palette-canvas\)/);
  assert.match(css, /--ds-role-field-background:\s*var\(--ds-palette-canvas\)/);
  assert.match(css, /--ds-role-popup-background:\s*var\(--ds-palette-surface-muted\)/);
  assert.match(css, /--ds-bg:\s*var\(--ds-role-page-background\)/);
  assert.match(css, /--ds-primary:\s*var\(--ds-role-action-primary-background\)/);
  assert.match(css, /--ds-status-colours:\s*"legacy-values-unapproved"/);
  assert.match(css, /--ds-status-semantic-mappings:\s*"proposed-unapproved"/);
  assert.match(css, /--ds-status-foundation-responsive:\s*"breakpoints-pending"/);
  assert.match(css, /--ds-status-foundation-shape:\s*"pending"/);
});

test("catalogue exposes official and compatibility theme downloads", () => {
  const html = read("index.html");
  for (const file of [
    "aid-modern.css",
    "carlsberg-group.css",
    "aid.css",
    "malty.css",
    "carlsberg-global.css",
  ]) {
    assert.match(html, new RegExp(`href="themes/${file.replace(".", "\\.")}" download`));
  }
  assert.match(html, /href="tokens\.css" download/);
  assert.match(html, /value="aid-modern"/);
  assert.match(html, /value="carlsberg-group"/);
  assert.match(html, /value="aid"/);
  assert.match(html, /value="carlsberg-global"/);
});

test("application previews are current and expose both theme options", () => {
  execFileSync(process.execPath, [path.join(root, "scripts/generate-app-theme-previews.cjs"), "--check"]);
  const html = read("index.html");
  const css = read("app-theme-previews.css");
  assert.match(html, /href="app-theme-previews\.css"/);
  for (const theme of ["connected-worker", "portfolio-hub"]) {
    assert.match(html, new RegExp(`value="${theme}"`));
    assert.ok(declarations(css, `[data-theme="${theme}"]`).includes("--ds-primary:"));
    assert.ok(declarations(css, `[data-theme="${theme}"][data-mode="dark"]`).includes("--background:"));
    assert.doesNotMatch(html, new RegExp(`href="themes/${theme}\\.css"`));
  }
  assert.doesNotMatch(css, /@import|@theme|@utility|:root\s*\{/);
});
