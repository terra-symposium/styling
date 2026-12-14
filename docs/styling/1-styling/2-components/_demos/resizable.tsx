/**
 * docs/styling/1-colouring/2-components/_demos/resizable.tsx
 * Shows the resizable component in the shared Styling gallery.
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
 * Renders the resizable component example.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo(): React.JSX.Element {
  return (
    <div className="flex h-24 w-64 rounded border">
      <div className="flex-1 p-2">Left</div>
      <UI.ResizableGrip withHandle />
      <div className="flex-1 p-2">Right</div>
    </div>
  );
}

export const exampleCode =
  "import { ResizableGrip } from '@terra-symposium/styling/ui';\n\n<div className='flex h-24 w-64 rounded border'><div className='flex-1 p-2'>Left</div><ResizableGrip withHandle /><div className='flex-1 p-2'>Right</div></div>";
