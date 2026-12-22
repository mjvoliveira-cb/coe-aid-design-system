const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "tokens.css"), "utf8");
const css = source.replace(/\/\*[\s\S]*?\*\//g, "").trim();
const blocks = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
const remaining = css.replace(/([^{}]+)\{([^{}]*)\}/g, "").trim();
if (remaining) throw new Error("Unsupported CSS in tokens.css; update the theme generator.");

const rules = new Map();
for (const [, selector, declarations] of blocks) {
  const key = selector.trim().replace(/\s+/g, " ");
  if (rules.has(key)) throw new Error(`Duplicate token selector: ${key}`);
  rules.set(key, `${selector.trim()} {${declarations}}`);
}

const aid = '[data-theme="aid-modern"], [data-theme="aid"]';
const aidDark = '[data-theme="aid-modern"][data-mode="dark"], [data-theme="aid"][data-mode="dark"]';
const malty = '[data-theme="malty"]';
const carlsberg = '[data-theme="carlsberg-group"], [data-theme="carlsberg-global"], [data-theme="carlsberg"]';
const shared = "[data-theme]";
const expected = [shared, aid, aidDark, carlsberg, malty];
if (rules.size !== expected.length || expected.some((selector) => !rules.has(selector))) {
  throw new Error("Token selectors changed; update the theme generator.");
}

const themes = {
  "aid-modern.css": [aid, aidDark, shared],
  "aid.css": [aid, aidDark, shared],
  "malty.css": [malty, shared],
  "carlsberg-group.css": [carlsberg, shared],
  "carlsberg-global.css": [carlsberg, shared],
};
const check = process.argv.includes("--check");
if (!check) fs.mkdirSync(path.join(root, "themes"), { recursive: true });

for (const [file, selectors] of Object.entries(themes)) {
  const output = `/* Generated from tokens.css. Run node scripts/generate-theme-tokens.cjs to update. */\n${selectors.map((selector) => rules.get(selector)).join("\n\n")}\n`;
  const destination = path.join(root, "themes", file);
  if (check) {
    if (!fs.existsSync(destination) || fs.readFileSync(destination, "utf8") !== output) {
      console.error(`${file} is missing or out of date.`);
      process.exitCode = 1;
    } else {
      console.log(`${file} is up to date.`);
    }
  } else {
    fs.writeFileSync(destination, output);
    console.log(`Generated themes/${file}`);
  }
}
