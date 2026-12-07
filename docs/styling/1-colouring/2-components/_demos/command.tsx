/**
 * docs/styling/1-colouring/2-components/_demos/command.tsx
 * Shows the command component in the shared Styling gallery.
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
 * Renders the command component example.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo(): React.JSX.Element {
  return (
    <UI.Cmd className="max-w-xs rounded border">
      <UI.CmdInput placeholder="Search commands" />
      <UI.CmdList>
        <UI.CmdEmpty>No results.</UI.CmdEmpty>
        <UI.CmdGroup heading="Actions">
          <UI.CmdItem>Open project</UI.CmdItem>
        </UI.CmdGroup>
      </UI.CmdList>
    </UI.Cmd>
  );
}

export const exampleCode =
  "import { Cmd, CmdInput, CmdList, CmdEmpty, CmdGroup, CmdItem } from '@terra-symposium/styling/ui';\n\n<Cmd className='max-w-xs rounded border'><CmdInput placeholder='Search commands' /><CmdList><CmdEmpty>No results.</CmdEmpty><CmdGroup heading='Actions'><CmdItem>Open project</CmdItem></CmdGroup></CmdList></Cmd>";
