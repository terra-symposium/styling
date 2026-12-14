/**
 * src/lib/tailwind-preset.ts
 * Reusable Tailwind preset with shared color, typography, animation, and plugin tokens.
 * @see https://tailwindcss.com/docs/presets
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import headlessui from "@headlessui/tailwindcss";
import typography from "@tailwindcss/typography";
import animate from "tailwindcss-animate";
import scrimGradients from "tailwindcss-scrim-gradients";
import plugin from "tailwindcss/plugin.js";

// TYPES
import type { Config } from "tailwindcss";

/*//////////////////////////////////////////////////
TYPES
//////////////////////////////////////////////////*/

/**
 * Theme resolver passed to computed min-width and typography extensions.
 */
type ThemeExtOpts = { theme: (path: string) => unknown };


/*//////////////////////////////////////////////////
CONFIG
//////////////////////////////////////////////////*/

// @terra-test-source styling.lib.tailwind-preset.apply-opacity-value
/**
 * Creates a Tailwind color callback for a CSS variable containing RGB channels.
 *
 * @param variable - CSS custom property name that resolves to a space-delimited RGB triplet.
 *
 * @return A color callback that uses `opacityValue`, falling back to `100` when it is falsy.
 */
// @terra-test-source styling.lib.tailwind-preset.apply-opacity-value
function applyOpacityVal(variable: string) {

  // hygiene-ignore single-use -- Keep applyOpacity as a named declaration so its authored TSDoc stays attached. TSDoc: Builds an RGB declaration with Tailwind's optional opacity modifier.
  /**
   * Builds an RGB declaration with Tailwind's optional opacity modifier.
   *
   * @param prop - Opacity values supplied by the Tailwind color resolver.
   *
   * @return CSS RGB color using the selected channel variable and opacity.
   */
  // @terra-test-source styling.lib.tailwind-preset.apply-opacity
  function applyOpacity(
    prop: Partial<{ opacityVariable: string; opacityValue: number }>,
  ): string {
    return `rgb(var(${variable}) / ${prop?.opacityValue || "100"})`;
  }
  return applyOpacity;
}


/**
 * Creates numbered Tailwind color entries for legacy and current scale names.
 *
 * @param prefix - CSS custom property prefix used for each scale entry.
 * @param legacy - Legacy color steps retained for existing consumers.
 * @param curr - Current one-through-twelve scale step numbers.
 *
 * @return Color callbacks keyed by the legacy and current step numbers.
 */
// @terra-test-source styling.lib.tailwind-preset.make-opacity-colors
function makeOpacityColors(
  prefix: string,
  legacy: readonly number[],
  curr: readonly number[],
): Record<number, ReturnType<typeof applyOpacityVal>> {
  const colors: Record<number, ReturnType<typeof applyOpacityVal>> = {};
  for (const step of legacy) colors[step] = applyOpacityVal(`${prefix}${step}`);
  for (const step of curr) colors[step] = applyOpacityVal(`${prefix}-${step}`);
  return colors;
}


// hygiene-ignore single-use -- Keep minWidthFromTheme as a named declaration so its authored TSDoc stays attached. TSDoc: Returns the shared maximum-width scale for Tailwind's min-width extension.
/**
 * Returns the shared maximum-width scale for Tailwind's min-width extension.
 *
 * @param theme - Tailwind resolver used to read the configured max-width scale.
 *
 * @return A shallow copy of the configured max-width entries.
 */
// @terra-test-source styling.lib.tailwind-preset.min-width-from-theme
function minWidthFromTheme({ theme }: ThemeExtOpts): Record<string, string> {
  return { ...(theme("maxWidth") as Record<string, string>) };
}


// hygiene-ignore single-use -- Keep typographyFromTheme as a named declaration so its authored TSDoc stays attached. TSDoc: Builds the shared prose colors and typography rules from Tailwind's theme resolver.
/**
 * Builds the shared prose colors and typography rules from Tailwind's theme resolver.
 *
 * @param theme - Tailwind resolver used to read the shared color and font tokens.
 *
 * @return Typography plugin defaults for prose content.
 */
// @terra-test-source styling.lib.tailwind-preset.typography-from-theme
function typographyFromTheme({ theme }: ThemeExtOpts) {
  return {
    DEFAULT: {
      css: {
        "--tw-prose-body": "rgb(var(--primary-12))",
        "--tw-prose-headings": "rgb(var(--primary-12))",
        "--tw-prose-lead": "rgb(var(--primary-11))",
        "--tw-prose-links": "rgb(var(--primary-12))",
        "--tw-prose-bold": "rgb(var(--primary-12))",
        "--tw-prose-counters": theme("colors.primary[600]"),
        "--tw-prose-bullets": theme("colors.primary[400]"),
        "--tw-prose-hr": theme("colors.gray[7]"),
        "--tw-prose-quotes": "rgb(var(--primary-11))",
        "--tw-prose-quote-borders": theme("colors.gray[7]"),
        "--tw-prose-captions": "rgb(var(--primary-11))",
        "--tw-prose-code": "rgb(var(--primary-12))",
        "--tw-prose-pre-code": theme("colors.gray[3]"),
        "--tw-prose-pre-bg": theme("colors.gray[12]"),
        "--tw-prose-th-borders": theme("colors.gray[7]"),
        "--tw-prose-td-borders": theme("colors.gray[6]"),
        "code::before": false,
        "code::after": false,
        strong: { color: "inherit" },
        a: {
          position: "relative",
          fontWeight: theme("fontWeight.semibold"),
          textDecoration: "underline",
          textUnderlineOffset: "3px",
        },
        h1: { color: "var(--tw-prose-headings, inherit)" },
        h2: { color: "var(--tw-prose-headings, inherit)" },
        h3: { color: "var(--tw-prose-headings, inherit)" },
        h4: { color: "var(--tw-prose-headings, inherit)" },
        h5: { color: "var(--tw-prose-headings, inherit)" },
        h6: { color: "var(--tw-prose-headings, inherit)" },
        "a:hover": { textUnderlineOffset: "3px" },
        blockquote: {
          color: "var(--primary-7)",
          borderLeftColor: "rgba(var(--primary-7), 0.5)",
        },
        "li::marker": { color: "var(--primary-7)" },
      },
    },
  };
}


// hygiene-ignore single-use -- Keep registerTailwindVariants as a named declaration so its authored TSDoc stays attached. TSDoc: Registers the shared focus, enabled, and direct-child variants.
/**
 * Registers the shared focus, enabled, and direct-child variants.
 *
 * @param addVariant - Registers a named static selector variant.
 * @param matchVariant - Registers the parameterized direct-child selector variant.
 */
// @terra-test-source styling.lib.tailwind-preset.register-variants
function registerTailwindVariants({
  addVariant,
  matchVariant,
}: {
  addVariant: (name: string, selector: string | string[]) => void;
  matchVariant: (
    name: string,
    selector: (val: string) => string,
    opts: { values: Record<string, string> },
  ) => void;
}): void {
  addVariant("hocus", ["&:hover", "&:focus"]);
  addVariant("hocus-visible", ["&:hover", "&:focus-visible"]);
  addVariant("enabled", "&:not(:disabled)");
  matchVariant("*", childSelector, { values: { DEFAULT: "*" } });
}


// hygiene-ignore single-use -- Keep childSelector as a named declaration so its authored TSDoc stays attached. TSDoc: Converts underscores in a matched child selector to spaces.
/**
 * Converts underscores in a matched child selector to spaces.
 *
 * @param val - Child selector value supplied by Tailwind.
 *
 * @return Selector with spaces restored for CSS syntax.
 */
// @terra-test-source styling.lib.tailwind-preset.child-selector
function childSelector(val: string): string {
  return `:where(& > ${val.replace(/_/g, " ")})`;
}
const transform =
  "translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y)) ";

export default {
  darkMode: [
    "variant",
    [
      "@media (prefers-color-scheme: dark) { &:not(.light *, .light) }",
      "&:is(.dark *, .dark)",
    ],
  ],
  theme: {
    extend: {
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        shimmer: {
          "0%, 20%": {
            maskPosition: "0 0",
            backgroundClip: "text",
            maskImage:
              "linear-gradient(110deg,white,45%,rgba(0,0,0,0.6),55%,white)",
            maskSize: "250% 100%",
          },
          "80%, 100%": {
            maskPosition: "-200% 0",
            backgroundClip: "text",
            maskImage:
              "linear-gradient(110deg,white,45%,rgba(0,0,0,0.6),55%,white)",
            maskSize: "250% 100%",
          },
        },
        wiggle: {
          "0%, 100%": { transform: transform + "rotate(-2deg)" },
          "50%": { transform: transform + "rotate(2deg)" },
        },
        blink: { "0%,70%,100%": { opacity: "1" }, "20%,50%": { opacity: "0" } },
        scaleIn: {
          "0%": { transform: transform + "scale(0.95)", opacity: "0" },
          "100%": { transform: transform + "scale(1)", opacity: "1" },
        },
        error: {
          "10%, 90%": { transform: transform + "translateX(-1px)" },
          "20%, 80%": { transform: transform + "translateX(2px)" },
          "30%, 50%, 70%": { transform: transform + "translateX(-4px)" },
          "40%, 60%": { transform: transform + "translateX(4px)" },
        },
      },
      animation: {
        "fade-in": "fadeIn 150ms ease-in-out",
        shimmer: "shimmer 6s ease-in-out infinite alternate",
        wiggle: "wiggle 0.25s ease-in-out infinite",
        blink: "blink 1.25s ease-out infinite",
        "scale-in": "scaleIn 300ms ease-out",
        error: "error 0.82s cubic-bezier(0.36, 0.07, 0.19, 0.97) both",
      },
      // prettier-ignore
      backgroundImage: {'gradient-from-c': 'radial-gradient(circle at center, var(--tw-gradient-stops))'},
      // prettier-ignore
      transitionTimingFunction: {'quad-in-out': 'cubic-bezier(0.46,0.03,0.52,0.96);'},
      // prettier-ignore
      fontFamily: { sans: [ 'Authentic Sans', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen-Sans', 'Ubuntu', 'Cantarell', 'Helvetica Neue', 'sans-serif', ], serif: [ 'Avara', 'Authentic Sans', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen-Sans', 'Ubuntu', 'Cantarell', 'Helvetica Neue', 'sans-serif', ], docs: [ 'Inter', '-apple-system', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Liberation Sans', 'sans-serif', ], },
      borderRadius: { 100: "100%" },
      colors: {
        primary: makeOpacityColors(
          "--primary",
          [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
          [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        ),
        gray: makeOpacityColors(
          "--gray",
          [],
          [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        ),
        secondary: makeOpacityColors(
          "--secondary",
          [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
          [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        ),
        accent: applyOpacityVal("--accent"),
        "accent-foreground": applyOpacityVal("--accent-foreground"),
        ring: applyOpacityVal("--ring"),
        background: applyOpacityVal("--background"),
      },
      ringColor: { ring: applyOpacityVal("--ring") },
      ringOffsetColor: { background: applyOpacityVal("--background") },
      scale: { 175: "1.75", 200: "2" },
      minWidth: minWidthFromTheme,
      // Simple 20 column grid
      gridTemplateColumns: { 20: "repeat(20, minmax(0, 1fr))" },
      // Simple 20 row grid
      gridTemplateRows: { 20: "repeat(20, minmax(0, 1fr))" },
      gridColumn: {
        "span-13": "span 13 / span 13",
        "span-14": "span 14 / span 14",
        "span-15": "span 15 / span 15",
        "span-16": "span 16 / span 16",
        "span-17": "span 17 / span 17",
        "span-18": "span 18 / span 18",
        "span-19": "span 19 / span 19",
        "span-20": "span 20 / span 20",
      },
      gridRow: {
        "span-7": "span 7 / span 7",
        "span-8": "span 8 / span 8",
        "span-9": "span 9 / span 9",
        "span-10": "span 10 / span 10",
        "span-11": "span 11 / span 11",
        "span-12": "span 12 / span 12",
        "span-13": "span 13 / span 13",
        "span-14": "span 14 / span 14",
        "span-15": "span 15 / span 15",
        "span-16": "span 16 / span 16",
        "span-17": "span 17 / span 17",
        "span-18": "span 18 / span 18",
        "span-19": "span 19 / span 19",
        "span-20": "span 20 / span 20",
      },
      // prettier-ignore
      gridColumnStart: {13:'13',14:'14',15:'15',16:'16',17:'17',18:'18',19:'19',20:'20',21:'21',},
      // prettier-ignore
      gridRowStart: {8:'8',9:'9',10:'10',11:'11',12:'12',13:'13',14:'14',15:'15',16:'16',17:'17',18:'18',19:'19',20:'20',21:'21',},
      // prettier-ignore
      gridColumnEnd: {13:'13',14:'14',15:'15',16:'16',17:'17',18:'18',19:'19',20:'20',21:'21',},
      // prettier-ignore
      gridRowEnd: { 8: '8', 9: '9', 10: '10', 11: '11', 12: '12', 13: '13', 14: '14', 15: '15', 16: '16', 17: '17', 18: '18', 19: '19', 20: '20', 21: '21' },
      typography: typographyFromTheme,
    },
  },
  plugins: [
    typography,
    headlessui,
    scrimGradients,
    animate,
    plugin(registerTailwindVariants),
  ],
} satisfies Omit<Config, "content"> as Omit<Config, "content">;
