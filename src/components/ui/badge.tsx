/**
 * src/components/ui/badge.tsx
 * https://ui.shadcn.com/docs/components/badge
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../../lib/cn.js";
import { cva } from "class-variance-authority";

// COMPONENTS
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

// DATA
import { FOCUS_VISIBLE_VARIANTS, SURFACE_VARIANTS } from "./variants.js";

// TYPES
import type { SurfaceMatrixVariant, UiColor, UiSize } from "./types.js";

/*//////////////////////////////////////////////////
TYPES
//////////////////////////////////////////////////*/

/**
 * Surface and solid-color variants accepted by the shared Badge component.
 */
type BadgeVariant = SurfaceMatrixVariant | `${UiColor}-default`;

const BADGE_COLORS: readonly UiColor[] = [
  "primary",
  "secondary",
  "gray",
  "destructive",
  "success",
  "caution",
];
const BADGE_TREATMENTS = [
  "default",
  "outline",
  "ghost",
  "tonal",
  "saturated",
  "glass",
] as const;
const badgeVariantVals: Record<BadgeVariant | UiColor, string> = {} as Record<
  BadgeVariant | UiColor,
  string
>;
for (const color of BADGE_COLORS) {
  for (const treatment of BADGE_TREATMENTS) {
    const surfaceVariant =
      treatment === "default"
        ? (`${color}-default` as BadgeVariant)
        : (`${color}-${treatment}` as BadgeVariant);
    badgeVariantVals[surfaceVariant] = SURFACE_VARIANTS({
      variant: surfaceVariant,
    });
  }
  badgeVariantVals[color] = SURFACE_VARIANTS({ variant: color });
}
export const BADGE_VARIANT_VALUES = badgeVariantVals;


/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

// @terra-test-source styling.components.ui.badge
/**
 * Renders a badge using the selected palette, size, and shape.
 *
 * @param className - Additional classes applied to the badge.
 * @param variant - Palette and surface treatment for the badge.
 * @param size - Text and padding size preset.
 * @param rounded - Corner radius variant.
 * @param asChild - Whether to render the child element through Radix Slot.
 * @param attrs - Remaining HTML attributes forwarded to the rendered element.
 *
 * @return The styled badge element.
 * @docsId badge
 * @docsUseWhen Use a short status label; color alone should not carry the meaning.
 * @docsDont Do not replace it with a styled span when shared styling or behavior is needed; use Badge.
 */
// @terra-test-source styling.components.ui.badge
function Badge({
  className,
  variant = "primary-default",
  size,
  rounded,
  asChild = false,
  ...attrs
}: React.HTMLAttributes<HTMLDivElement> & {
  variant?: BadgeVariant;
  asChild?: boolean;
  size?: UiSize;
  rounded?: "full" | "md" | "sm" | "none";
}): React.JSX.Element {
  // hygiene-ignore single-use -- JSX needs this capitalized binding to select Slot or span without changing the element factory.
  const Comp = asChild ? Slot : "span";
  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(
        cva(
          "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent font-medium whitespace-nowrap transition-all has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-red-700 aria-invalid:ring-red-700/20 dark:aria-invalid:ring-red-700/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
          {
            variants: {
              variant: {
                ...BADGE_VARIANT_VALUES,
              },
              size: {
                xs: "px-1.5 py-0.5 text-[0.65rem]",
                sm: "px-2 py-1 text-xs",
                md: "px-3 py-1.5 text-sm",
                lg: "px-4 py-2 text-base",
                xl: "px-5 py-2.5 text-lg font-bold",
              },
              rounded: {
                full: "rounded-full",
                md: "rounded-md",
                sm: "rounded-sm",
                none: "rounded-none",
              },
            },
            defaultVariants: {
              variant: "primary",
              size: "md",
              rounded: "full",
            },
          },
        )({ variant, size, rounded, className }),
        FOCUS_VISIBLE_VARIANTS(),
      )}
      {...attrs}
    />
  );
}
Badge.displayName = "Badge";
/**
 * @docsId badge
 * @docsUseWhen Use a short status label; color alone should not carry the meaning.
 * @docsDont Avoid a styled span; use Badge for its shared styling and behavior.
 */
export { Badge };
