/**
 * src/components/ui/dropdown-menu.tsx
 * https://ui.shadcn.com/docs/components/dropdown-menu
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../../lib/cn.js";
import { createTerraPortal } from "./portal-container.js";
import { menuItemVariants } from "./variants.js";

// COMPONENTS
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import * as React from "react";
import {
  Checkmark as CheckIcon,
  ChevronRight as SubmenuIcon,
  CircleSolid as RadioIcon,
} from "@carbon/icons-react";

// DATA
import {
  MENU_ITEM,
  MENU_ITEM_INDICATOR,
  OVERLAY_MOTION_VARIANTS,
  OVERLAY_SURFACE_VARIANTS,
  RADIX_SIDE_POSITION_VARIANTS,
} from "./variants.js";

// TYPES
import type { VariantProps } from "class-variance-authority";

/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

const DropdownMenu = DropdownMenuPrimitive.Root;
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
const DropdownMenuGroup = DropdownMenuPrimitive.Group;
const DropdownMenuPortal = Object.assign(
  createTerraPortal(DropdownMenuPrimitive.Portal),
  {
    displayName: DropdownMenuPrimitive.Portal.displayName,
  },
);
const DropdownMenuSub = DropdownMenuPrimitive.Sub;
const DropdownMenuRadioGroup = Object.assign(DropdownMenuPrimitive.RadioGroup, {
  displayName: DropdownMenuPrimitive.RadioGroup.displayName,
});
const classes = {
  item: cn(
    "relative flex w-full cursor-default select-none items-center gap-x-2 rounded-sm px-2 py-1 text-sm outline-none focus:ring-0",
    MENU_ITEM,
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-50", // Disabled
  ),
  palette: cn(
    "rounded-md border p-1 focus:ring-0",
    OVERLAY_SURFACE_VARIANTS(),
    OVERLAY_MOTION_VARIANTS(),
    RADIX_SIDE_POSITION_VARIANTS(),
  ),
};


// hygiene-ignore single-use -- Keep DropdownMenuSubTriggerRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the trigger for a nested dropdown menu.
/**
 * Renders the trigger for a nested dropdown menu.
 * className: - Additional classes for the submenu trigger.
 * inset: - Whether the trigger aligns with inset menu items.
 * children: - Trigger label shown before the chevron.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the Radix trigger element.
 *
 * @return A submenu trigger with a trailing chevron.
 */
// @terra-test-source styling.components.ui.dropdown-menu.sub-trigger
function DropdownMenuSubTriggerRender(
  attrs: React.ComponentPropsWithoutRef<
    typeof DropdownMenuPrimitive.SubTrigger
  > & {
    inset?: boolean;
  },
  ref: React.ForwardedRef<
    React.ElementRef<typeof DropdownMenuPrimitive.SubTrigger>
  >,
): React.JSX.Element {
  const { className, inset, children, ...otherProps } = attrs;
  return (
    <DropdownMenuPrimitive.SubTrigger
      ref={ref}
      className={cn(
        classes.item,
        "gap-2 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        inset && "pl-8",
        className,
      )}
      {...otherProps}
    >
      {children}
      <SubmenuIcon className="ml-auto" aria-hidden="true" />
    </DropdownMenuPrimitive.SubTrigger>
  );
}

const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean;
  }
>(DropdownMenuSubTriggerRender);


// hygiene-ignore single-use -- Keep DropdownMenuSubContentRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the floating panel for a nested dropdown menu.
/**
 * Renders the floating panel for a nested dropdown menu.
 * className: - Additional classes for the submenu panel.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the Radix panel.
 *
 * @return The styled nested dropdown panel.
 */
// @terra-test-source styling.components.ui.dropdown-menu.sub-content
function DropdownMenuSubContentRender(
  attrs: React.ComponentPropsWithoutRef<
    typeof DropdownMenuPrimitive.SubContent
  >,
  ref: React.ForwardedRef<
    React.ElementRef<typeof DropdownMenuPrimitive.SubContent>
  >,
): React.JSX.Element {
  const { className, ...otherProps } = attrs;
  return (
    <DropdownMenuPrimitive.SubContent
      ref={ref}
      className={cn(
        classes.palette,
        "z-50 ml-1 min-w-32 origin-[--radix-dropdown-menu-content-transform-origin] overflow-hidden",
        className,
      )}
      {...otherProps}
    />
  );
}

const DropdownMenuSubContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(DropdownMenuSubContentRender);


// hygiene-ignore single-use -- Keep DropdownMenuContentRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the portaled main dropdown panel.
/**
 * Renders the portaled main dropdown panel.
 * className: - Additional classes for the panel surface.
 * collisionPadding: - Minimum distance from viewport edges.
 * sideOffset: - Distance between the trigger and menu panel.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the Radix content panel.
 *
 * @return A portaled dropdown panel.
 */
// @terra-test-source styling.components.ui.dropdown-menu.content
function DropdownMenuContentRender(
  attrs: React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>,
  ref: React.ForwardedRef<
    React.ElementRef<typeof DropdownMenuPrimitive.Content>
  >,
): React.JSX.Element {
  const {
    className,
    collisionPadding = 8,
    sideOffset = 4,
    ...otherProps
  } = attrs;
  return (
    <DropdownMenuPortal>
      <DropdownMenuPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cn(
          classes.palette,
          "z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-32 origin-[--radix-dropdown-menu-content-transform-origin] overflow-y-auto overflow-x-hidden text-sm",
          className,
        )}
        {...otherProps}
      />
    </DropdownMenuPortal>
  );
}

const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(DropdownMenuContentRender);


// hygiene-ignore single-use -- Keep DropdownMenuItemRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders an actionable menu item with shared visual variants.
/**
 * Renders an actionable menu item with shared visual variants.
 * className: - Additional classes for the menu item.
 * inset: - Whether the item aligns with an inset menu group.
 * variant: - Visual variant for the menu item.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the Radix menu item.
 *
 * @return The styled dropdown menu item.
 */
// @terra-test-source styling.components.ui.dropdown-menu.item
function DropdownMenuItemRender(
  attrs: React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> &
    VariantProps<typeof menuItemVariants> & { inset?: boolean },
  ref: React.ForwardedRef<React.ElementRef<typeof DropdownMenuPrimitive.Item>>,
): React.JSX.Element {
  const { className, inset, variant, ...otherProps } = attrs;
  return (
    <DropdownMenuPrimitive.Item
      ref={ref}
      className={cn(
        classes.item,
        menuItemVariants({ variant }),
        "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        inset && "pl-8",
        className,
      )}
      {...otherProps}
    />
  );
}

const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> &
    VariantProps<typeof menuItemVariants> & { inset?: boolean }
>(DropdownMenuItemRender);


// hygiene-ignore single-use -- Keep DropdownMenuCheckboxItemRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders a toggleable checkbox and its selected indicator.
/**
 * Renders a toggleable checkbox and its selected indicator.
 * className: - Additional classes for the checkbox item.
 * children: - Checkbox label content.
 * checked: - Checkbox state controlled by Radix.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the menu item.
 *
 * @return The checkbox menu item with a checkmark indicator.
 */
// @terra-test-source styling.components.ui.dropdown-menu.checkbox-item
function DropdownMenuCheckboxItemRender(
  attrs: React.ComponentPropsWithoutRef<
    typeof DropdownMenuPrimitive.CheckboxItem
  >,
  ref: React.ForwardedRef<
    React.ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>
  >,
): React.JSX.Element {
  const { className, children, checked, ...otherProps } = attrs;
  return (
    <DropdownMenuPrimitive.CheckboxItem
      ref={ref}
      className={cn(classes.item, "pl-8 pr-2", className)}
      checked={checked}
      {...otherProps}
    >
      <span className={MENU_ITEM_INDICATOR}>
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon className="size-4" aria-hidden="true" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
}

const DropdownMenuCheckboxItem = Object.assign(
  React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
  >(DropdownMenuCheckboxItemRender),
  { displayName: DropdownMenuPrimitive.CheckboxItem.displayName },
);


// hygiene-ignore single-use -- Keep DropdownMenuRadioItemRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders a radio option with its selected-state bullet.
/**
 * Renders a radio option with its selected-state bullet.
 * className: - Additional classes for the radio item.
 * children: - Radio option label content.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the menu item.
 *
 * @return The radio menu item with its selection indicator.
 */
// @terra-test-source styling.components.ui.dropdown-menu.radio-item
function DropdownMenuRadioItemRender(
  attrs: React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>,
  ref: React.ForwardedRef<
    React.ElementRef<typeof DropdownMenuPrimitive.RadioItem>
  >,
): React.JSX.Element {
  const { className, children, ...otherProps } = attrs;
  return (
    <DropdownMenuPrimitive.RadioItem
      ref={ref}
      className={cn(classes.item, "pl-8 pr-2", className)}
      {...otherProps}
    >
      <span className={MENU_ITEM_INDICATOR}>
        <DropdownMenuPrimitive.ItemIndicator>
          <RadioIcon className="size-1.5 fill-current" aria-hidden="true" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
}

const DropdownMenuRadioItem = Object.assign(
  React.forwardRef<
    React.ElementRef<typeof DropdownMenuPrimitive.RadioItem>,
    React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>
  >(DropdownMenuRadioItemRender),
  { displayName: DropdownMenuPrimitive.RadioItem.displayName },
);


// hygiene-ignore single-use -- Keep DropdownMenuLabelRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders a category heading, optionally aligned with inset entries.
/**
 * Renders a category heading, optionally aligned with inset entries.
 * className: - Additional classes for the label.
 * inset: - Whether the label aligns with inset menu items.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the Radix label.
 *
 * @return The dropdown menu section label.
 */
// @terra-test-source styling.components.ui.dropdown-menu.label
function DropdownMenuLabelRender(
  attrs: React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean;
  },
  ref: React.ForwardedRef<React.ElementRef<typeof DropdownMenuPrimitive.Label>>,
): React.JSX.Element {
  const { className, inset, ...otherProps } = attrs;
  return (
    <DropdownMenuPrimitive.Label
      ref={ref}
      className={cn(
        "px-2 py-1 text-sm font-semibold",
        inset && "pl-8",
        className,
      )}
      {...otherProps}
    />
  );
}

const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean;
  }
>(DropdownMenuLabelRender);


// hygiene-ignore single-use -- Keep DropdownMenuSeparatorRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the horizontal divider between dropdown sections.
/**
 * Renders the horizontal divider between dropdown sections.
 * className: - Additional classes for the separator.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the Radix separator.
 *
 * @return The dropdown menu separator line.
 */
// @terra-test-source styling.components.ui.dropdown-menu.separator
function DropdownMenuSeparatorRender(
  attrs: React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>,
  ref: React.ForwardedRef<
    React.ElementRef<typeof DropdownMenuPrimitive.Separator>
  >,
): React.JSX.Element {
  const { className, ...otherProps } = attrs;
  return (
    <DropdownMenuPrimitive.Separator
      ref={ref}
      data-slot="dropdown-menu-separator"
      className={cn("mx-1.5 my-1 h-px bg-primary-6", className)}
      {...otherProps}
    />
  );
}

const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(DropdownMenuSeparatorRender);


// hygiene-ignore single-use -- Keep DropdownMenuShortcutRender as a named React component to preserve its identity. TSDoc: Renders keyboard shortcut text after a dropdown menu label.
/**
 * Renders keyboard shortcut text after a dropdown menu label.
 * className: - Optional style overrides for the shortcut label.
 *
 * @param attrs - Remaining span attributes forwarded to the label.
 *
 * @return The styled dropdown keyboard shortcut.
 */
// @terra-test-source styling.components.ui.dropdown-menu.shortcut
function DropdownMenuShortcutRender(
  attrs: React.HTMLAttributes<HTMLSpanElement>,
): React.JSX.Element {
  const { className, ...otherProps } = attrs;
  return (
    <span
      className={cn("ml-auto text-xs tracking-widest opacity-60", className)}
      {...otherProps}
    />
  );
}

const DropdownMenuShortcut = Object.assign(DropdownMenuShortcutRender, {
  displayName: "DropdownMenuShortcut",
});
DropdownMenuTrigger.displayName = DropdownMenuPrimitive.Trigger.displayName;
DropdownMenuGroup.displayName = DropdownMenuPrimitive.Group.displayName;
DropdownMenuSub.displayName = DropdownMenuPrimitive.Sub.displayName;
DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";
DropdownMenuSubContent.displayName = "DropdownMenuSubContent";
DropdownMenuContent.displayName = "DropdownMenuContent";
DropdownMenuItem.displayName = "DropdownMenuItem";
DropdownMenuLabel.displayName = "DropdownMenuLabel";
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";
/**
 * @docsId dropdown-menu
 * @docsUseWhen Group related actions and keep destructive choices clearly named.
 * @docsDont Avoid positioned clickable divs under a trigger; use DropdownMenu for its shared styling and behavior.
 */
export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuRadioGroup,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
};
