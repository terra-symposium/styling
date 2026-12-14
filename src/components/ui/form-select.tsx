// @terra-test-source styling.components.ui.form-select.option
/**
 * src/components/ui/form-select.tsx
 * https://ui.shadcn.com/docs/components/select
 * Data-driven form select that integrates with React Hook Form when available.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { useOptionalFormCtx } from "./form.js";

// COMPONENTS
import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectVal,
} from "./select.js";

// TYPES
import type { FieldValues } from "react-hook-form";

/*//////////////////////////////////////////////////
CONFIG
//////////////////////////////////////////////////*/

// DATA
const EMPTY_VAL = "__empty_select_value__";

/*//////////////////////////////////////////////////
TYPES
//////////////////////////////////////////////////*/

/**
 * Option data accepted by `FormSelect` and `FormSelectOpts`.
 */
export type FormSelectOptProps = {
  value: string;
  label?: React.ReactNode;
  children?: React.ReactNode;
  disabled?: boolean;
};


/*//////////////////////////////////////////////////
HELPERS
//////////////////////////////////////////////////*/

// @terra-test-source styling.components.ui.form-select.to-primitive-value
/**
 * Represents an empty selection as the absence of a value in local state.
 *
 * @param val - Selected value to normalize.
 *
 * @return `undefined` for an empty string; otherwise the original value.
 */
// @terra-test-source styling.components.ui.form-select.to-primitive-value
function toPrimitiveVal(val: string | undefined): string | undefined {
  return val === "" ? undefined : val;
}


/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

// @terra-test-source styling.components.ui.form-select.render
/**
 * Select control with local, controlled, or React Hook Form state.
 * When `name` is paired with a form provider, the field value comes from that
 * form; without a provider, a named control submits through a hidden input.
 * Supply `options` for data-driven options, or `children` for composed items.
 * Empty-string values remain `''` in callbacks and native form submission.
 *
 * @param children Optional composed option items.
 * @param opts Optional option definitions used to build select items.
 * @param className Optional classes applied to the trigger.
 * @param ariaLabel Accessible name for the trigger.
 * @param ariaLabelAttr Native `aria-label` fallback for the trigger.
 * @param ariaInvalid Sets the control's invalid accessibility state.
 * @param defaultVal Initial selection when no controlled or form value exists.
 * @param disabled Disables the select and its native hidden input.
 * @param id Id assigned to the select trigger.
 * @param name Form field name used by a provider or hidden input.
 * @param onValChange Called with the normalized selection, including an empty string.
 * @param placeholder Text shown when no option is selected.
 * @param renderVal Custom content for the selected value.
 * @param required Marks the selection as required.
 * @param val Controlled selection value.
 * @param size Trigger size variant.
 * @param variant Trigger visual variant.
 * @param width Trigger width preset.
 * @param hideChevron Hides the trigger's dropdown indicator.
 * @param selectProps Remaining properties forwarded to the underlying select.
 *
 * @return A select trigger and option panel, plus a hidden input for a named standalone field.
 */
// @terra-test-source styling.components.ui.form-select.render
function FormSelect({
  children,
  options: opts,
  className,
  ariaLabel,
  "aria-label": ariaLabelAttr,
  ariaInvalid,
  defaultValue: defaultVal,
  disabled,
  id,
  name,
  onValueChange: onValChange,
  placeholder = "Select an option",
  renderValue: renderVal,
  required,
  value: val,
  size,
  variant,
  width,
  hideChevron,
  ...selectProps
}: Omit<
  React.ComponentProps<typeof Select>,
  | "children"
  | "defaultValue"
  | "disabled"
  | "name"
  | "onValueChange"
  | "required"
  | "value"
> &
  Pick<
    React.ComponentProps<typeof SelectTrigger>,
    "size" | "variant" | "width" | "hideChevron"
  > & {
    children?: React.ReactNode;
    options?: readonly FormSelectOptProps[];
    ariaLabel?: string;
    "aria-label"?: string;
    ariaInvalid?: React.AriaAttributes["aria-invalid"];
    className?: string;
    defaultValue?: string;
    disabled?: boolean;
    id?: string;
    name?: string;
    onValueChange?: (val: string) => void;
    placeholder?: string;
    renderValue?: (val: string) => React.ReactNode;
    required?: boolean;
    value?: string;
  }): React.JSX.Element {
  const form = useOptionalFormCtx<FieldValues>();
  const formVal = form && name ? form.watch(name as never) : undefined;
  const hasFormField = Boolean(form && name);
  const isControlled = val !== undefined;

  // hygiene-ignore single-use -- Keep getInitialValue as a named declaration so its authored TSDoc stays attached. TSDoc: Derives the local state initializer from the uncontrolled default value.
  /**
   * Derives the local state initializer from the uncontrolled default value.
   *
   * @return The primitive string default, or undefined when no default is configured.
   */
  // @terra-test-source styling.components.ui.form-select.initial-value
  function getInitialVal(): string | undefined {
    return toPrimitiveVal(defaultVal);
  }
  const [internalVal, setInternalVal] = React.useState<string | undefined>(
    getInitialVal,
  );

  // hygiene-ignore single-use -- Keep initializeFormField as a named declaration so its authored TSDoc stays attached. TSDoc: Initializes a named React Hook Form field when it has no current value.
  /**
   * Initializes a named React Hook Form field when it has no current value.
   */
  // @terra-test-source styling.components.ui.form-select.initialize-field
  function initFormField(): void {
    const initialVal = val ?? defaultVal;
    if (
      !form ||
      !name ||
      initialVal === undefined ||
      form.getValues(name as never) !== undefined
    )
      return;
    form.setValue(name as never, initialVal as never);
  }
  React.useEffect(initFormField, [form, name, val, defaultVal]);
  const selectedVal = hasFormField
    ? typeof formVal === "string"
      ? formVal
      : (val ?? defaultVal ?? "")
    : isControlled
      ? (val ?? "")
      : (internalVal ?? "");

  // hygiene-ignore single-use -- Keep handleValueChange as a named declaration so its authored TSDoc stays attached. TSDoc: Converts the select's sentinel value and updates the active value owner.
  /**
   * Converts the select's sentinel value and updates the active value owner.
   *
   * @param nextVal - Value emitted by the select primitive.
   */
  // @terra-test-source styling.components.ui.form-select.value-change
  function handleValChange(nextVal: string): void {
    const normVal = nextVal === EMPTY_VAL ? "" : nextVal;
    if (hasFormField && form && name)
      form.setValue(name as never, normVal as never, {
        shouldDirty: true,
        shouldTouch: true,
        shouldValidate: true,
      });
    if (!hasFormField && !isControlled) setInternalVal(toPrimitiveVal(normVal));
    onValChange?.(normVal);
  }

  /**
   * Renders one data-driven option as a select item.
   *
   * @param opt - Option definition to display in the select list.
   *
   * @return A select item containing the option label or children.
   */
  // @terra-test-source styling.components.ui.form-select.options-render-option
  function renderOpt(opt: FormSelectOptProps): React.JSX.Element {
    return (
      <FormSelectOpt key={opt.value} value={opt.value} disabled={opt.disabled}>
        {opt.label ?? opt.children}
      </FormSelectOpt>
    );
  }
  // hygiene-ignore single-use -- Render options before invoking the selected-value renderer so callback evaluation order stays unchanged.
  const optItems = opts?.map(renderOpt);
  return (
    <>
      <Select
        {...selectProps}
        required={required}
        disabled={disabled}
        value={selectedVal === "" ? EMPTY_VAL : selectedVal}
        onValueChange={handleValChange}
      >
        <SelectTrigger
          id={id}
          aria-label={ariaLabel ?? ariaLabelAttr}
          aria-invalid={ariaInvalid}
          aria-required={required || undefined}
          size={size}
          variant={variant}
          width={width}
          hideChevron={hideChevron}
          className={className}
        >
          <SelectVal placeholder={placeholder}>
            {selectedVal && renderVal ? renderVal(selectedVal) : undefined}
          </SelectVal>
        </SelectTrigger>
        <SelectContent>{opts ? optItems : children}</SelectContent>
      </Select>
      {name && !hasFormField && (
        <input
          type="hidden"
          name={name}
          value={selectedVal}
          disabled={disabled}
        />
      )}
    </>
  );
}


/**
 * Renders one option for `FormSelect`.
 *
 * @param children Option content that takes precedence over `label`.
 * @param disabled Disables selection of the option.
 * @param label Alternate option content when `children` is absent.
 * @param val Value submitted when the option is selected.
 *
 * @return A select item with the supplied content and availability state.
 */
// @terra-test-source styling.components.ui.form-select.option-item
function FormSelectOpt({
  children,
  disabled,
  label,
  value: val,
}: FormSelectOptProps): React.JSX.Element {
  return (
    <SelectItem value={val === "" ? EMPTY_VAL : val} disabled={disabled}>
      {children ?? label}
    </SelectItem>
  );
}


/**
 * Renders a list of option data as `FormSelectOpt` children.
 *
 * @param opts Option definitions to render as select items.
 *
 * @return A fragment containing one select item for each option.
 */
// @terra-test-source styling.components.ui.form-select.options
function FormSelectOpts({
  options: opts,
}: {
  options: readonly FormSelectOptProps[];
}): React.JSX.Element {

  /**
   * Renders one option definition inside the option-list fragment.
   *
   * @param opt - Option definition to convert into a select item.
   *
   * @return A select item displaying the option label or children.
   */
  // @terra-test-source styling.components.ui.form-select.render-option
  function renderOpt(opt: FormSelectOptProps): React.JSX.Element {
    return (
      <FormSelectOpt key={opt.value} value={opt.value} disabled={opt.disabled}>
        {opt.label ?? opt.children}
      </FormSelectOpt>
    );
  }
  return <>{opts.map(renderOpt)}</>;
}
/**
 * @docsId form-select
 * @docsUseWhen Render a labelled select with shared styling, options, and keyboard behavior.
 * @docsDont Avoid a styled native select or custom trigger/list; use FormSelect for its shared styling and behavior.
 */
export { FormSelect, FormSelectOpt, FormSelectOpts };
