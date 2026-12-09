/**
 * docs/styling/1-colouring/2-components/_demos/docs-toolbar-frame.tsx
 * Shows the docs toolbar frame component in the shared Styling gallery.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// COMPONENTS
import * as React from "react";
import { DocsToolbarFrame } from "../../../../../src/components/docs/toolbar-frame.js";

/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

/**
 * Renders the docs toolbar frame component example.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo(): React.JSX.Element {
  return (
    <DocsToolbarFrame>
      <span>Document toolbar</span>
    </DocsToolbarFrame>
  );
}

export const exampleCode =
  "import { DocsToolbarFrame } from '@terra-symposium/styling/ui';\n\n<DocsToolbarFrame><span>Document toolbar</span></DocsToolbarFrame>";
