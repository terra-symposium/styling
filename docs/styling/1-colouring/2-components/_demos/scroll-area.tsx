/**
 * docs/styling/1-colouring/2-components/_demos/scroll-area.tsx
 * Shows the scroll area component in the shared Styling gallery.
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
 * Renders the scroll area component example.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo(): React.JSX.Element {
  return (
    <UI.ScrollArea className="h-24 w-60 rounded border p-2">
      <div className="h-44">Scroll this region to see more content.</div>
    </UI.ScrollArea>
  );
}

export const exampleCode =
  "import { ScrollArea } from '@terra-symposium/styling/ui';\n\n<ScrollArea className='h-24 w-60 rounded border p-2'><div className='h-44'>Scroll this region to see more content.</div></ScrollArea>";
