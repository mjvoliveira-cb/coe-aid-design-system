const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const themes = [
  { id: "connected-worker", font: "--font-sans", muted: "--secondary", hover: "--cb-green-hover",
    control: "--radius", card: "--radius", success: "--leaf", warning: "--gold",
    charts: ["--leaf", "--ocean", "--sky"] },
  { id: "portfolio-hub", font: "--font-sans", muted: "--muted", hover: "--primary-hover",
    control: "--workspace-control-radius", card: "--workspace-card-radius",
    success: "--success", warning: "--warning", charts: ["--chart-1", "--chart-2", "--chart-3"] },
];

// The Connected Worker stylesheet consumes these external CarlShare brand primitives.
const connectedWorkerBase = `
  --cb-green: #00321e;
  --cb-white: #ffffff;
  --cb-green-hover: #0b4a2d;
  --cb-light-green: #17b169;
  --cb-light-blue: #46a5b9;
  --cb-blue: #1e64aa;
  --cb-golden: #b49132;
  --cb-ink: #0c1a14;
  --cb-ink-3: #5b7167;
  --cb-line: #d8ddd9;
  --cb-surface: #f4f5f3;
  --cb-surface-2: #eaece8;`;

function block(css, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`^${escaped}\\s*\\{([^{}]*)\\}`, "m"));
  if (!match) throw new Error(`Missing ${selector} in application theme.`);
  return match[1].trim();
}

function mappings(theme) {
  const properties = {
    "--ds-bg": "--background", "--ds-surface": "--card",
    "--ds-surface-muted": theme.muted, "--ds-text": "--foreground",
    "--ds-text-muted": "--muted-foreground", "--ds-border": "--border",
    "--ds-primary": "--primary", "--ds-on-primary": "--primary-foreground",
    "--ds-primary-hover": theme.hover, "--ds-focus": "--ring",
    "--ds-font": theme.font, "--ds-radius-control": theme.control,
    "--ds-heading-font": theme.id === "connected-worker" ? "--app-font-display" : theme.font,
    "--ds-radius-card": theme.card, "--ds-success": theme.success,
    "--ds-warning": theme.warning, "--ds-danger": "--destructive",
    "--ds-chart-1": theme.charts[0], "--ds-chart-2": theme.charts[1],
    "--ds-chart-3": theme.charts[2],
  };
  return Object.entries(properties).map(([key, value]) => `  ${key}: var(${value});`).join("\n") + `
  --ds-success-bg: color-mix(in srgb, var(--ds-success) 12%, var(--ds-surface));
  --ds-warning-bg: color-mix(in srgb, var(--ds-warning) 12%, var(--ds-surface));
  --ds-danger-bg: color-mix(in srgb, var(--ds-danger) 12%, var(--ds-surface));`;
}

const previews = themes.map((theme) => {
  const css = fs.readFileSync(path.join(root, "themes", `${theme.id}.css`), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "");
  const fonts = block(css, "@theme inline").split("\n")
    .filter((line) => line.trim().startsWith("--font-")).join("\n");
  if (!fonts.includes(`${theme.font}:`)) throw new Error(`Missing font in ${theme.id}.`);
  return `[data-theme="${theme.id}"] {
  color-scheme: light;
${theme.id === "connected-worker" ? connectedWorkerBase : ""}
${fonts}
${block(css, ":root")}
${mappings(theme)}
}

[data-theme="${theme.id}"][data-mode="dark"] {
${block(css, ".dark")}
}`;
});

const output = `/* Generated from the application theme files; preview adapters, not component styles.
   Run node scripts/generate-app-theme-previews.cjs to update. */
${previews.join("\n\n")}\n`;
const destination = path.join(root, "app-theme-previews.css");
if (process.argv.includes("--check")) {
  if (!fs.existsSync(destination) || fs.readFileSync(destination, "utf8") !== output) {
    console.error("app-theme-previews.css is missing or out of date.");
    process.exitCode = 1;
  } else {
    console.log("app-theme-previews.css is up to date.");
  }
} else {
  fs.writeFileSync(destination, output);
  console.log("Generated app-theme-previews.css");
}
