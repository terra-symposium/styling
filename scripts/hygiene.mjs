#!/usr/bin/env node
/**
 * scripts/hygiene.mjs
 * Resolves the shared Hygiene package entry point for this repository.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { fileURLToPath } from "node:url";
import { runQualityFromCfg } from "@terra-symposium/hygiene/cli";

/*//////////////////////////////////////////////////
CONFIG
//////////////////////////////////////////////////*/

await runQualityFromCfg(
  fileURLToPath(new URL("../config/quality.json", import.meta.url)),
  process.argv.slice(2),
);
