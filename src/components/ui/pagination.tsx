/**
 * src/components/ui/pagination.tsx
 * https://ui.shadcn.com/docs/components/pagination
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../../lib/cn.js";

// COMPONENTS
import * as React from "react";
import { Button, ButtonLink } from "./button.js";
import {
  ChevronLeft as PrevIcon,
  ChevronRight as NextIcon,
} from "@carbon/icons-react";


/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

/**
 * Renders the pagination component.
 *
 * @param attrs - Remaining navigation attributes forwarded to the element.
 * @param className - Optional class name applied to the pagination element.
 *
 * @return A labeled navigation container for page controls.
 */
// @terra-test-source styling.components.ui.pagination.root
function Pagination({
  className,
  ...attrs
}: React.ComponentProps<"nav">): React.JSX.Element {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...attrs}
    />
  );
}


// hygiene-ignore single-use -- Keep PaginationContentRender as a named React component to preserve its identity. TSDoc: Renders a horizontally arranged list of pagination controls.
/**
 * Renders a horizontally arranged list of pagination controls.
 *
 * @param attrs - Div attributes and optional class name.
 * @param ref - Forwarded reference to the list container.
 *
 * @return The pagination control list container.
 */
// @terra-test-source styling.components.ui.pagination.content
function PaginationContentRender(
  attrs: React.ComponentProps<"div">,
  ref: React.ForwardedRef<HTMLDivElement>,
): React.JSX.Element {
  const { className, ...otherAttrs } = attrs;
  return (
    <div
      ref={ref}
      className={cn("flex flex-row items-center gap-1 no-underline", className)}
      {...otherAttrs}
    />
  );
}

const PaginationContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(PaginationContentRender);


// hygiene-ignore single-use -- Keep PaginationItemRender as a named React component to preserve its identity. TSDoc: Renders one pagination action using the shared ghost button styles.
/**
 * Renders one pagination action using the shared ghost button styles.
 *
 * @param attrs - Button props and optional class name.
 * @param ref - Forwarded reference to the action button.
 *
 * @return The styled pagination action button.
 */
// @terra-test-source styling.components.ui.pagination.item
function PaginationItemRender(
  attrs: React.ComponentProps<typeof Button>,
  ref: React.ForwardedRef<HTMLButtonElement>,
): React.JSX.Element {
  const { className, ...otherAttrs } = attrs;
  return (
    <Button
      variant="ghost"
      ref={ref}
      className={cn(
        "w-fit px-0 no-underline enabled:hover:bg-primary-3",
        className,
      )}
      {...otherAttrs}
    />
  );
}

const PaginationItem = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(PaginationItemRender);


/**
 * Renders the pagination link component.
 *
 * @param attrs - Remaining anchor attributes forwarded to the primitive.
 * @param className - Additional classes for the pagination link.
 * @param isActive - Whether the link represents the current page.
 * @param disabled - Whether the link should reject interaction.
 * @param size - Link size variant used by the pagination control.
 * @param onClick - Callback invoked when the link is selected.
 *
 * @return A link styled and announced according to its page state.
 */
// @terra-test-source styling.components.ui.pagination.link
function PaginationLink({
  className,
  isActive,
  disabled,
  size = "icon",
  onClick,
  ...attrs
}: {
  isActive?: boolean;
  disabled?: boolean;
  size?: NonNullable<React.ComponentProps<typeof Button>["size"]>;
} & React.ComponentProps<"a">): React.JSX.Element {

  // hygiene-ignore single-use -- Keep preventDisabledPaginationNavigation as a named declaration so its authored TSDoc stays attached. TSDoc: Prevents navigation when a page link is disabled.
  /**
   * Prevents navigation when a page link is disabled.
   *
   * @param event - Click event from the pagination anchor.
   */
  // @terra-test-source styling.components.ui.pagination.disabled-click
  function preventDisabledPaginationNavigation(
    event: React.MouseEvent<HTMLAnchorElement>,
  ): void {
    event.preventDefault();
  }
  return (
    <ButtonLink
      aria-current={isActive ? "page" : undefined}
      aria-disabled={disabled ? "true" : undefined}
      tabIndex={disabled ? -1 : undefined}
      variant={isActive ? "outline" : "ghost"}
      size={size}
      className={cn(
        "!no-underline",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
      onClick={disabled ? preventDisabledPaginationNavigation : onClick}
      {...attrs}
    />
  );
}


/**
 * Pagination previous.
 *
 * @param attrs - Remaining link props forwarded to the pagination link.
 * @param className - Optional class name applied to the pagination control.
 *
 * @return A control that links to the previous page.
 */
// @terra-test-source styling.components.ui.pagination.previous
function PaginationPrev({
  className,
  ...attrs
}: React.ComponentProps<typeof PaginationLink>): React.JSX.Element {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={cn("gap-1 pl-2.5 !no-underline", className)}
      {...attrs}
    >
      <PrevIcon className="size-4" aria-hidden="true" />
      <span>Previous</span>
    </PaginationLink>
  );
}


/**
 * Pagination next.
 *
 * @param attrs - Remaining link props forwarded to the pagination link.
 * @param className - Optional class name applied to the pagination control.
 *
 * @return A control that links to the next page.
 */
// @terra-test-source styling.components.ui.pagination.next
function PaginationNext({
  className,
  ...attrs
}: React.ComponentProps<typeof PaginationLink>): React.JSX.Element {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={cn("gap-1 pr-2.5 !no-underline", className)}
      {...attrs}
    >
      <span>Next</span>
      <NextIcon className="size-4" aria-hidden="true" />
    </PaginationLink>
  );
}
PaginationContent.displayName = "PaginationContent";
PaginationItem.displayName = "PaginationItem";
/**
 * @docsId pagination
 * @docsUseWhen Mark the current page and label previous and next navigation.
 * @docsDont Avoid plain page links without current-page semantics; use Pagination for its shared styling and behavior.
 */
export {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrev,
};
