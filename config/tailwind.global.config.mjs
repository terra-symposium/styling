// @terra-test-source styling.config.tailwind-global.package-config
/**
 * config/tailwind.global.config.mjs
 * Configures Tailwind for the shared global stylesheet.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import preset from ".././dist/lib/tailwind-preset.js";

export default {
  presets: [preset],
  content: ["./src/components/**/*.{ts,tsx}"],
  // Docs and component utilities share one generated stylesheet.
  safelist: ["prose"],
  corePlugins: { preflight: true },
};
