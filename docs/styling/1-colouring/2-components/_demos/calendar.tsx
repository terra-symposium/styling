/**
 * docs/styling/1-colouring/2-components/_demos/calendar.tsx
 * Shows the calendar component in the shared Styling gallery.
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
 * Renders the calendar component example.
 *
 * @return Renders the example and returns its React element.
 */
export default function Demo(): React.JSX.Element {
  return <UI.Calendar mode="single" defaultMonth={new Date(2025, 0, 1)} />;
}

export const exampleCode =
  "import { Calendar } from '@terra-symposium/styling/ui';\n\n<Calendar mode='single' defaultMonth={new Date(2025, 0, 1)} />";
