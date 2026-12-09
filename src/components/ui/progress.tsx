/**
 * src/components/ui/progress.tsx
 * https://ui.shadcn.com/docs/components/progress
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../../lib/cn.js";

// COMPONENTS
import * as ProgressPrimitive from "@radix-ui/react-progress";
import * as React from "react";

// TYPES
import type { ComponentProps } from "react";


/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

/**
 * Radix progress bar that maps non-finite values to zero and supplies a default
 * accessible label when neither `aria-label` nor `aria-labelledby` is provided.
 *
 * @param className - Additional classes applied to the progress root.
 * @param val - Current progress value; non-finite numbers are normalized to zero.
 * @param rootAttrs - Remaining Radix root and accessible naming attributes.
 *
 * @return A progressbar root and its visual indicator.
 * @docsId progress
 * @docsUseWhen Provide a label and an understandable progress value.
 * @docsDont Avoid nested divs imitating a progress bar; use Progress for its shared styling and behavior.
 */
// @terra-test-source styling.components.ui.progress
export function Progress({
  className,
  value: val,
  ...rootAttrs
}: ComponentProps<typeof ProgressPrimitive.Root> & {
  value?: number | null;
}): React.JSX.Element {
  const progressVal = val == null ? val : Number.isFinite(val) ? val : 0;
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={progressVal}
      aria-label={
        rootAttrs["aria-label"] ??
        (rootAttrs["aria-labelledby"] ? undefined : "Progress")
      }
      className={cn(
        "relative h-4 w-full overflow-hidden rounded border border-primary-7 bg-primary-4",
        className,
      )}
      {...rootAttrs}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="size-full flex-1 bg-primary-9 transition-all"
        style={{
          transform: `translateX(-${100 - (typeof progressVal === "number" ? progressVal : 0)}%)`,
        }}
      />
    </ProgressPrimitive.Root>
  );
}
