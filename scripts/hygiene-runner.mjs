#!/usr/bin/env node
/**
 * scripts/hygiene-runner.mjs
 * Starts Hygiene checks with repository-specific settings.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import console from "node:console";
import { dirname, join, relative, resolve, sep } from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { runQualityFromCfg as installedRunQualityFromCfg } from "@terra-symposium/hygiene/cli";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const packagePath = relative(root, resolve(process.cwd()));
if (packagePath.startsWith(".." + sep) || packagePath === "..")
  throw new Error(`Quality must run inside ${root}`);
const repoPackage = packagePath === "" || packagePath === "config";
const baseCfg = [
  join(root, "hygiene.json"),
  join(root, "config/hygiene.json"),
].find(existsSync);
if (!baseCfg) throw new Error(`Missing hygiene.json in ${root}`);
const args = process.argv.slice(2).filter((arg) => arg !== "--");

if (process.env.HYGIENE_RUNNER_SCOPE_ONLY === "1") {
  console.log(
    JSON.stringify({
      root,
      package: packagePath || ".",
      scope: repoPackage ? "repository" : "package",
      config: baseCfg,
      args,
    }),
  );
  process.exit(0);
}

const raw = JSON.parse(readFileSync(baseCfg, "utf8"));
raw.root = root;
raw.configRoot = existsSync(join(root, "config")) ? join(root, "config") : root;
const genLinks = [];
const scan = [root];
const pruned = new Set([
  ".git",
  "node_modules",
  "dist",
  "target",
  ".venv",
  "vendor",
]);
while (scan.length) {
  const dir = scan.pop();
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isSymbolicLink()) {
      if (
        raw.extensions?.some((ext) => entry.name.endsWith(ext)) &&
        statSync(path, { throwIfNoEntry: false })?.isDirectory()
      )
        genLinks.push(relative(root, path));
    } else if (entry.isDirectory() && !pruned.has(entry.name)) scan.push(path);
  }
}
raw.skippedFiles = [...new Set([...(raw.skippedFiles ?? []), ...genLinks])];
/**
 * Separates build and test commands so Quality checks source without recursively launching full suites.
 *
 * @param entry - Configured command descriptor.
 *
 * @returns Whether the command belongs to a build or test gate.
 */
const isBuildOrTest = (entry) => {
  return (
    /(^|[^a-z])(build|test)([^a-z]|$)/.test(
      String(entry.name ?? "").toLowerCase(),
    ) ||
    (entry.args ?? [])
      .map(String)
      .some((arg) => /^(?:test(?::.*)?|build(?::.*)?|docs:build)$/.test(arg))
  );
};
raw.qualityCommands = (raw.qualityCommands ?? []).filter(
  (entry) => !isBuildOrTest(entry),
);
if (!repoPackage) {
  raw.sourceRoots = [packagePath];
  raw.includeRoots = [];
  raw.lintRoots = [packagePath];
  raw.qualityCommands = [];
  raw.recommendationCommands = [];
  raw.enabledChecks = {
    ...raw.enabledChecks,
    knip: false,
    diff: false,
    github: false,
    command: false,
    "documented-commands": false,
  };
}
const cacheRoot = join(root, "dist/cache/hygiene-runner");
mkdirSync(cacheRoot, { recursive: true });
const tmpDir = mkdtempSync(join(cacheRoot, "run-"));
const cfgPath = join(tmpDir, "hygiene.json");
writeFileSync(cfgPath, JSON.stringify(raw));
try {
  if (
    args[0] === "quality" &&
    !args.includes("--warn") &&
    !args.includes("--fix") &&
    !args.includes("--safe-fix")
  )
    args.push("--fix");
  const override = process.env.STANDARDS_HYGIENE_RUNNER;
  if (override)
    await (
      await import(pathToFileURL(override).href)
    ).runQualityFromCfg(cfgPath, args);
  else await installedRunQualityFromCfg(cfgPath, args);
} finally {
  rmSync(tmpDir, { recursive: true, force: true });
}
