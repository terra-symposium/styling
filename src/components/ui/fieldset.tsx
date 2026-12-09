/**
 * src/components/ui/fieldset.tsx
 * Shared semantic fieldset and legend components.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../../lib/cn.js";

// COMPONENTS
import * as React from "react";

/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

/**
 * Groups related form controls while preserving native fieldset behavior.
 *
 * @param props Native fieldset attributes and optional shared styling classes.
 * @param ref Ref forwarded to the native fieldset.
 *
 * @return A styled semantic fieldset.
 */
const Fieldset = React.forwardRef<
  HTMLFieldSetElement,
  React.FieldsetHTMLAttributes<HTMLFieldSetElement>
>(
  /**
   * Renders a fieldset with its optional class and native attributes.
   *
   * @param className Optional classes added to the fieldset.
   * @param props Remaining native fieldset attributes.
   * @param ref Forwarded reference to the fieldset element.
   *
   * @return The styled fieldset element.
   */
  function FieldsetRender({ className, ...props }, ref): React.JSX.Element {
    return (
      <fieldset
        data-slot="fieldset"
        className={cn("min-w-0", className)}
        ref={ref}
        {...props}
      />
    );
  },
);
Fieldset.displayName = "Fieldset";

/**
 * Labels a fieldset with the shared legend treatment.
 *
 * @param props Native legend attributes and optional shared styling classes.
 * @param ref Ref forwarded to the native legend.
 *
 * @return A styled semantic legend.
 */
const Legend = React.forwardRef<
  HTMLLegendElement,
  React.HTMLAttributes<HTMLLegendElement>
>(
  /**
   * Renders a legend with its optional class and native attributes.
   *
   * @param className Optional classes added to the legend.
   * @param props Remaining native legend attributes.
   * @param ref Forwarded reference to the legend element.
   *
   * @return The styled legend element.
   */
  function LegendRender({ className, ...props }, ref): React.JSX.Element {
    return (
      <legend
        data-slot="legend"
        className={cn("font-medium", className)}
        ref={ref}
        {...props}
      />
    );
  },
);
Legend.displayName = "Legend";

/**
 * @docsId fieldset
 * @docsUseWhen Group related controls with a legend so the relationship is available to assistive technology.
 * @docsDont Avoid a styled div grouping form controls; use Fieldset for its shared styling and behavior.
 */
export { Fieldset, Legend };
