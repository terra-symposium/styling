/**
 * docs/styling/1-colouring/2-components/_demos/slider.tsx
 * Shows the slider component in the shared Styling gallery.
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
 * Renders the slider component example.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo(): React.JSX.Element {
  return (
    <UI.Slider
      defaultValue={[55]}
      max={100}
      aria-label="Volume"
      className="w-48"
    />
  );
}

export const exampleCode =
  "import { Slider } from '@terra-symposium/styling/ui';\n\n<Slider defaultValue={[55]} max={100} aria-label='Volume' className='w-48' />";
