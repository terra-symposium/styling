/**
 * src/components/ui/spinner.tsx
 * https://ui.shadcn.com/docs/components/spinner
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../../lib/cn.js";

// COMPONENTS
import { Renew as LoadIcon } from "@carbon/icons-react";

/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

/**
 * Small SVG loading indicator with status semantics.
 *
 * @param className - Additional classes applied to the loading icon.
 * @param svgAttrs - Remaining SVG attributes forwarded to the icon.
 *
 * @return An SVG status icon labelled `Loading`.
 */
function Spinner({
  className,
  ...svgAttrs
}: React.ComponentProps<"svg">): React.JSX.Element {
  return (
    <LoadIcon
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...svgAttrs}
    />
  );
}
Spinner.displayName = "Spinner";
export { Spinner };
