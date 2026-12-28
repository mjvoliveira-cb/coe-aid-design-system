const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("README links the consolidated AI design-system guidelines", () => {
  const readme = read("README.md");
  const target = "docs/AI-DESIGN-SYSTEM-GUIDELINES.md";

  assert.match(readme, new RegExp(`\\]\\(\\./${target.replaceAll("/", "\\/")}\\)`));
  assert.ok(fs.existsSync(path.join(root, target)));
});

test("AI guidelines link authoritative sources and preserve source authority", () => {
  const guidelines = read("docs/AI-DESIGN-SYSTEM-GUIDELINES.md");
  for (const file of [
    "../DESIGN_SYSTEM_ARCHITECTURE.md",
    "./TOKEN-ARCHITECTURE.md",
    "./COMPONENT-ARCHITECTURE.md",
    "./CATALOGUE-ARCHITECTURE.md",
    "../tokens.css",
    "../themes/carlsberg-group/THEME.md",
    "../themes/aid-modern/THEME.md",
  ]) {
    assert.ok(guidelines.includes(`](${file})`), `${file} is linked`);
  }
  assert.match(guidelines, /Malty 3\.0/);
  assert.match(guidelines, /Ant Design/);
  assert.match(guidelines, /verified observation, proposed adaptation, approved\s+decision or pending/);
});

test("documented theme IDs and semantic token examples exist in the system", () => {
  const guidelines = read("docs/AI-DESIGN-SYSTEM-GUIDELINES.md");
  const tokens = read("tokens.css");
  const html = read("index.html");

  for (const theme of ["carlsberg-group", "aid-modern"]) {
    assert.ok(guidelines.includes(`\`${theme}\``));
    assert.ok(html.includes(`value="${theme}"`));
  }
  for (const token of [
    "--ds-role-action-primary-background",
    "--ds-role-action-primary-foreground",
  ]) {
    assert.ok(guidelines.includes(token), `${token} appears in the guidance`);
    assert.ok(tokens.includes(`${token}:`), `${token} exists in canonical tokens`);
  }
  assert.match(guidelines, /node scripts\/generate-theme-tokens\.cjs --check/);
  assert.match(guidelines, /node --test tests\/\*\.test\.cjs/);
  assert.match(guidelines, /node scripts\/generate-app-theme-previews\.cjs --check/);
});

test("AI guidance disclaims production and accessibility approval", () => {
  const guidelines = read("docs/AI-DESIGN-SYSTEM-GUIDELINES.md");

  assert.match(guidelines, /not a component package or an approval of design/);
  assert.match(guidelines, /The catalogue is a reference and preview, not\s+evidence of design approval/);
  assert.match(guidelines, /implementations are not\s+automatically production-ready/);
  assert.match(guidelines, /not a claim of WCAG\s+conformance/);
  assert.match(guidelines, /does not approve theme values or certify accessibility/);
});
