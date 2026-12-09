/**
 * src/components/ui/select.tsx
 * https://ui.shadcn.com/docs/components/select
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../../lib/cn.js";
import { createTerraPortal } from "./portal-container.js";

// COMPONENTS
import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import {
  ChevronDown as ChevronDownIcon,
  ChevronUp as ChevronUpIcon,
} from "@carbon/icons-react";

// DATA
import {
  FORM_CONTROL_VARIANTS,
  OVERLAY_MOTION_VARIANTS,
  OVERLAY_SURFACE_VARIANTS,
  RADIX_SIDE_POSITION_VARIANTS,
} from "./variants.js";

// TYPES
import type { FormControlVariant, SelectSize } from "./types.js";

/*//////////////////////////////////////////////////
CONFIG
//////////////////////////////////////////////////*/

const SelectSizeCtx = React.createContext<SelectSize>("default");
SelectSizeCtx.displayName = "SelectSizeCtx";
const SelectPortal = createTerraPortal(SelectPrimitive.Portal);


/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

/**
 * Root select component that manages open state and value.
 *
 * @param attrs - Remaining Radix root attributes forwarded to the primitive.
 * @param size - Visual size variant applied to the select trigger and its option list.
 *
 * @return A Radix Select root used to compose trigger and content.
 */
// @terra-test-source styling.components.ui.select.root
function Select({
  size = "default",
  ...attrs
}: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Root> & {
  size?: SelectSize;
}): React.JSX.Element {
  return (
    <SelectSizeCtx.Provider value={size}>
      <SelectPrimitive.Root {...attrs} />
    </SelectSizeCtx.Provider>
  );
}

/**
 * Group wrapper for related select options.
 *
 * @returns A grouping element for related select options.
 */
const SelectGroup = SelectPrimitive.Group;

/**
 * Displays the selected value or placeholder inside the trigger.
 *
 * @returns A read-only value container for the current selection.
 */
const SelectVal = SelectPrimitive.Value;


// hygiene-ignore single-use -- Keep SelectTriggerRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the select trigger using the inherited size and chosen variant.
/**
 * Renders the select trigger using the inherited size and chosen variant.
 *
 * @param attrs - Trigger props, size, width, and variant options.
 * @param ref - Forwarded reference to the trigger button.
 *
 * @return The trigger and its optional dropdown chevron.
 */
// @terra-test-source styling.components.ui.select.trigger-render
function SelectTriggerRender(
  attrs: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
    hideChevron?: boolean;
    size?: SelectSize;
    width?: "fit" | "full";
    variant?: FormControlVariant | "default" | "ghost";
  },
  ref: React.ForwardedRef<React.ElementRef<typeof SelectPrimitive.Trigger>>,
): React.JSX.Element {
  const {
    className,
    children,
    hideChevron = false,
    size = "default",
    variant = "default",
    width = "full",
    ...otherAttrs
  } = attrs;
  const resolvedSize = [size, React.useContext(SelectSizeCtx)][
    Number(size === "default")
  ];
  return (
    <SelectPrimitive.Trigger
      ref={ref}
      className={cn(
        "items-center justify-between text-nowrap data-[placeholder]:text-primary-11 [&>span]:line-clamp-1",
        FORM_CONTROL_VARIANTS({
          variant:
            variant === "default"
              ? "primary"
              : variant === "ghost"
                ? "primary-ghost"
                : variant,
          size: resolvedSize === "default" ? "md" : resolvedSize,
        }),
        width === "fit" ? "w-fit" : "w-full",
        (variant === "ghost" || variant.endsWith("-ghost")) &&
          "enabled:hover:bg-primary-3",
        className,
      )}
      {...otherAttrs}
    >
      {children}
      {!hideChevron && (
        <SelectPrimitive.Icon asChild>
          <ChevronDownIcon className="size-4 opacity-50" aria-hidden="true" />
        </SelectPrimitive.Icon>
      )}
    </SelectPrimitive.Trigger>
  );
}

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
    hideChevron?: boolean;
    size?: SelectSize;
    width?: "fit" | "full";
    variant?: FormControlVariant | "default" | "ghost";
  }
>(SelectTriggerRender);


// hygiene-ignore single-use -- Keep SelectScrollUpButtonRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the control that scrolls the option list toward its start.
/**
 * Renders the control that scrolls the option list toward its start.
 *
 * @param attrs - Radix button attributes and optional class name.
 * @param ref - Forwarded reference to the scroll-up button.
 *
 * @return The labeled scroll-up control.
 */
// @terra-test-source styling.components.ui.select.scroll-up-render
function SelectScrollUpButtonRender(
  attrs: React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>,
  ref: React.ForwardedRef<
    React.ElementRef<typeof SelectPrimitive.ScrollUpButton>
  >,
): React.JSX.Element {
  const { className, ...otherAttrs } = attrs;
  return (
    <SelectPrimitive.ScrollUpButton
      ref={ref}
      aria-label="Scroll up"
      className={cn(
        "flex cursor-default items-center justify-center py-1",
        className,
      )}
      {...otherAttrs}
    >
      <ChevronUpIcon className="size-4" aria-hidden="true" />
    </SelectPrimitive.ScrollUpButton>
  );
}

const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(SelectScrollUpButtonRender);


// hygiene-ignore single-use -- Keep SelectScrollDownButtonRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the control that scrolls the option list toward its end.
/**
 * Renders the control that scrolls the option list toward its end.
 *
 * @param attrs - Radix button attributes and optional class name.
 * @param ref - Forwarded reference to the scroll-down button.
 *
 * @return The labeled scroll-down control.
 */
// @terra-test-source styling.components.ui.select.scroll-down-render
function SelectScrollDownButtonRender(
  attrs: React.ComponentPropsWithoutRef<
    typeof SelectPrimitive.ScrollDownButton
  >,
  ref: React.ForwardedRef<
    React.ElementRef<typeof SelectPrimitive.ScrollDownButton>
  >,
): React.JSX.Element {
  const { className, ...otherAttrs } = attrs;
  return (
    <SelectPrimitive.ScrollDownButton
      ref={ref}
      aria-label="Scroll down"
      className={cn(
        "flex cursor-default items-center justify-center py-1",
        className,
      )}
      {...otherAttrs}
    >
      <ChevronDownIcon className="size-4" aria-hidden="true" />
    </SelectPrimitive.ScrollDownButton>
  );
}

const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(SelectScrollDownButtonRender);


// hygiene-ignore single-use -- Keep SelectContentRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders option groups with optional portal placement and scroll controls.
/**
 * Renders option groups with optional portal placement and scroll controls.
 *
 * @param attrs - Radix panel props, children, placement, and portal choice.
 * @param ref - Forwarded reference to the option panel.
 *
 * @return The scrollable option panel, optionally rendered in a portal.
 */
// @terra-test-source styling.components.ui.select.content-render
function SelectContentRender(
  attrs: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content> & {
    portalled?: boolean;
  },
  ref: React.ForwardedRef<React.ElementRef<typeof SelectPrimitive.Content>>,
): React.JSX.Element {
  const {
    className,
    children,
    portalled = true,
    position = "popper",
    ...otherAttrs
  } = attrs;
  const content = (
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        "relative z-[110] max-h-[--radix-select-content-available-height] min-w-32 origin-[--radix-select-content-transform-origin]",
        "overflow-y-auto overflow-x-hidden rounded-md border",
        OVERLAY_SURFACE_VARIANTS(),
        OVERLAY_MOTION_VARIANTS(),
        RADIX_SIDE_POSITION_VARIANTS(),
        position === "popper" &&
          "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className,
      )}
      position={position}
      {...otherAttrs}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          "p-1",
          position === "popper" &&
            "min-h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]",
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  );
  return portalled ? <SelectPortal>{content}</SelectPortal> : content;
}

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content> & {
    portalled?: boolean;
  }
>(SelectContentRender);


// hygiene-ignore single-use -- Keep SelectLabelRender as a named React component to preserve its identity. TSDoc: Renders a group heading above related select options.
/**
 * Renders a group heading above related select options.
 *
 * @param attrs - Radix label attributes and optional class name.
 * @param ref - Forwarded reference to the option group label.
 *
 * @return The styled option group label.
 */
// @terra-test-source styling.components.ui.select.label-render
function SelectLabelRender(
  attrs: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>,
  ref: React.ForwardedRef<React.ElementRef<typeof SelectPrimitive.Label>>,
): React.JSX.Element {
  const { className, ...otherAttrs } = attrs;
  return (
    <SelectPrimitive.Label
      ref={ref}
      className={cn("py-1.5 pl-8 pr-2 text-sm font-semibold", className)}
      {...otherAttrs}
    />
  );
}

const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(SelectLabelRender);


// hygiene-ignore single-use -- Keep SelectItemRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders a selectable option with size and selection styling.
/**
 * Renders a selectable option with size and selection styling.
 *
 * @param attrs - Radix option props, label children, and optional icon.
 * @param ref - Forwarded reference to the option element.
 *
 * @return A selectable option row with an optional leading icon.
 */
// @terra-test-source styling.components.ui.select.item-render
function SelectItemRender(
  attrs: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item> & {
    icon?: React.ReactNode;
  },
  ref: React.ForwardedRef<React.ElementRef<typeof SelectPrimitive.Item>>,
): React.JSX.Element {
  const { className, children, icon, ...otherAttrs } = attrs;
  return (
    <SelectPrimitive.Item
      ref={ref}
      className={cn(
        "group flex w-full cursor-default select-none items-center rounded-sm outline-none data-[disabled]:pointer-events-none data-[highlighted]:text-primary-10 data-[state=checked]:text-primary-10 data-[disabled]:opacity-50 dark:data-[highlighted]:text-primary-12 dark:data-[state=checked]:text-primary-12",
        (
          {
            xs: "px-2 py-1 text-xs",
            sm: "px-3 py-1.5 text-sm",
            default: "px-3 py-2 text-sm",
            md: "px-3 py-2 text-sm",
            lg: "px-4 py-2 text-base",
            xl: "px-4 py-3 text-lg",
          } as const satisfies Record<SelectSize, string>
        )[React.useContext(SelectSizeCtx)],
        className,
      )}
      {...otherAttrs}
    >
      <SelectPrimitive.ItemText>
        <span className="flex min-w-0 items-center gap-2">
          {icon && (
            <span className="flex size-4 shrink-0 items-center justify-center">
              {icon}
            </span>
          )}
          <span className="min-w-0 truncate">{children}</span>
        </span>
      </SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item> & {
    icon?: React.ReactNode;
  }
>(SelectItemRender);


// hygiene-ignore single-use -- Keep SelectSeparatorRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the divider between logical groups of select options.
/**
 * Renders the divider between logical groups of select options.
 *
 * @param attrs - Radix separator attributes and optional class name.
 * @param ref - Forwarded reference to the separator element.
 *
 * @return The option list separator line.
 */
// @terra-test-source styling.components.ui.select.separator-render
function SelectSeparatorRender(
  attrs: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>,
  ref: React.ForwardedRef<React.ElementRef<typeof SelectPrimitive.Separator>>,
): React.JSX.Element {
  const { className, ...otherAttrs } = attrs;
  return (
    <SelectPrimitive.Separator
      ref={ref}
      className={cn("-mx-1 my-1 h-px border-t border-primary-6", className)}
      {...otherAttrs}
    />
  );
}

const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(SelectSeparatorRender);
SelectGroup.displayName = SelectPrimitive.Group.displayName;
SelectVal.displayName = SelectPrimitive.Value.displayName;
SelectTrigger.displayName = "SelectTrigger";
SelectScrollUpButton.displayName = "SelectScrollUpButton";
SelectScrollDownButton.displayName = "SelectScrollDownButton";
SelectContent.displayName = "SelectContent";
SelectLabel.displayName = "SelectLabel";
SelectItem.displayName = "SelectItem";
SelectSeparator.displayName = "SelectSeparator";
/**
 * @docsId select
 * @docsUseWhen Use for a bounded option set and label the trigger.
 * @docsDont Avoid a button and custom option list; use Select for its shared styling and behavior.
 */
export {
  Select,
  SelectGroup,
  SelectVal,
  SelectVal as SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
};
