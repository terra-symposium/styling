/**
 * src/components/ui/collapsible.tsx
 * https://ui.shadcn.com/docs/components/collapsible
 * Accessible disclosure component built on Radix Collapsible.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// COMPONENTS
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";

// TYPES
import type * as React from "react";


/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

/**
 * Root for a disclosure that can expand or collapse its content.
 *
 * @param rootProps - Radix collapsible root props, including open state handlers.
 *
 * @return The collapsible root with the shared data slot.
 */
// @terra-test-source styling.components.ui.collapsible.root
function Collapsible(
  rootProps: React.ComponentProps<typeof CollapsiblePrimitive.Root>,
): React.JSX.Element {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...rootProps} />;
}


/**
 * Control that toggles the collapsible content.
 *
 * @param triggerProps - Radix trigger props.
 *
 * @return The collapsible trigger with the shared data slot.
 */
// @terra-test-source styling.components.ui.collapsible.trigger
function CollapsibleTrigger(
  triggerProps: React.ComponentProps<
    typeof CollapsiblePrimitive.CollapsibleTrigger
  >,
): React.JSX.Element {
  return (
    <CollapsiblePrimitive.CollapsibleTrigger
      data-slot="collapsible-trigger"
      {...triggerProps}
    />
  );
}


/**
 * Content region shown according to the collapsible's open state.
 *
 * @param contentProps - Radix collapsible content props.
 *
 * @return The collapsible content with the shared data slot.
 */
// @terra-test-source styling.components.ui.collapsible.content
function CollapsibleContent(
  contentProps: React.ComponentProps<
    typeof CollapsiblePrimitive.CollapsibleContent
  >,
): React.JSX.Element {
  return (
    <CollapsiblePrimitive.CollapsibleContent
      data-slot="collapsible-content"
      {...contentProps}
    />
  );
}
/**
 * @docsId collapsible
 * @docsUseWhen Use a trigger that describes the hidden content; Enter and Space toggle it.
 * @docsDont Avoid a click handler and hidden div; use Collapsible for its shared styling and behavior.
 */
export { Collapsible, CollapsibleTrigger, CollapsibleContent };
