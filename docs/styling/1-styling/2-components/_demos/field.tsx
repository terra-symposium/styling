/**
 * docs/styling/1-colouring/2-components/_demos/field.tsx
 * Shows the field component in the shared Styling gallery.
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
 * Renders the field component example.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo(): React.JSX.Element {
  return (
    <UI.Field>
      <UI.FieldLabel htmlFor="demo-field">Project name</UI.FieldLabel>
      <UI.Input id="demo-field" placeholder="My project" />
      <UI.FieldDescription>Visible to your team.</UI.FieldDescription>
    </UI.Field>
  );
}

export const exampleCode =
  "import { Field, FieldLabel, Input, FieldDescription } from '@terra-symposium/styling/ui';\n\n<Field><FieldLabel htmlFor='demo-field'>Project name</FieldLabel><Input id='demo-field' placeholder='My project' /><FieldDescription>Visible to your team.</FieldDescription></Field>";
