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
// @terra-test-source styling.components.ui.spinner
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
/**
 * @docsId spinner
 * @docsUseWhen Give an active spinner an accessible loading label or nearby status text.
 * @docsDont Avoid an unlabeled rotating icon or border; use Spinner for its shared styling and behavior.
 */
export { Spinner };
