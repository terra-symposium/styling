/**
 * docs/styling/1-colouring/2-components/_demos/mapped-form-fields.tsx
 * Shows the mapped form fields component in the shared Styling gallery.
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
 * Renders the mapped form fields component example.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo(): React.JSX.Element {
  return (
    <UI.MappedFormFields
      fields={[
        {
          type: "input",
          name: "project",
          label: "Project name",
          defaultValue: "Styling",
        },
      ]}
    />
  );
}

export const exampleCode =
  "import { MappedFormFields } from '@terra-symposium/styling/ui';\n\n<MappedFormFields fields={[{ type: 'input', name: 'project', label: 'Project name', defaultValue: 'Styling' }]} />";
