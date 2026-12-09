/**
 * docs/styling/1-colouring/2-components/_demos/context-menu.tsx
 * Shows the context menu component in the shared Styling gallery.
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
 * Renders the context menu component example.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo(): React.JSX.Element {
  return (
    <UI.CtxMenu>
      <UI.CtxMenuTrigger className="rounded border p-3">
        Right click here
      </UI.CtxMenuTrigger>
      <UI.CtxMenuContent>
        <UI.CtxMenuItem>Copy</UI.CtxMenuItem>
      </UI.CtxMenuContent>
    </UI.CtxMenu>
  );
}

export const exampleCode =
  "import { CtxMenu, CtxMenuTrigger, CtxMenuContent, CtxMenuItem } from '@terra-symposium/styling/ui';\n\n<CtxMenu><CtxMenuTrigger className='rounded border p-3'>Right click here</CtxMenuTrigger><CtxMenuContent><CtxMenuItem>Copy</CtxMenuItem></CtxMenuContent></CtxMenu>";
