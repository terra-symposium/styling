/**
 * docs/styling/1-colouring/2-components/_demos/textarea.tsx
 * Shows the textarea component in the shared Styling gallery.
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
 * Renders the textarea component example.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo(): React.JSX.Element {
  return <UI.Textarea placeholder="Write a short note…" rows={2} />;
}

export const exampleCode =
  "import { Textarea } from '@terra-symposium/styling/ui';\n\n<Textarea placeholder='Write a short note…' rows={2} />";
