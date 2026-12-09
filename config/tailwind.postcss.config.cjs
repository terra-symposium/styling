// @terra-test-source styling.config.tailwind-postcss.pipeline
/**
 * config/tailwind.postcss.config.cjs
 * Configures PostCSS and legacy Tailwind processing for Styling.
 */
// hygiene-ignore single-use -- Load postcss-import before constructing the plugin list so require side effects keep their original order.
const postcssImport = require("postcss-import");
const tailwindNesting = require("tailwindcss-legacy/nesting");
// hygiene-ignore single-use -- Load tailwindcss before invoking plugins so require side effects keep their original order.
const tailwindcss = require("tailwindcss-legacy");

module.exports = {
  plugins: [postcssImport(), tailwindNesting(), tailwindcss()],
};
