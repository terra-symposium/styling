/**
 * docs/styling/1-colouring/2-components/_demos/collapsible.tsx
 * Shows the collapsible component in the shared Styling gallery.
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
 * Renders the collapsible component example.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo(): React.JSX.Element {
  return (
    <UI.Collapsible>
      <UI.CollapsibleTrigger asChild>
        <UI.Button size="sm">Show details</UI.Button>
      </UI.CollapsibleTrigger>
      <UI.CollapsibleContent>Additional information</UI.CollapsibleContent>
    </UI.Collapsible>
  );
}

export const exampleCode =
  "import { Collapsible, CollapsibleTrigger, Button, CollapsibleContent } from '@terra-symposium/styling/ui';\n\n<Collapsible><CollapsibleTrigger asChild><Button size='sm'>Show details</Button></CollapsibleTrigger><CollapsibleContent>Additional information</CollapsibleContent></Collapsible>";
