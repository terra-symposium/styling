/**
 * src/documents/theme.ts
 * Defines reusable typography and color tokens for Office documents.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { colors, invert } from "../lib/hue.js";

// TYPES
import type { ColorScales } from "../lib/types.js";

/*//////////////////////////////////////////////////
TYPES
//////////////////////////////////////////////////*/

/**
 * Public colors intentionally name the same roles used by Styling's UI palette.
 */
export type DocumentColors = {
  primary: string;
  primaryStrong: string;
  primarySoft: string;
  secondary: string;
  ink: string;
  muted: string;
  paper: string;
  surface: string;
  line: string;
  /**
   * Backward-compatible aliases for earlier template consumers.
   */
  accent: string;
  accentStrong: string;
  accentSoft: string;
};

/**
 * Light/dark color scales applied to shared template roles.
 */
export type DocumentColorScales = {
  primary: ColorScales;
  secondary: ColorScales;
  gray: ColorScales;
};

/**
 * Optional consumer settings for document branding and palette generation.
 */
export type TerraDocumentBrandOptions = {
  /**
   * `false` removes the Terra wordmark; a path supplies a consumer logo.
   */
  logo?: false | string;
  /**
   * Optional alternate logo for saturated backgrounds.
   */
  logoOnDark?: false | string;
  /**
   * Hue passed to Styling's palette generator. Omit for the website's random hue; null selects grayscale.
   */
  hue?: number | null;
  colors?: Partial<DocumentColors>;
  fonts?: { display?: string; body?: string };
};

/**
 * Resolved palette, fonts, and logo assets consumed by document templates.
 */
export type TerraDocumentBrand = {
  logo: false | string;
  logoOnDark: false | string;
  hue: number | null;
  colors: DocumentColors;
  scales: DocumentColorScales;
  fonts: { display: string; body: string };
};


/*//////////////////////////////////////////////////
PALETTE HELPERS
//////////////////////////////////////////////////*/

// hygiene-ignore single-use -- Keep hex as a named declaration so its authored TSDoc stays attached. TSDoc: Converts a space-separated RGB triplet to a hash-prefixed hexadecimal color.
// @terra-test-source styling.documents.theme.hex
/**
 * Converts a space-separated RGB triplet to a hash-prefixed hexadecimal color.
 *
 * @param rgb - Space-separated red, green, and blue channel values.
 *
 * @returns The channels combined as a hash-prefixed hexadecimal color.
 */
// @terra-test-source styling.documents.theme.hex
function hex(rgb: string): string {
  const channels: string[] = [];
  for (const channel of rgb.split(" ")) {
    channels.push(Math.round(Number(channel)).toString(16).padStart(2, "0"));
  }
  return `#${channels.join("")}`;
}

/**
 * Selects one palette entry and converts it to hexadecimal notation.
 *
 * @param scales - Color scales containing light and dark appearance values.
 * @param i - Palette position to select.
 * @param appearance - Appearance variant to read, defaulting to light.
 *
 * @returns The selected color as a hash-prefixed hexadecimal string.
 */
// @terra-test-source styling.documents.theme.token
function token(
  scales: ColorScales,
  i: number,
  appearance: "light" | "dark" = "light",
): string {
  return hex(scales[appearance][i]!);
}


/*//////////////////////////////////////////////////
BRAND PALETTE
//////////////////////////////////////////////////*/

/**
 * Builds the color, logo, and font settings shared by native Office templates.
 *
 * @param opts - Optional hue, color, font, and logo overrides.
 *
 * @returns A resolved brand with generated scales and merged public color roles.
 */
// @terra-test-source styling.documents.theme.create-brand
export function createDocumentBrand(
  opts: TerraDocumentBrandOptions = {},
): TerraDocumentBrand {
  const hue = opts.hue === undefined ? Math.random() * 300 : opts.hue;
  const logo = opts.logo === false ? false : (opts.logo ?? "terra-wordmark");
  // hygiene-ignore single-use -- Read the dark-logo option before random palette generation so option getter order stays unchanged.
  const logoOnDark =
    opts.logoOnDark === false ? false : (opts.logoOnDark ?? logo);
  const [basePrimary] = colors(hue);
  // Match the website's palette assignment: both secondary and gray come from
  // the inverted hue, with secondary using its accent scale and gray its neutral scale.
  const [baseSecondary, baseGray] = colors(invert(hue));
  const grayscale = hue === null;
  const scales: DocumentColorScales = {
    primary: grayscale ? baseGray : basePrimary,
    secondary: grayscale ? baseGray : baseSecondary,
    gray: grayscale ? baseGray : baseGray,
  };
  // hygiene-ignore single-use -- Materialize generated colors before reading overrides so option getters cannot alter the base palette.
  const gen: DocumentColors = {
    // Keep surfaces and text on the generated Radix primary scale. Reserve
    // primary.11 for supporting text and primary.12 for readable body text.
    primary: token(scales.primary, 8),
    primaryStrong: token(scales.primary, 10),
    primarySoft: token(scales.primary, 1),
    secondary: token(scales.secondary, 8),
    ink: token(scales.primary, 11),
    muted: token(scales.primary, 10),
    paper: token(scales.primary, 0),
    surface: token(scales.primary, 1),
    line: token(scales.primary, 5),
    accent: token(scales.primary, 7),
    accentStrong: token(scales.primary, 10),
    accentSoft: token(scales.primary, 1),
  };
  const overrides = opts.colors ?? {};
  const mergedColors = { ...gen, ...overrides };
  // Preserve old accent overrides as aliases only when callers do not supply the new primary names.
  if (overrides.accent && !overrides.primary)
    mergedColors.primary = overrides.accent;
  if (overrides.accentStrong && !overrides.primaryStrong)
    mergedColors.primaryStrong = overrides.accentStrong;
  if (overrides.accentSoft && !overrides.primarySoft)
    mergedColors.primarySoft = overrides.accentSoft;
  if (overrides.primary && !overrides.accent)
    mergedColors.accent = overrides.primary;
  if (overrides.primaryStrong && !overrides.accentStrong)
    mergedColors.accentStrong = overrides.primaryStrong;
  if (overrides.primarySoft && !overrides.accentSoft)
    mergedColors.accentSoft = overrides.primarySoft;
  return {
    logo,
    logoOnDark,
    hue,
    colors: mergedColors,
    scales,
    fonts: {
      // Editorial display text uses Avara; functional text stays in Authentic Sans.
      display: opts.fonts?.display ?? "Avara",
      body: opts.fonts?.body ?? "AUTHENTIC Sans 90",
    },
  };
}


/**
 * Returns a random hue in the same 0–300 range used by the Terra website.
 *
 * @returns A random hue value.
 */
// @terra-test-source styling.documents.theme.random-hue
export function randomDocumentHue(): number {
  return Math.random() * 300;
}
export type { DocumentColorScales, DocumentColors, TerraDocumentBrand, TerraDocumentBrandOptions } from '../lib/types.js';
