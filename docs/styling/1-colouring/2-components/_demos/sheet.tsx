/**
 * docs/styling/1-colouring/2-components/_demos/sheet.tsx
 * Shows the sheet component in the shared Styling gallery.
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
 * Renders the sheet component example.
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
    <UI.Sheet>
      <UI.SheetTrigger asChild>
        <UI.Button size="sm">Open sheet</UI.Button>
      </UI.SheetTrigger>
      <UI.SheetContent
        variant={
          variant as React.ComponentProps<typeof UI.SheetContent>["variant"]
        }
      >
        <UI.SheetHeader>
          <UI.SheetTitle>Settings</UI.SheetTitle>
        </UI.SheetHeader>
      </UI.SheetContent>
    </UI.Sheet>
  );
}

export const exampleCode =
  "import { Sheet, SheetTrigger, Button, SheetContent, SheetHeader, SheetTitle } from '@terra-symposium/styling/ui';\n\n<Sheet><SheetTrigger asChild><Button size='sm'>Open sheet</Button></SheetTrigger><SheetContent><SheetHeader><SheetTitle>Settings</SheetTitle></SheetHeader></SheetContent></Sheet>";
