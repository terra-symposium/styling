/**
 * src/lib/index.ts
 * Public exports for shared styling utilities and color palettes.
 */

/*//////////////////////////////////////////////////
EXPORTS
//////////////////////////////////////////////////*/

// COLOR API
export {
  colors,
  invert,
  isDarkMode,
  applyHue,
  flattenColors,
  getHue,
  hueStyle,
} from "./hue.js";

// COLOR TYPES
export type { ArrayOf12, ColorGenOpts, ColorScales } from "./types.js";
