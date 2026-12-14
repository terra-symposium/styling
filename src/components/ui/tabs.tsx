/**
 * src/components/ui/tabs.tsx
 * https://ui.shadcn.com/docs/components/tabs
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../../lib/cn.js";

// COMPONENTS
import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";

// DATA
import { ACTION_VARIANTS, FOCUS_VISIBLE_VARIANTS } from "./variants.js";

// TYPES
import type { ButtonVariant } from "./types.js";

/*//////////////////////////////////////////////////
TYPES
//////////////////////////////////////////////////*/

/**
 * Radix tab-list container attributes plus the supported layout variants.
 */
type TabsListProps = React.ComponentPropsWithoutRef<
  typeof TabsPrimitive.List
> & {
  variant?: "default" | "line" | "dashboard-nav";
};

/**
 * Tabs trigger button primitive.
 *
 */
type TabActionVariant = ButtonVariant;

/**
 * Radix tab-trigger attributes plus action and selection variants.
 */
type TabsTriggerProps = React.ComponentPropsWithoutRef<
  typeof TabsPrimitive.Trigger
> & {
  variant?: TabActionVariant | "dashboard-nav";
  selection?: "none" | "surface" | "line";
};

/*//////////////////////////////////////////////////
CONFIG
//////////////////////////////////////////////////*/

const Tabs = TabsPrimitive.Root;


// @terra-test-source styling.components.ui.tabs.list
// hygiene-ignore single-use -- Keep renderTabsList as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the shared tab list and its selected navigation layout.
/**
 * Renders the shared tab list and its selected navigation layout.
 *
 * @param listProps - Radix list attributes and Styling layout variant.
 * @param ref - Ref forwarded to the Radix list element.
 *
 * @return A tab list with the requested layout variant.
 */
// @terra-test-source styling.components.ui.tabs.list
function renderTabsList(
  listProps: TabsListProps,
  ref: React.ForwardedRef<React.ElementRef<typeof TabsPrimitive.List>>,
): React.JSX.Element {
  const { className, variant = "default", ...props } = listProps;
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      ref={ref}
      aria-label={props["aria-label"] ?? "Tab options"}
      className={cn(
        "mb-2 inline-flex items-center justify-center gap-2",
        variant === "line" &&
          "w-full justify-start gap-0 rounded-none border-b border-primary-6 bg-transparent",
        variant === "dashboard-nav" &&
          "h-auto w-max min-w-max justify-start gap-[2.35rem] rounded-none bg-transparent p-0 max-[1440px]:gap-2 max-[1180px]:gap-1 max-[640px]:gap-3",
        className,
      )}
      {...props}
    />
  );
}

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  TabsListProps
>(renderTabsList);


// @terra-test-source styling.components.ui.tabs.trigger
// hygiene-ignore single-use -- Keep renderTabsTrigger as a named declaration so its authored TSDoc stays attached. TSDoc: Renders a tab button with action and selection treatments.
/**
 * Renders a tab button with action and selection treatments.
 *
 * @param triggerProps - Radix trigger attributes and Styling variants.
 * @param ref - Ref forwarded to the Radix trigger element.
 *
 * @return A styled tab trigger button.
 */
// @terra-test-source styling.components.ui.tabs.trigger
function renderTabsTrigger(
  triggerProps: TabsTriggerProps,
  ref: React.ForwardedRef<React.ElementRef<typeof TabsPrimitive.Trigger>>,
): React.JSX.Element {
  const {
    className,
    variant = "gray-tonal",
    selection = "surface",
    ...props
  } = triggerProps;
  const dashboardNav = variant === "dashboard-nav";
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      ref={ref}
      className={cn(
        ACTION_VARIANTS({
          variant: (dashboardNav
            ? "primary-saturated"
            : variant) as TabActionVariant,
          size: "sm",
        }),
        dashboardNav &&
          "min-h-14 rounded-none border-0 bg-transparent text-[0.93rem] font-semibold tracking-[-0.01em] text-white/80 hover:bg-transparent hover:text-white/95",
        selection === "surface" &&
          "data-[state=active]:border-primary-4 data-[state=active]:bg-primary-3 data-[state=active]:text-primary-12 data-[state=active]:hover:bg-primary-4 data-[state=active]:shadow-sm",
        selection === "line" &&
          'relative -mb-px rounded-none border-0 bg-transparent px-4 py-2 font-normal text-primary-11 shadow-none hover:bg-transparent hover:text-primary-12 enabled:hover:no-underline after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-primary-9 after:opacity-0 after:content-[""] data-[state=active]:font-semibold data-[state=active]:text-primary-12 data-[state=active]:after:opacity-100',
        !dashboardNav &&
          "group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start",
        className,
      )}
      {...props}
    />
  );
}

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  TabsTriggerProps
>(renderTabsTrigger);


// @terra-test-source styling.components.ui.tabs.content
// hygiene-ignore single-use -- Keep renderTabsContent as a named declaration so its authored TSDoc stays attached. TSDoc: Renders a tab panel with visible focus treatment and print visibility.
/**
 * Renders a tab panel with visible focus treatment and print visibility.
 *
 * @param contentProps - Radix panel attributes and child content.
 * @param ref - Ref forwarded to the Radix panel element.
 *
 * @return A styled tab panel.
 */
// @terra-test-source styling.components.ui.tabs.content
function renderTabsContent(
  contentProps: React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>,
  ref: React.ForwardedRef<React.ElementRef<typeof TabsPrimitive.Content>>,
): React.JSX.Element {
  const { className, ...props } = contentProps;
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      ref={ref}
      className={cn(
        "mt-2 ring-offset-white focus-visible:ring-primary-9 print:!block [&>:first-child]:!mt-0 [&>:last-child]:!mb-0 print:[&[hidden]]:!block",
        FOCUS_VISIBLE_VARIANTS(),
        className,
      )}
      {...props}
    />
  );
}

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(renderTabsContent);
TabsList.displayName = "TabsList";
TabsTrigger.displayName = "TabsTrigger";
TabsContent.displayName = "TabsContent";
/**
 * @docsId tabs
 * @docsUseWhen Use short tab labels and place each panel next to its trigger in reading order.
 * @docsDont Avoid ordinary buttons toggling hidden panels; use Tabs for its shared styling and behavior.
 */
export { Tabs, TabsList, TabsTrigger, TabsContent };
