/**
 * docs/styling/1-colouring/2-components/_demos/fieldset.tsx
 * Shows the fieldset component in the shared Styling gallery.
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

// hygiene-ignore single-use -- The component demo loader discovers this file's default export dynamically. TSDoc: Renders a semantic group of related form controls.
/**
 * Renders a semantic group of related form controls.
 *
 * @return A fieldset with its accessible legend and controls.
 */
function FieldsetDemo(): React.JSX.Element {
  return (
    <UI.Fieldset className="grid max-w-sm gap-2 rounded-md border p-4">
      <UI.Legend>Contact preference</UI.Legend>
      <UI.RadioGroup defaultValue="email" className="grid gap-2">
        <UI.Label htmlFor="contact-email" className="flex items-center gap-2">
          <UI.RadioGroupItem id="contact-email" value="email" /> Email
        </UI.Label>
        <UI.Label htmlFor="contact-phone" className="flex items-center gap-2">
          <UI.RadioGroupItem id="contact-phone" value="phone" /> Phone
        </UI.Label>
      </UI.RadioGroup>
    </UI.Fieldset>
  );
}

export default FieldsetDemo;

export const exampleCode =
  "import { Fieldset, Legend } from '@terra-symposium/styling/ui';\n\n<Fieldset><Legend>Contact preference</Legend>{/* related controls */}</Fieldset>";
