/**
 * docs/styling/1-colouring/2-components/_demos/tooltip.tsx
 * Shows the tooltip component in the shared Styling gallery.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// COMPONENTS
import * as React from "react";

// DATA
import * as UI from "../../../../../src/components/ui/index.js";

/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

/**
 * Renders the tooltip component example.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo(): React.JSX.Element {
  return (
    <UI.TooltipProvider>
      <UI.Tooltip>
        <UI.TooltipTrigger asChild>
          <UI.Button size="sm">Hover or focus</UI.Button>
        </UI.TooltipTrigger>
        <UI.TooltipContent>More information</UI.TooltipContent>
      </UI.Tooltip>
    </UI.TooltipProvider>
  );
}

export const exampleCode =
  "import { TooltipProvider, Tooltip, TooltipTrigger, Button, TooltipContent } from '@terra-symposium/styling/ui';\n\n<TooltipProvider><Tooltip><TooltipTrigger asChild><Button size='sm'>Hover or focus</Button></TooltipTrigger><TooltipContent>More information</TooltipContent></Tooltip></TooltipProvider>";
