/**
 * src/components/ui/context-menu.tsx
 * https://ui.shadcn.com/docs/components/context-menu
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../../lib/cn.js";
import { createTerraPortal } from "./portal-container.js";
import { menuItemVariants } from "./variants.js";

// COMPONENTS
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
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

const CtxMenu = ContextMenuPrimitive.Root;
const CtxMenuTrigger = ContextMenuPrimitive.Trigger;
const CtxMenuGroup = Object.assign(ContextMenuPrimitive.Group, {
  displayName: ContextMenuPrimitive.Group.displayName,
});
const CtxMenuPortal = Object.assign(
  createTerraPortal(ContextMenuPrimitive.Portal),
  {
    displayName: ContextMenuPrimitive.Portal.displayName,
  },
);
const CtxMenuSub = ContextMenuPrimitive.Sub;
const CtxMenuRadioGroup = Object.assign(ContextMenuPrimitive.RadioGroup, {
  displayName: ContextMenuPrimitive.RadioGroup.displayName,
});
const classes = {
  item: cn(
    "relative flex cursor-default select-none items-center rounded-sm px-2 py-1 text-sm outline-none focus:ring-0",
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


// hygiene-ignore single-use -- Keep ContextMenuSubTriggerRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders a context menu sub-trigger item with chevron indicator.
/**
 * Renders a context menu sub-trigger item with chevron indicator.
 * className: - Additional classes for the submenu trigger.
 * variant: - Visual variant for the submenu trigger.
 * inset: - Whether the label aligns with inset menu items.
 * children: - Label content rendered before the chevron.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the Radix trigger element.
 *
 * @return A submenu trigger with its chevron indicator.
 */
// @terra-test-source styling.components.ui.context-menu.sub-trigger
function CtxMenuSubTriggerRender(
  attrs: React.ComponentPropsWithoutRef<
    typeof ContextMenuPrimitive.SubTrigger
  > &
    VariantProps<typeof menuItemVariants> & {
      inset?: boolean;
    },
  ref: React.ForwardedRef<
    React.ElementRef<typeof ContextMenuPrimitive.SubTrigger>
  >,
): React.JSX.Element {
  const { className, inset, variant, children, ...otherProps } = attrs;
  return (
    <ContextMenuPrimitive.SubTrigger
      ref={ref}
      className={cn(
        classes.item,
        menuItemVariants({ variant }),
        "gap-2 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        "data-[state=open]:[&:not([data-highlighted])]:bg-primary-4",
        inset && "pl-8",
        className,
      )}
      {...otherProps}
    >
      {children}
      <SubmenuIcon className="ml-auto" aria-hidden="true" />
    </ContextMenuPrimitive.SubTrigger>
  );
}

const CtxMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubTrigger> &
    VariantProps<typeof menuItemVariants> & {
      inset?: boolean;
    }
>(CtxMenuSubTriggerRender);


// hygiene-ignore single-use -- Keep ContextMenuSubContentRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders context menu sub-content panel.
/**
 * Renders context menu sub-content panel.
 * className: - Additional classes for the submenu panel.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the sub-content panel.
 *
 * @return A styled context menu submenu panel.
 */
// @terra-test-source styling.components.ui.context-menu.sub-content
function CtxMenuSubContentRender(
  attrs: React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubContent>,
  ref: React.ForwardedRef<
    React.ElementRef<typeof ContextMenuPrimitive.SubContent>
  >,
): React.JSX.Element {
  const { className, ...otherProps } = attrs;
  return (
    <ContextMenuPrimitive.SubContent
      ref={ref}
      className={cn(
        classes.palette,
        "z-50 ml-1 min-w-32 origin-[--radix-context-menu-content-transform-origin] overflow-hidden",
        className,
      )}
      {...otherProps}
    />
  );
}

const CtxMenuSubContent = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubContent>
>(CtxMenuSubContentRender);


// hygiene-ignore single-use -- Keep ContextMenuContentRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders main context menu content panel.
/**
 * Renders main context menu content panel.
 * collisionPadding: - Minimum distance from viewport edges.
 * className: - Additional classes for the menu panel.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the content panel.
 *
 * @return A portal-hosted context menu content panel.
 */
// @terra-test-source styling.components.ui.context-menu.content
function CtxMenuContentRender(
  attrs: React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Content>,
  ref: React.ForwardedRef<
    React.ElementRef<typeof ContextMenuPrimitive.Content>
  >,
): React.JSX.Element {
  const { className, collisionPadding = 8, ...otherProps } = attrs;
  return (
    <CtxMenuPortal>
      <ContextMenuPrimitive.Content
        ref={ref}
        collisionPadding={collisionPadding}
        className={cn(
          classes.palette,
          "z-50 max-h-[var(--radix-context-menu-content-available-height)] min-w-32 origin-[--radix-context-menu-content-transform-origin] overflow-y-auto overflow-x-hidden",
          className,
        )}
        {...otherProps}
      />
    </CtxMenuPortal>
  );
}

const CtxMenuContent = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Content>
>(CtxMenuContentRender);


// hygiene-ignore single-use -- Keep ContextMenuItemRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders an interactive context menu item.
/**
 * Renders an interactive context menu item.
 * className: - Additional classes for the menu item.
 * inset: - Whether the item aligns with an inset menu group.
 * variant: - Visual variant passed to the shared menu item styles.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the menu item.
 *
 * @return The styled, interactive context menu item.
 */
// @terra-test-source styling.components.ui.context-menu.item
function CtxMenuItemRender(
  attrs: React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Item> &
    VariantProps<typeof menuItemVariants> & { inset?: boolean },
  ref: React.ForwardedRef<React.ElementRef<typeof ContextMenuPrimitive.Item>>,
): React.JSX.Element {
  const { className, inset, variant, ...otherProps } = attrs;
  return (
    <ContextMenuPrimitive.Item
      ref={ref}
      className={cn(
        classes.item,
        menuItemVariants({ variant }),
        "gap-2 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        inset && "pl-8",
        className,
      )}
      {...otherProps}
    />
  );
}

const CtxMenuItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Item> &
    VariantProps<typeof menuItemVariants> & { inset?: boolean }
>(CtxMenuItemRender);


// hygiene-ignore single-use -- Keep ContextMenuCheckboxItemRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders a checkbox item and its checked-state indicator.
/**
 * Renders a checkbox item and its checked-state indicator.
 * className: - Additional classes for the checkbox item.
 * children: - Checkbox label content.
 * checked: - Checked state controlled by Radix.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the checkbox item.
 *
 * @return A checkbox menu item with a checkmark indicator.
 */
// @terra-test-source styling.components.ui.context-menu.checkbox-item
function CtxMenuCheckboxItemRender(
  attrs: React.ComponentPropsWithoutRef<
    typeof ContextMenuPrimitive.CheckboxItem
  >,
  ref: React.ForwardedRef<
    React.ElementRef<typeof ContextMenuPrimitive.CheckboxItem>
  >,
): React.JSX.Element {
  const { className, children, checked, ...otherProps } = attrs;
  return (
    <ContextMenuPrimitive.CheckboxItem
      ref={ref}
      className={cn(classes.item, "pl-8 pr-2", className)}
      checked={checked}
      {...otherProps}
    >
      <span className={MENU_ITEM_INDICATOR}>
        <ContextMenuPrimitive.ItemIndicator>
          <CheckIcon className="size-4" aria-hidden="true" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  );
}

/**
 * Renders a context menu checkbox item with check indicator.
 */
const CtxMenuCheckboxItem = Object.assign(
  React.forwardRef<
    React.ElementRef<typeof ContextMenuPrimitive.CheckboxItem>,
    React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.CheckboxItem>
  >(CtxMenuCheckboxItemRender),
  { displayName: ContextMenuPrimitive.CheckboxItem.displayName },
);


// hygiene-ignore single-use -- Keep ContextMenuRadioItemRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders a radio item and its selected-state bullet.
/**
 * Renders a radio item and its selected-state bullet.
 * className: - Additional classes for the radio item.
 * children: - Radio label content.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the radio item.
 *
 * @return A radio menu item with its bullet indicator.
 */
// @terra-test-source styling.components.ui.context-menu.radio-item
function CtxMenuRadioItemRender(
  attrs: React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.RadioItem>,
  ref: React.ForwardedRef<
    React.ElementRef<typeof ContextMenuPrimitive.RadioItem>
  >,
): React.JSX.Element {
  const { className, children, ...otherProps } = attrs;
  return (
    <ContextMenuPrimitive.RadioItem
      ref={ref}
      className={cn(classes.item, "pl-8 pr-2", className)}
      {...otherProps}
    >
      <span className={MENU_ITEM_INDICATOR}>
        <ContextMenuPrimitive.ItemIndicator>
          <RadioIcon className="size-1.5 fill-current" aria-hidden="true" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  );
}

const CtxMenuRadioItem = Object.assign(
  React.forwardRef<
    React.ElementRef<typeof ContextMenuPrimitive.RadioItem>,
    React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.RadioItem>
  >(CtxMenuRadioItemRender),
  { displayName: ContextMenuPrimitive.RadioItem.displayName },
);


// hygiene-ignore single-use -- Keep ContextMenuLabelRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders an optional inset heading inside the context menu.
/**
 * Renders an optional inset heading inside the context menu.
 * className: - Additional classes for the label.
 * inset: - Whether the label aligns with inset menu items.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the label element.
 *
 * @return The styled context menu label.
 */
// @terra-test-source styling.components.ui.context-menu.label
function CtxMenuLabelRender(
  attrs: React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Label> & {
    inset?: boolean;
  },
  ref: React.ForwardedRef<React.ElementRef<typeof ContextMenuPrimitive.Label>>,
): React.JSX.Element {
  const { className, inset, ...otherProps } = attrs;
  return (
    <ContextMenuPrimitive.Label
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

const CtxMenuLabel = Object.assign(
  React.forwardRef<
    React.ElementRef<typeof ContextMenuPrimitive.Label>,
    React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Label> & {
      inset?: boolean;
    }
  >(CtxMenuLabelRender),
  { displayName: ContextMenuPrimitive.Label.displayName },
);


// hygiene-ignore single-use -- Keep ContextMenuSeparatorRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the divider between context menu items.
/**
 * Renders the divider between context menu items.
 * className: - Additional classes for the separator line.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the separator element.
 *
 * @return A context menu separator line.
 */
// @terra-test-source styling.components.ui.context-menu.separator
function CtxMenuSeparatorRender(
  attrs: React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Separator>,
  ref: React.ForwardedRef<
    React.ElementRef<typeof ContextMenuPrimitive.Separator>
  >,
): React.JSX.Element {
  const { className, ...otherProps } = attrs;
  return (
    <ContextMenuPrimitive.Separator
      ref={ref}
      className={cn("mx-1.5 my-1 h-px bg-primary-6/50", className)}
      {...otherProps}
    />
  );
}

const CtxMenuSeparator = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Separator>
>(CtxMenuSeparatorRender);


// hygiene-ignore single-use -- Keep ContextMenuShortcutRender as a named React component to preserve its identity. TSDoc: Renders keyboard shortcut text aligned after a context menu label.
/**
 * Renders keyboard shortcut text aligned after a context menu label.
 * className: - Additional classes for the shortcut indicator.
 *
 * @param attrs - Remaining span attributes forwarded to the indicator.
 *
 * @return The styled keyboard shortcut indicator.
 */
// @terra-test-source styling.components.ui.context-menu.shortcut
function CtxMenuShortcutRender(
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

const CtxMenuShortcut = Object.assign(CtxMenuShortcutRender, {
  displayName: "CtxMenuShortcut",
});
CtxMenuTrigger.displayName = ContextMenuPrimitive.Trigger.displayName;
CtxMenuSub.displayName = ContextMenuPrimitive.Sub.displayName;
CtxMenuSubTrigger.displayName = "CtxMenuSubTrigger";
CtxMenuSubContent.displayName = "CtxMenuSubContent";
CtxMenuContent.displayName = "CtxMenuContent";
CtxMenuItem.displayName = "CtxMenuItem";
CtxMenuSeparator.displayName = "CtxMenuSeparator";
/**
 * @docsId context-menu
 * @docsUseWhen Provide another way to access important commands because touch and keyboard users may not right-click.
 * @docsDont Avoid an absolutely positioned list opened on right-click; use CtxMenu for its shared styling and behavior.
 */
export {
  CtxMenu,
  CtxMenuTrigger,
  CtxMenuContent,
  CtxMenuItem,
  CtxMenuCheckboxItem,
  CtxMenuRadioItem,
  CtxMenuLabel,
  CtxMenuSeparator,
  CtxMenuShortcut,
  CtxMenuGroup,
  CtxMenuPortal,
  CtxMenuSub,
  CtxMenuRadioGroup,
  CtxMenuSubContent,
  CtxMenuSubTrigger,
};
