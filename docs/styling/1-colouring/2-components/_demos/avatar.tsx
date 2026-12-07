/**
 * docs/styling/1-colouring/2-components/_demos/avatar.tsx
 * Shows the avatar component in the shared Styling gallery.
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
 * Renders the avatar component example.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo(): React.JSX.Element {
  return <UI.UserAvatar user={{ id: "kai", name: "Kai" }} />;
}

export const exampleCode =
  "import { UserAvatar } from '@terra-symposium/styling/ui';\n\n<UserAvatar user={{ id: 'kai', name: 'Kai' }} />";
