/**
 * docs/styling/1-colouring/2-components/_demos/dropdown-menu.tsx
 * Shows the dropdown menu component in the shared Styling gallery.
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
 * Renders the dropdown menu component example.
 *
 * @param variant - Appearance variant selected in the workbench.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo({
  variant,
}: {
  variant?: string;
}): React.JSX.Element {
  return (
    <UI.DropdownMenu>
      <UI.DropdownMenuTrigger asChild>
        <UI.Button size="sm">Actions</UI.Button>
      </UI.DropdownMenuTrigger>
      <UI.DropdownMenuContent>
        <UI.DropdownMenuItem
          variant={variant === "default" ? undefined : "destructive"}
        >
          Rename
        </UI.DropdownMenuItem>
        <UI.DropdownMenuItem>Duplicate</UI.DropdownMenuItem>
      </UI.DropdownMenuContent>
    </UI.DropdownMenu>
  );
}

export const exampleCode =
  "import { DropdownMenu, DropdownMenuTrigger, Button, DropdownMenuContent, DropdownMenuItem } from '@terra-symposium/styling/ui';\n\n<DropdownMenu><DropdownMenuTrigger asChild><Button size='sm'>Actions</Button></DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Rename</DropdownMenuItem><DropdownMenuItem>Duplicate</DropdownMenuItem></DropdownMenuContent></DropdownMenu>";
