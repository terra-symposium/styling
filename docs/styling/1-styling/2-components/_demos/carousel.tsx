/**
 * docs/styling/1-colouring/2-components/_demos/carousel.tsx
 * Shows the carousel component in the shared Styling gallery.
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
 * Renders the carousel component example.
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
    <UI.Carousel className="w-64">
      <UI.CarouselContent>
        <UI.CarouselItem>First slide</UI.CarouselItem>
        <UI.CarouselItem>Second slide</UI.CarouselItem>
      </UI.CarouselContent>
      <UI.CarouselPrev
        variant={
          variant as React.ComponentProps<typeof UI.CarouselPrev>["variant"]
        }
      />
      <UI.CarouselNext />
    </UI.Carousel>
  );
}

export const exampleCode =
  "import { Carousel, CarouselContent, CarouselItem, CarouselPrev, CarouselNext } from '@terra-symposium/styling/ui';\n\n<Carousel className='w-64'><CarouselContent><CarouselItem>First slide</CarouselItem><CarouselItem>Second slide</CarouselItem></CarouselContent><CarouselPrev /><CarouselNext /></Carousel>";
