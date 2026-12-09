/**
 * src/components/ui/drawer.tsx
 * https://ui.shadcn.com/docs/components/drawer
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../../lib/cn.js";

// COMPONENTS
import * as React from "react";
import { Drawer as DrawerPrimitive } from "vaul";

// DATA
import { SURFACE_VARIANTS } from "./variants.js";

/*//////////////////////////////////////////////////
CONFIG
//////////////////////////////////////////////////*/

const DrawerTrigger = DrawerPrimitive.Trigger;
const DrawerPortal = DrawerPrimitive.Portal;
const DrawerClose = DrawerPrimitive.Close;


/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

// hygiene-ignore single-use -- Keep DrawerOverlayRender as a named React component to preserve its identity. TSDoc: Renders the dimmed overlay behind an open drawer.
/**
 * Renders the dimmed overlay behind an open drawer.
 * className: - Additional classes for the overlay surface.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the overlay element.
 *
 * @return The styled drawer overlay.
 */
// @terra-test-source styling.components.ui.drawer.overlay
function DrawerOverlayRender(
  attrs: React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Overlay>,
  ref: React.ForwardedRef<React.ElementRef<typeof DrawerPrimitive.Overlay>>,
): React.JSX.Element {
  const { className, ...otherProps } = attrs;
  return (
    <DrawerPrimitive.Overlay
      ref={ref}
      className={cn("fixed inset-0 z-50 bg-black/80", className)}
      {...otherProps}
    />
  );
}

/**
 * Drawer backdrop overlay element.
 */
const DrawerOverlay = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Overlay>
>(DrawerOverlayRender);


// hygiene-ignore single-use -- Keep DrawerContentRender as a named React component to preserve its identity. TSDoc: Renders drawer content inside a portal with its overlay and handle.
/**
 * Renders drawer content inside a portal with its overlay and handle.
 * className: - Additional classes for the content panel.
 * children: - Content rendered inside the drawer panel.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the Radix drawer content.
 *
 * @return A portal-hosted drawer panel with overlay and handle.
 */
// @terra-test-source styling.components.ui.drawer.content
function DrawerContentRender(
  attrs: React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Content>,
  ref: React.ForwardedRef<React.ElementRef<typeof DrawerPrimitive.Content>>,
): React.JSX.Element {
  const { className, children, ...otherProps } = attrs;
  return (
    <DrawerPortal>
      <DrawerOverlay />
      <DrawerPrimitive.Content
        ref={ref}
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-[10px] border",
          SURFACE_VARIANTS({ variant: "primary-outline" }),
          className,
        )}
        {...otherProps}
      >
        <div
          className="mx-auto mt-4 h-2 w-[100px] rounded-full bg-primary-1"
          aria-hidden="true"
        />
        {children}
      </DrawerPrimitive.Content>
    </DrawerPortal>
  );
}

/**
 * Drawer container content element rendered inside portal with overlay.
 *
 * @param children - Drawer content elements.
 */
const DrawerContent = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Content>
>(DrawerContentRender);


// hygiene-ignore single-use -- Keep DrawerTitleRender as a named React component to preserve its identity. TSDoc: Renders the accessible title using the shared drawer heading styles.
/**
 * Renders the accessible title using the shared drawer heading styles.
 * className: - Additional classes for the title.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the title element.
 *
 * @return The styled drawer title.
 */
// @terra-test-source styling.components.ui.drawer.title
function DrawerTitleRender(
  attrs: React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Title>,
  ref: React.ForwardedRef<React.ElementRef<typeof DrawerPrimitive.Title>>,
): React.JSX.Element {
  const { className, ...otherProps } = attrs;
  return (
    <DrawerPrimitive.Title
      ref={ref}
      className={cn(
        "text-lg font-semibold leading-none tracking-tight",
        className,
      )}
      {...otherProps}
    />
  );
}

/**
 * Drawer accessible title heading primitive.
 */
const DrawerTitle = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Title>
>(DrawerTitleRender);


// hygiene-ignore single-use -- Keep DrawerDescriptionRender as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the accessible description with drawer body text styling.
/**
 * Renders the accessible description with drawer body text styling.
 * className: - Additional classes for the description text.
 *
 * @param attrs - Remaining Radix attributes forwarded to the primitive.
 * @param ref - Forwarded reference to the description element.
 *
 * @return The styled drawer description.
 */
// @terra-test-source styling.components.ui.drawer.description
function DrawerDescriptionRender(
  attrs: React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Description>,
  ref: React.ForwardedRef<React.ElementRef<typeof DrawerPrimitive.Description>>,
): React.JSX.Element {
  const { className, ...otherProps } = attrs;
  return (
    <DrawerPrimitive.Description
      ref={ref}
      className={cn("text-sm", className)}
      {...otherProps}
    />
  );
}

/**
 * Drawer accessible description text primitive.
 */
const DrawerDescription = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Description>
>(DrawerDescriptionRender);


/**
 * Renders the drawer component root primitive.
 *
 * @param attrs - Open state, event callbacks, and remaining root attributes.
 * @param shouldScaleBackground - Whether background scales down when open.
 *
 * @return React element for the drawer root primitive.
 */
// @terra-test-source styling.components.ui.drawer.root
function Drawer({
  shouldScaleBackground = true,
  ...attrs
}: React.ComponentProps<typeof DrawerPrimitive.Root>): React.JSX.Element {
  return (
    <DrawerPrimitive.Root
      shouldScaleBackground={shouldScaleBackground}
      {...attrs}
    />
  );
}


/**
 * Drawer header container.
 *
 * @param className - Additional layout classes for the header container.
 * @param attrs - Remaining HTML attributes forwarded to the header.
 *
 * @return React element for the drawer header.
 */
// @terra-test-source styling.components.ui.drawer.header
function DrawerHeader({
  className,
  ...attrs
}: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element {
  return (
    <div
      className={cn("grid gap-1.5 p-4 text-center sm:text-left", className)}
      {...attrs}
    />
  );
}


/**
 * Drawer footer container.
 *
 * @param className - Additional layout classes for the footer container.
 * @param attrs - Remaining HTML attributes forwarded to the footer.
 *
 * @return React element for the drawer footer.
 */
// @terra-test-source styling.components.ui.drawer.footer
function DrawerFooter({
  className,
  ...attrs
}: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element {
  return (
    <div
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...attrs}
    />
  );
}
Drawer.displayName = "Drawer";
DrawerOverlay.displayName = "DrawerOverlay";
DrawerContent.displayName = "DrawerContent";
DrawerHeader.displayName = "DrawerHeader";
DrawerTitle.displayName = "DrawerTitle";
DrawerDescription.displayName = "DrawerDescription";

// EXPORTS
/**
 * @docsId drawer
 * @docsUseWhen Use for short contextual tasks and give the drawer a title.
 * @docsDont Avoid a fixed panel and backdrop with local state; use Drawer for its shared styling and behavior.
 */
export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
};
