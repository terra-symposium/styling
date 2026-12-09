/**
 * docs/styling/1-colouring/2-components/_demos/toggle.tsx
 * Shows the toggle component in the shared Styling gallery.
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
 * Renders the toggle component example.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo(): React.JSX.Element {
  return (
    <UI.Toggle aria-label="Bold" defaultPressed>
      Bold
    </UI.Toggle>
  );
}

export const exampleCode =
  "import { Toggle } from '@terra-symposium/styling/ui';\n\n<Toggle aria-label='Bold' defaultPressed>Bold</Toggle>";
