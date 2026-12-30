const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const npm = process.env.npm_execpath
  ? process.execPath
  : "npm";
const runNpm = (args, cwd) => {
  if (process.env.npm_execpath) {
    execFileSync(process.execPath, [process.env.npm_execpath, ...args], {
      cwd,
      stdio: "inherit",
    });
  } else {
    execFileSync("npm", args, { cwd, stdio: "inherit" });
  }
};

const packOutput = execFileSync(
  npm === "npm" ? "npm" : process.execPath,
  npm === "npm"
    ? ["pack", "--json", "--pack-destination", root]
    : [process.env.npm_execpath, "pack", "--json", "--pack-destination", root],
  { cwd: root, encoding: "utf8" },
);
const pack = JSON.parse(packOutput)[0];
const tarball = path.join(root, pack.filename);
assert.ok(fs.existsSync(tarball));

const consumer = fs.mkdtempSync(path.join(os.tmpdir(), "aid-ds-consumer-"));
try {
  fs.writeFileSync(
    path.join(consumer, "package.json"),
    JSON.stringify({
      name: "aid-ds-packed-consumer",
      private: true,
      type: "module",
    }),
  );

  runNpm([
    "install",
    "--ignore-scripts",
    "--no-audit",
    "--no-fund",
    tarball,
    "react@19.2.0",
    "react-dom@19.2.0",
    "typescript@5.8.3",
    "@types/react@19.2.0",
    "@types/react-dom@19.2.0",
  ], consumer);

  fs.writeFileSync(
    path.join(consumer, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        target: "ES2020",
        module: "ESNext",
        moduleResolution: "Bundler",
        jsx: "react-jsx",
        strict: true,
        noEmit: true,
        skipLibCheck: false,
      },
      include: ["consumer.tsx"],
    }),
  );
  fs.writeFileSync(
    path.join(consumer, "consumer.tsx"),
    [
      'import "carlsberg-aid-design-system/styles.css";',
      'import "carlsberg-aid-design-system/tokens.css";',
      'import "carlsberg-aid-design-system/themes/aid-modern.css";',
      'import { Button, Card, PageHeader, type ButtonProps } from "carlsberg-aid-design-system";',
      "const props: ButtonProps = { variant: 'secondary', type: 'button' };",
      "export function PackedConsumer() {",
      "  return <Card><PageHeader title=\"Initiatives\" /><Button {...props}>Cancel</Button></Card>;",
      "}",
      "",
    ].join("\n"),
  );

  execFileSync(
    path.join(consumer, "node_modules", ".bin", "tsc"),
    ["-p", "tsconfig.json"],
    { cwd: consumer, stdio: "inherit" },
  );

  console.log(`Packed consumer smoke passed: ${pack.filename}`);
} finally {
  fs.rmSync(consumer, { recursive: true, force: true });
  fs.rmSync(tarball, { force: true });
}
