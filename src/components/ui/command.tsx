/**
 * src/components/ui/command.tsx
 * https://ui.shadcn.com/docs/components/command
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../../lib/cn.js";

// COMPONENTS
import * as React from "react";
import {
  CloseLarge as CloseIcon,
  Search as SearchIcon,
} from "@carbon/icons-react";
import { Command as CommandPrimitive } from "cmdk";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./dialog.js";

// TYPES
import type { CommandDialogProps, CommandInputProps } from "./types.js";


/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

// hygiene-ignore single-use -- Keep renderCommandRoot as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the command primitive with the shared base surface classes.
/**
 * Renders the command primitive with the shared base surface classes.
 *
 * @param cmdProps Properties forwarded to the command primitive.
 * @param ref Forwarded command element ref.
 *
 * @return The command primitive with shared classes applied.
 */
// @terra-test-source styling.components.ui.command.root
function renderCmdRoot(
  cmdProps: React.ComponentPropsWithoutRef<typeof CommandPrimitive>,
  ref: React.ForwardedRef<React.ElementRef<typeof CommandPrimitive>>,
): React.JSX.Element {
  const { className, ...rest } = cmdProps;
  return (
    <CommandPrimitive
      ref={ref}
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-md bg-white text-primary-12 dark:bg-black",
        className,
      )}
      {...rest}
    />
  );
}
const Cmd = React.forwardRef(renderCmdRoot);


/**
 * Cmd dialog.
 *
 * @param className Optional classes applied to the dialog content.
 * @param children - Cmd content rendered inside the control.
 * @param size - Cmd size variant used by the control.
 * @param dialogProps Remaining Radix dialog properties forwarded to the root.
 * @param errDescription Optional accessible description shown while the dialog is open.
 *
 * @return A command palette displayed inside the shared dialog primitive.
 */
// @terra-test-source styling.components.ui.command.dialog
function CmdDialog({
  className,
  children,
  size,
  errorDescription: errDescription,
  ...dialogProps
}: CommandDialogProps & {
  errorDescription?: React.ReactNode;
}): React.JSX.Element {
  return (
    <Dialog {...dialogProps}>
      <DialogContent
        closeClassName="top-4"
        className={cn(
          "overflow-hidden p-0 shadow-lg [&_[cmdk-list-sizer]]:w-full",
          className,
        )}
        size={size}
        errorDescription={errDescription}
      >
        {errDescription && (
          <DialogHeader className="px-4 pt-4">
            <DialogTitle className="sr-only">Search</DialogTitle>
          </DialogHeader>
        )}
        <Cmd
          className={cn(
            // group heading
            "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-primary-12",
            // group
            "[&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2",
            // input wrapper
            "[&_[cmdk-input-wrapper]_svg]:size-5 [&_[cmdk-input]]:h-12",
            // item
            "[&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:size-5",
          )}
        >
          {children}
        </Cmd>
      </DialogContent>
    </Dialog>
  );
}


// hygiene-ignore single-use -- Keep renderCommandInput as a named declaration so its authored TSDoc stays attached. TSDoc: Renders a command search input and its optional clear control.
/**
 * Renders a command search input and its optional clear control.
 *
 * @param inputProps Cmd input attributes and optional clear handler.
 * @param ref Forwarded input element ref.
 *
 * @return A search input with its leading icon and conditional clear button.
 */
// @terra-test-source styling.components.ui.command.input
function renderCmdInput(
  inputProps: CommandInputProps,
  ref: React.ForwardedRef<React.ElementRef<typeof CommandPrimitive.Input>>,
): React.JSX.Element {
  const { className, onClear, ...primitiveProps } = inputProps;
  const canClear = Boolean(primitiveProps.value && onClear);
  return (
    <div
      className={cn("relative flex items-center px-3", className)}
      cmdk-input-wrapper=""
    >
      <SearchIcon
        className="mr-2 size-4 shrink-0 opacity-50"
        aria-hidden="true"
      />
      <CommandPrimitive.Input
        ref={ref}
        className={cn(
          "flex w-full rounded-md bg-transparent py-2 text-sm outline-none placeholder:text-primary-11 disabled:cursor-not-allowed disabled:opacity-50",
          "ring-0 focus:ring-0 focus-visible:ring-0",
          canClear && "pr-8",
        )}
        {...primitiveProps}
      />
      {canClear && (
        <button
          onClick={onClear}
          className="absolute right-3 rounded-full p-1 text-primary-11 hover:bg-primary-5 hover:text-primary-12 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-9"
          aria-label="Clear search query"
        >
          <CloseIcon className="size-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
const CmdInput = React.forwardRef(renderCmdInput);


// hygiene-ignore single-use -- Keep renderCommandList as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the scrollable list area inside a command palette.
/**
 * Renders the scrollable list area inside a command palette.
 *
 * @param listProps Properties forwarded to the command list primitive.
 * @param ref Forwarded list element ref.
 *
 * @return The command list primitive with constrained scrolling.
 */
// @terra-test-source styling.components.ui.command.list
function renderCmdList(
  listProps: React.ComponentPropsWithoutRef<typeof CommandPrimitive.List>,
  ref: React.ForwardedRef<React.ElementRef<typeof CommandPrimitive.List>>,
): React.JSX.Element {
  const { className, ...rest } = listProps;
  return (
    <CommandPrimitive.List
      ref={ref}
      className={cn(
        "max-h-[300px] scroll-py-1 overflow-y-auto overflow-x-hidden",
        className,
      )}
      {...rest}
    />
  );
}
const CmdList = React.forwardRef(renderCmdList);


// hygiene-ignore single-use -- Keep renderCommandEmpty as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the empty-results indicator inside a command list.
/**
 * Renders the empty-results indicator inside a command list.
 *
 * @param emptyProps Properties forwarded to the empty-results primitive.
 * @param ref Forwarded empty-state element ref.
 *
 * @return The empty-results primitive with shared spacing.
 */
// @terra-test-source styling.components.ui.command.empty
function renderCmdEmpty(
  emptyProps: React.ComponentPropsWithoutRef<typeof CommandPrimitive.Empty>,
  ref: React.ForwardedRef<React.ElementRef<typeof CommandPrimitive.Empty>>,
): React.JSX.Element {
  return (
    <CommandPrimitive.Empty
      ref={ref}
      className="w-full py-6 text-center text-sm"
      {...emptyProps}
    />
  );
}
const CmdEmpty = React.forwardRef(renderCmdEmpty);


// hygiene-ignore single-use -- Keep renderCommandGroup as a named declaration so its authored TSDoc stays attached. TSDoc: Renders a grouped set of command options with shared heading styles.
/**
 * Renders a grouped set of command options with shared heading styles.
 *
 * @param groupProps Properties forwarded to the command group primitive.
 * @param ref Forwarded group element ref.
 *
 * @return The command group primitive with shared heading styles.
 */
// @terra-test-source styling.components.ui.command.group
function renderCmdGroup(
  groupProps: React.ComponentPropsWithoutRef<typeof CommandPrimitive.Group>,
  ref: React.ForwardedRef<React.ElementRef<typeof CommandPrimitive.Group>>,
): React.JSX.Element {
  const { className, ...rest } = groupProps;
  return (
    <CommandPrimitive.Group
      ref={ref}
      className={cn(
        "overflow-hidden p-1 text-primary-12",
        "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-primary-11",
        className,
      )}
      {...rest}
    />
  );
}
const CmdGroup = React.forwardRef(renderCmdGroup);


// hygiene-ignore single-use -- Keep renderCommandSeparator as a named declaration so its authored TSDoc stays attached. TSDoc: Renders a styled separator between command groups or items.
/**
 * Renders a styled separator between command groups or items.
 *
 * @param separatorProps Properties forwarded to the separator primitive.
 * @param ref Forwarded separator element ref.
 *
 * @return The separator primitive with shared divider styling.
 */
// @terra-test-source styling.components.ui.command.separator
function renderCmdSeparator(
  separatorProps: React.ComponentPropsWithoutRef<
    typeof CommandPrimitive.Separator
  >,
  ref: React.ForwardedRef<React.ElementRef<typeof CommandPrimitive.Separator>>,
): React.JSX.Element {
  const { className, ...rest } = separatorProps;
  return (
    <CommandPrimitive.Separator
      ref={ref}
      className={cn("-mx-1 h-px bg-primary-6", className)}
      {...rest}
    />
  );
}
const CmdSeparator = Object.assign(React.forwardRef(renderCmdSeparator), {
  displayName: CommandPrimitive.Separator.displayName,
});


// hygiene-ignore single-use -- Keep renderCommandItem as a named declaration so its authored TSDoc stays attached. TSDoc: Renders one selectable command option with shared selection styling.
/**
 * Renders one selectable command option with shared selection styling.
 *
 * @param itemProps Properties forwarded to the item primitive.
 * @param ref Forwarded item element ref.
 *
 * @return The command item primitive with shared selection styling.
 */
// @terra-test-source styling.components.ui.command.item
function renderCmdItem(
  itemProps: React.ComponentPropsWithoutRef<typeof CommandPrimitive.Item>,
  ref: React.ForwardedRef<React.ElementRef<typeof CommandPrimitive.Item>>,
): React.JSX.Element {
  const { className, ...rest } = itemProps;
  return (
    <CommandPrimitive.Item
      ref={ref}
      className={cn(
        "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none",
        "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",
        "data-[selected='true']:bg-primary-3",
        "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...rest}
    />
  );
}
const CmdItem = React.forwardRef(renderCmdItem);


/**
 * Renders secondary shortcut indicator text at the end of a command item.
 *
 * @param className Optional classes applied to the shortcut text.
 * @param spanProps Remaining span attributes.
 *
 * @return The styled shortcut text span.
 */
// @terra-test-source styling.components.ui.command.shortcut
function CmdShortcut({
  className,
  ...spanProps
}: React.HTMLAttributes<HTMLSpanElement>): React.JSX.Element {
  return (
    <span
      className={cn(
        "ml-auto text-xs tracking-widest text-primary-10",
        className,
      )}
      {...spanProps}
    />
  );
}
CmdShortcut.displayName = "CmdShortcut";


/*//////////////////////////////////////////////////
HELPERS
//////////////////////////////////////////////////*/

/**
 * Renders the generic empty state for search surfaces.
 *
 * @param query Search term shown in the no-results message.
 *
 * @return Accessible empty-results message with guidance for the user.
 */
// @terra-test-source styling.components.ui.command.search-empty
export function SearchEmpty({ query }: { query: string }): React.JSX.Element {
  return (
    <div
      className="flex flex-col items-center justify-center px-4 py-12 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary-3/30 text-primary-11">
        <SearchIcon className="size-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-bold text-primary-12">No results found</h3>
      <p className="mt-2 text-sm text-primary-10">
        {query ? (
          <>
            We couldn&apos;t find anything matching{" "}
            <span className="font-semibold text-primary-11">
              &ldquo;{query}&rdquo;
            </span>
            .
          </>
        ) : (
          "Try another search term."
        )}
      </p>
      <p className="mt-4 text-xs text-primary-10">
        Check the spelling or try a broader term.
      </p>
    </div>
  );
}


/**
 * Searchable command dialog with a shared empty-results fallback.
 *
 * @param header Optional content above the command input.
 * @param input Search-input properties and controlled value.
 * @param toolbar Optional content between the input and result list.
 * @param listClassName Optional classes applied to the results list.
 * @param fallback Custom empty-state content, defaulting to SearchEmpty.
 * @param loading Hides the empty-state message while results are loading.
 * @param children Result groups and command options.
 * @param dialogProps Remaining dialog properties forwarded to CmdDialog.
 * @param errDescription Optional accessible description shown while the dialog is open.
 *
 * @return Cmd dialog with its header, input, toolbar, and result list.
 */
// @terra-test-source styling.components.ui.command.search-dialog
function SearchDialog({
  header,
  input,
  toolbar,
  listClassName,
  fallback,
  loading,
  errorDescription: errDescription,
  children,
  ...dialogProps
}: /* Props accepted by a search dialog props. */
Omit<CommandDialogProps, "children"> & {
  header?: React.ReactNode;
  input: CommandInputProps;
  toolbar?: React.ReactNode;
  listClassName?: string;
  fallback?: React.ReactNode;
  loading?: boolean;
  errorDescription?: React.ReactNode;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <CmdDialog {...dialogProps} errorDescription={errDescription}>
      {header}
      <CmdInput {...input} />
      {toolbar}
      <CmdList className={listClassName}>
        {!loading && (
          <CmdEmpty>
            {fallback ?? <SearchEmpty query={input.value ?? ""} />}
          </CmdEmpty>
        )}
        {children}
      </CmdList>
    </CmdDialog>
  );
}
Cmd.displayName = "Cmd";
CmdDialog.displayName = "CmdDialog";
SearchDialog.displayName = "SearchDialog";
CmdInput.displayName = "CmdInput";
CmdList.displayName = "CmdList";
CmdEmpty.displayName = "CmdEmpty";
CmdGroup.displayName = "CmdGroup";
CmdItem.displayName = "CmdItem";
/**
 * @docsId command
 * @docsUseWhen Group related commands, label the search field, and keep an empty state.
 * @docsDont Avoid a hand-built search dialog with key handlers; use Cmd for its shared styling and behavior.
 */
export {
  Cmd,
  CmdDialog,
  SearchDialog,
  CmdInput,
  CmdList,
  CmdEmpty,
  CmdGroup,
  CmdSeparator,
  CmdItem,
  CmdShortcut,
};
