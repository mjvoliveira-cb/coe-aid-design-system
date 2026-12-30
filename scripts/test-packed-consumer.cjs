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

const consumer = fs.mkdtempSync(path.join(os.tmpdir(), "aid-ds-consumer-"));
try {
  const packOutput = execFileSync(
    npm === "npm" ? "npm" : process.execPath,
    npm === "npm"
      ? ["pack", "--json", "--pack-destination", consumer]
      : [process.env.npm_execpath, "pack", "--json", "--pack-destination", consumer],
    { cwd: root, encoding: "utf8" },
  );
  const pack = JSON.parse(packOutput)[0];
  const tarball = path.join(consumer, pack.filename);
  assert.ok(fs.existsSync(tarball));
  assert.ok(pack.files.some((file) => file.path === "docs/STANDALONE-CONSUMER.md"),
    "The package must include the standalone consumer and agent guide.");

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

  execFileSync(process.execPath, [
    "--input-type=module",
    "-e",
    `import { Button, Card, PageHeader } from "carlsberg-aid-design-system";
     import { accessSync } from "node:fs";
     import { fileURLToPath } from "node:url";
     if (!Button || !Card || !PageHeader) throw new Error("Missing public exports");
     for (const path of ["styles.css", "tokens.css", "themes/aid-modern.css", "themes/carlsberg-group.css"]) {
       accessSync(fileURLToPath(import.meta.resolve("carlsberg-aid-design-system/" + path)));
     }`,
  ], { cwd: consumer, stdio: "inherit" });

  console.log(`Packed consumer smoke passed: ${pack.filename}`);
} finally {
  fs.rmSync(consumer, { recursive: true, force: true });
}
