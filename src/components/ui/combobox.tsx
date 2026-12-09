/**
 * src/components/ui/combobox.tsx
 * https://ui.shadcn.com/docs/components/combobox
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn, transformChildrenToString } from "../../lib/cn.js";

// COMPONENTS
import * as React from "react";
import { Button } from "./button.js";
import {
  Checkmark as CheckIcon,
  ChevronSort as ToggleIcon,
} from "@carbon/icons-react";
import {
  Cmd,
  CmdEmpty,
  CmdGroup,
  CmdInput,
  CmdItem,
  CmdList,
} from "./command.js";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.js";

// TYPES
import type { UiButtonButtonProps, UiComboboxOption } from "./types.js";


/**
 * Supplies a no-op default when the caller does not observe selection changes.
 */
// @terra-test-source styling.components.ui.combobox.no-callback
function ignoreValChange(): void {}


/**
 * Finds the option matching a value, returning null when the value is stale.
 *
 * @param opts Options available in the combobox.
 * @param val Value to resolve against the option list.
 *
 * @return The matching option, or null when no option has that value.
 */
// @terra-test-source styling.components.ui.combobox.resolve-selection
function findOpt(
  opts: readonly UiComboboxOption[],
  val: string | null | undefined,
): UiComboboxOption | null {
  for (const opt of opts) {
    if (opt.value === val) return opt;
  }
  return null;
}


/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

/**
 * Renders a searchable option picker with optional custom option rendering.
 *
 * @param opts Options to display in the searchable list.
 * @param noun Singular and plural labels used by placeholders and empty states.
 * @param className Optional classes applied to the trigger button.
 * @param defaultVal Initial option value when uncontrolled.
 * @param valProp Controlled option value.
 * @param onValChange Called when selection changes or is cleared.
 * @param search Controlled search query.
 * @param onSearchChange Called when the search query changes.
 * @param emptyMessage Content displayed when no options match.
 * @param renderOpt Optional custom option content renderer.
 * @param placeholder Text displayed in the trigger when no option is selected.
 * @param attrs Remaining properties forwarded to the trigger button.
 *
 * @return The combobox control and its option list.
 * @docsId combobox
 * @docsUseWhen Offer a clear label and searchable options; keyboard users can filter and choose.
 * @docsDont Avoid an input and positioned option divs; use Combobox for its shared styling and behavior.
 */
// @terra-test-source styling.components.ui.combobox.render
export function Combobox({
  opts,
  label: noun = { value: "item", plural: "items" },
  className,
  defaultValue: defaultVal,
  value: valProp,
  onValueChange: onValChange = ignoreValChange,
  // de-structure new props so they aren't passed to <Button>
  search,
  onSearchChange,
  emptyMessage,
  renderOption: renderOpt,
  placeholder,
  ...attrs // These remaining props are button attributes after combobox options are removed.
}: UiButtonButtonProps & {
  opts: UiComboboxOption[];
  label?: { value: string; plural: string };
  defaultValue?: string;
  onValueChange?: (val: string | null) => void;
  value?: string;
  search?: string;
  onSearchChange?: (search: string) => void;
  emptyMessage?: React.ReactNode;
  renderOption?: (opt: UiComboboxOption) => React.ReactNode;
  placeholder?: string;
}): React.JSX.Element {
  // STATES
  const [open, setOpen] = React.useState(false);
  const [internalVal, setInternalVal] = React.useState<
    string | null | undefined
  >(defaultVal);

  /* Selected option from the controlled value or internal selection. */
  // A controlled value never falls back to the internal selection.
  const sel =
    valProp !== undefined ? findOpt(opts, valProp) : findOpt(opts, internalVal);
  // Report an empty selection only when the selection changes to empty.
  const prevSelection = React.useRef(sel);

  // effect necessary to avoid violating rules of hooks
  // hygiene-ignore single-use -- Keep reportClearedSelection as a named declaration so its authored TSDoc stays attached. TSDoc: Reports a transition to no selection once and records the current choice.
  /**
   * Reports a transition to no selection once and records the current choice.
   */
  // @terra-test-source styling.components.ui.combobox.stale-selection
  function reportClearedSelection(): void {
    if (sel === null && sel !== prevSelection.current) onValChange(null);
    prevSelection.current = sel;
  }
  React.useEffect(reportClearedSelection, [sel, onValChange]);

  // hygiene-ignore single-use -- Keep handleSearchClear as a named declaration so its authored TSDoc stays attached. TSDoc: Clears the controlled search query when the command input is reset.
  /**
   * Clears the controlled search query when the command input is reset.
   */
  // @terra-test-source styling.components.ui.combobox.clear-search
  function handleSearchClear(): void {
    onSearchChange?.("");
  }

  // hygiene-ignore single-use -- Keep handleOptionSelect as a named declaration so its authored TSDoc stays attached. TSDoc: Updates the selected value and closes the option list after activation.
  /**
   * Updates the selected value and closes the option list after activation.
   *
   * @param nextVal - Value of the activated command option.
   */
  // @terra-test-source styling.components.ui.combobox.select-option
  function handleOptSelect(nextVal: string): void {
    const nextSelection = nextVal === sel?.value ? null : nextVal;
    onValChange(nextSelection);
    setInternalVal(nextSelection);
    setOpen(false);
  }

  /**
   * Renders one selectable option and marks the current selection.
   *
   * @param opt - Option definition to display in the command list.
   *
   * @return A command item containing the selected-state icon and rendered option content.
   */
  // @terra-test-source styling.components.ui.combobox.render-option
  function renderOptItem(opt: UiComboboxOption): React.JSX.Element {
    return (
      <CmdItem
        className="gap-0"
        key={opt.value}
        value={opt.value}
        keywords={[transformChildrenToString(opt.label)]}
        onSelect={handleOptSelect}
      >
        <CheckIcon
          className={cn(
            "mr-2 size-4",
            sel?.value === opt.value ? "opacity-100" : "opacity-0",
          )}
          aria-hidden="true"
        />
        {renderOpt ? renderOpt(opt) : opt.label}
      </CmdItem>
    );
  }

  // RENDER
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-haspopup="dialog"
          className={cn(
            "w-[200px] justify-between bg-white font-normal dark:bg-black",
            className,
          )}
          {...attrs}
        >
          <span className="truncate">
            {/* Use placeholder if provided and no selection */}
            {sel?.label ?? placeholder ?? `Select ${noun.value}...`}
          </span>
          <ToggleIcon
            className="-mr-1 ml-2 size-4 shrink-0 opacity-50"
            aria-hidden="true"
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="pointer-events-auto w-[--radix-popover-trigger-width] p-0">
        <Cmd>
          <CmdInput
            placeholder={`Search ${noun.plural}...`}
            className="focus:ring-0"
            value={search} // Use controlled search value
            onValueChange={onSearchChange} // Use controlled search callback
            onClear={handleSearchClear}
          />
          <CmdList>
            <CmdEmpty>{emptyMessage ?? `No ${noun.plural} found`}</CmdEmpty>
            <CmdGroup>{opts?.map(renderOptItem)}</CmdGroup>
          </CmdList>
        </Cmd>
      </PopoverContent>
    </Popover>
  );
}
Combobox.displayName = "Combobox";
