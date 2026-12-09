/**
 * scripts/docs-site-process.mjs
 * Small, testable process adapters shared by the Styling Docs runner.
 */

import { spawnSync as nodeSpawnSync } from "node:child_process";
import process from "node:process";

/** Runs a Docs child command and propagates launch and exit failures. */
// @terra-test-source styling.scripts.docs-site-process.run
export function run(cmd, args, dependencies = {}, overrides = {}) {
  const spawnSync = dependencies.spawnSync ?? nodeSpawnSync;
  const cwd = dependencies.cwd ?? process.cwd();
  const env = dependencies.env ?? process.env;
  const exit = dependencies.exit ?? process.exit.bind(process);
  const result = spawnSync(cmd, args, {
    cwd,
    env,
    stdio: "inherit",
    ...overrides,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) exit(result.status ?? 1);
  return result;
}

/** Propagates the Docs child process result to its parent. */
// @terra-test-source styling.scripts.docs-site-process.child-exit
export function handleChildExit(processApi, code, signal) {
  if (signal) processApi.kill(processApi.pid, signal);
  else processApi.exitCode = code ?? 1;
}

/** Logs a child launch failure and marks the parent process as failed. */
// @terra-test-source styling.scripts.docs-site-process.spawn-error
export function handleSpawnErr(mode, { consoleApi = console, processApi = process }, err) {
  consoleApi.error(`Could not start the Styling Docs ${mode} server: ${err.message}`);
  processApi.exitCode = 1;
}

/** Forwards one parent termination signal to its Docs server child. */
// @terra-test-source styling.scripts.docs-site-process.signal-forwarder
export function registerSignalForwarder(signal, child, processApi = process) {
  // @terra-test-source styling.scripts.docs-site-process.forward-signal
  function forwardSignal() {
    child.kill(signal);
  }
  processApi.on(signal, forwardSignal);
}
