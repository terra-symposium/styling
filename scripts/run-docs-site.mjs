/**
 * scripts/run-docs-site.mjs
 * Runs the Styling documentation site commands.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";
import { mkdir, readFile, copyFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import {
  handleChildExit,
  handleSpawnErr,
  registerSignalForwarder,
  run as runDocsCommand,
} from "./docs-site-process.mjs";

/*//////////////////////////////////////////////////
CONFIG
//////////////////////////////////////////////////*/

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
await mkdir(resolve(root, "dist/cache/astro-types"), { recursive: true });
await mkdir(resolve(root, "dist/cache/docs/astro-types"), { recursive: true });
const docs =
  JSON.parse(await readFile(resolve(root, "package.json"), "utf8")).docs ?? {};
const localDocsRoot = resolve(root, "../docs");
const docsRoot = existsSync(
  resolve(localDocsRoot, "src/site/config/astro.config.mjs"),
)
  ? localDocsRoot
  : resolve(
      dirname(fileURLToPath(import.meta.resolve("@terra-symposium/docs"))),
      "../../..",
    );
const mode = process.argv[2] ?? "dev";
const port = process.argv[3] ?? "2030";
const env = {
  ...process.env,
  DOCS_ROOT: root,
  DOCS_SITE: docs.site ?? "",
  DOCS_BASE: docs.base ?? "/",
  DOCS_OUT: docs.out ?? "dist/site",
  PUBLIC_DOCS_TITLE: docs.title ?? "Documentation",
  PUBLIC_DOCS_DESCRIPTION: docs.description ?? "",
  PUBLIC_DOCS_INCLUDE_AGENTS: String(
    docs.includeAgents ?? docs.includeSkills ?? true,
  ),
};
const astroArgs = [
  resolve(
    dirname(
      createRequire(resolve(docsRoot, "package.json")).resolve(
        "astro/package.json",
      ),
    ),
    "bin/astro.mjs",
  ),
  mode,
  "--root",
  root,
  "--config",
  "config/styling-docs-astro.mjs",
];

/*//////////////////////////////////////////////////
HELPERS
//////////////////////////////////////////////////*/

// Build the local Docs source when the sibling repository is available.
if (docsRoot === localDocsRoot)
  runDocsCommand("pnpm", ["--dir", docsRoot, "run", "build"], {
    cwd: root,
    env,
  });

// The local Docs compiler preserves .mjs files beside their TS source, while
// its package build emits TS output under dist/lib/lib. Copy the shared regex
// module to the relative path expected by that emitted JavaScript.
if (docsRoot === localDocsRoot)
  await copyFile(
    resolve(docsRoot, "src/lib/regex.mjs"),
    resolve(docsRoot, "dist/lib/lib/regex.mjs"),
  );

/**
 * Runs a child process in the repository with the docs site's environment.
 *
 * @param cmd Executable path or command name.
 * @param args Arguments passed to the executable.
 * @param opts Optional spawn settings that override the defaults.
 */
// Let Docs refresh the search index and copy content assets before Astro starts.
runDocsCommand(process.execPath, [resolve(docsRoot, "bin/docs.mjs"), "build"], {
  cwd: root,
  env,
});
// Preview must rebuild Astro after Docs prepares its content in the same output folder.
if (mode === "preview")
  runDocsCommand(
    process.execPath,
    [astroArgs[0], "build", ...astroArgs.slice(2)],
    { cwd: root, env },
  );
if (mode === "dev" || mode === "preview") astroArgs.push("--port", port);
if (mode === "dev") astroArgs.push("--host", "127.0.0.1", "--open");
const cmd =
  mode === "preview"
    ? [process.execPath, resolve(root, "scripts/serve-docs-preview.mjs"), port]
    : [process.execPath, ...astroArgs];
const child = spawn(cmd[0], cmd.slice(1), { cwd: root, env, stdio: "inherit" });
child.on("error", (err) =>
  handleSpawnErr(mode, { consoleApi: console, processApi: process }, err),
);
child.on("exit", (code, signal) => handleChildExit(process, code, signal));
for (const signal of ["SIGINT", "SIGTERM"]) {
  registerSignalForwarder(signal, child, process);
}
