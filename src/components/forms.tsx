/**
 * src/components/forms.tsx
 * Data-driven shared form controls and layouts.
 * https://ui.shadcn.com/docs/components/base/field
 * FormFieldLayout is intentionally distinct from the React Hook Form-bound
 * FormField export in ui/form.tsx. It can render native or controlled fields
 * without requiring an ActionForm or FormProvider.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../lib/cn.js";

// COMPONENTS
import * as React from "react";
import { Button } from "./ui/button.js";
import { Checkbox } from "./ui/checkbox.js";
import { FormSelect } from "./ui/form-select.js";
import { Input } from "./ui/input.js";
import { Label } from "./ui/label.js";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group.js";
import { Slider } from "./ui/slider.js";
import { Textarea } from "./ui/textarea.js";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip.js";

// DATA
import { TEXT_VARIANTS } from "./ui/variants.js";

// TYPES
import type { ChangeEvent, ComponentProps, ReactNode } from "react";

/*//////////////////////////////////////////////////
TYPES
//////////////////////////////////////////////////*/

// FORM LAYOUT CONTRACT
/**
 * Named layouts available to shared data-driven form fields.
 */
export type FormLayout =
  | "stacked"
  | "compact"
  | "spacious"
  | "two-column"
  | "two-column-sm"
  | "two-column-compact-sm"
  | "three-column"
  | "four-column"
  | "four-column-sm"
  | "inline"
  | "contents";

/**
 * Per-field control and label placement used by mapped checkbox fields.
 */
export type MappedFormFieldOrientation = "vertical" | "horizontal";

// MAPPED FIELD CONTRACT
/**
 * Defines a selectable value and its label for mapped select and radio fields.
 */
export type MappedSelectOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

/**
 * Shared label, validation, and styling properties for mapped field variants.
 */
type MappedFormFieldBase = {
  key?: string;
  id?: string;
  label: ReactNode;
  ariaLabel?: string;
  className?: string;
  controlClassName?: string;
  labelClassName?: string;
  descriptionClassName?: string;
  required?: boolean;
  description?: ReactNode;
  helper?: ReactNode;
  error?: ReactNode;
};

/**
 * Checkbox field whose orientation controls whether its control precedes the label.
 */
type MappedCheckboxFormField = MappedFormFieldBase & {
  type: "checkbox";
  name?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  orientation?: MappedFormFieldOrientation;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  control?: never;
};

/**
 * Models a supplied control or input, select, textarea, checkbox, radio, or display field.
 */
export type MappedFormField =
  | (MappedFormFieldBase & {
      control: ReactNode;
      name?: string;
      type?: ComponentProps<"input">["type"];
      placeholder?: string;
      autoComplete?: string;
    })
  | (MappedFormFieldBase & {
      type: "input";
      name?: string;
      inputType?: ComponentProps<"input">["type"];
      placeholder?: string;
      accept?: string;
      autoComplete?: string;
      autoFocus?: boolean;
      prefix?: ReactNode;
      onClear?: () => void;
      min?: string;
      max?: string;
      minLength?: number;
      maxLength?: number;
      step?: string;
      suffix?: ReactNode;
      defaultValue?: string;
      value?: string;
      onValueChange?: (val: string) => void;
      onInputChange?: ComponentProps<"input">["onChange"];
      disabled?: boolean;
      control?: never;
    })
  | (MappedFormFieldBase & {
      type: "select";
      name?: string;
      options: readonly MappedSelectOption[];
      defaultValue?: string;
      placeholder?: string;
      disabled?: boolean;
      value?: string;
      onValueChange?: (val: string) => void;
      control?: never;
    })
  | (MappedFormFieldBase & {
      type: "textarea";
      name?: string;
      placeholder?: string;
      rows?: number;
      minLength?: number;
      maxLength?: number;
      defaultValue?: string;
      value?: string;
      onValueChange?: (val: string) => void;
      disabled?: boolean;
      control?: never;
    })
  | (MappedFormFieldBase & {
      type: "slider";
      name?: string;
      min?: number;
      max?: number;
      step?: number;
      defaultValue?: number;
      value?: number;
      disabled?: boolean;
      onValueChange?: (val: number) => void;
      control?: never;
    })
  | MappedCheckboxFormField
  | (MappedFormFieldBase & {
      type: "radio";
      name?: string;
      options: readonly MappedSelectOption[];
      defaultValue?: string;
      value?: string;
      disabled?: boolean;
      onValueChange?: (val: string) => void;
      control?: never;
    })
  | (MappedFormFieldBase & {
      type: "display";
      value: string;
      inputType?: ComponentProps<"input">["type"];
      readOnly?: boolean;
      disabled?: boolean;
      control?: never;
    });

/**
 * Describes one titled section in a mapped form.
 */
export type MappedFormFieldGroup = {
  title?: ReactNode;
  fields: readonly MappedFormField[];
  grid?: string;
  layout?: FormLayout;
  className?: string;
  titleClassName?: string;
  groupClassName?: string;
};

/**
 * Groups several field sections under one MappedFormFields data prop.
 */
export type MappedFormFieldsData = {
  groups: readonly MappedFormFieldGroup[];
};

/*//////////////////////////////////////////////////
CONFIG
//////////////////////////////////////////////////*/

// FORM LAYOUTS
// hygiene-ignore single-use -- Keep the layout map at module scope so all form renders share one stable lookup object.
const FORM_LAYOUT_CLASSES: Record<FormLayout, string> = {
  stacked: "grid gap-4",
  compact: "grid gap-2",
  spacious: "grid gap-5",
  "two-column": "grid gap-5 md:grid-cols-2",
  "two-column-sm": "grid gap-5 sm:grid-cols-2",
  "two-column-compact-sm": "grid gap-2 sm:grid-cols-2",
  "three-column": "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
  "four-column": "grid gap-5 md:grid-cols-2 xl:grid-cols-4",
  "four-column-sm": "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
  inline: "flex flex-wrap items-end gap-3",
  contents: "contents",
};


/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

// LAYOUT CLASS RESOLUTION
// @terra-test-source styling.components.forms.layout-class-name
/**
 * Resolves a named field-grid layout to its shared classes.
 *
 * @param layout Named layout to resolve.
 *
 * @return CSS classes for the requested layout.
 */
// @terra-test-source styling.components.forms.layout-class-name
export function formLayoutClassName(layout: FormLayout): string {
  return FORM_LAYOUT_CLASSES[layout];
}


/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

// FIELD LAYOUT AND FEEDBACK
// @terra-test-source styling.components.forms.field-layout
/**
 * Renders a label, required marker, control, and its supporting feedback.
 * This layout is independent of React Hook Form's FormField controller.
 *
 * @param label Visible text or content associated with the control.
 * @param children The field control rendered beside the label.
 * @param className Optional classes for the field layout container.
 * @param labelClassName Optional classes applied to the label.
 * @param descriptionClassName Optional classes applied to the description.
 * @param required Shows a required marker and screen-reader announcement.
 * @param htmlFor Control id used by the label and feedback descriptions.
 * @param orientation Places the control beside or beneath its label.
 * @param helper Optional explanatory content shown in a tooltip.
 * @param desc Optional explanatory text shown below the control.
 * @param err Optional validation feedback shown below the control.
 *
 * @return A labelled field layout with its description and error feedback.
 */
// @terra-test-source styling.components.forms.field-layout
export function FormFieldLayout({
  label,
  children,
  className,
  labelClassName,
  descriptionClassName,
  required = false,
  htmlFor,
  orientation = "vertical",
  helper,
  description: desc,
  error: err,
}: {
  label: ReactNode;
  children: ReactNode;
  className?: string;
  labelClassName?: string;
  descriptionClassName?: string;
  required?: boolean;
  htmlFor?: string;
  orientation?: MappedFormFieldOrientation;
  helper?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
}): React.JSX.Element {
  const descId = htmlFor ? `${htmlFor}-description` : undefined;
  const errId = htmlFor ? `${htmlFor}-error` : undefined;
  const labelContent = (
    <>
      {label}
      {required && (
        <span
          aria-hidden="true"
          className={cn(
            "ml-1",
            TEXT_VARIANTS({
              tone: "destructive",
              size: "sm",
              weight: "bold",
            }),
          )}
        >
          *
        </span>
      )}
      {required && <span className="sr-only"> (required)</span>}
    </>
  );
  const helperContent = helper && (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            className={cn(
              "mt-1 block w-fit",
              TEXT_VARIANTS({ tone: "muted", size: "xs" }),
            )}
            tabIndex={0}
          >
            More info
          </span>
        </TooltipTrigger>
        <TooltipContent>{helper}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
  if (orientation === "horizontal") {
    return (
      <div
        className={cn(
          "grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-2 gap-y-1",
          className,
        )}
      >
        {children}
        <Label
          htmlFor={htmlFor}
          className={cn("col-start-2 row-start-1", labelClassName)}
        >
          {labelContent}
        </Label>
        {helperContent && <div className="col-start-2">{helperContent}</div>}
        {desc && (
          <p
            id={descId}
            className={cn(
              TEXT_VARIANTS({ tone: "muted", size: "sm" }),
              "col-start-2",
              descriptionClassName,
            )}
          >
            {desc}
          </p>
        )}
        {err && (
          <FormErrText id={errId} className="col-start-2">
            {err}
          </FormErrText>
        )}
      </div>
    );
  }
  return (
    <div className={cn("grid gap-2", className)}>
      <Label htmlFor={htmlFor} className={labelClassName}>
        {labelContent}
      </Label>
      {children}
      {helperContent}
      {desc && (
        <p
          id={descId}
          className={cn(
            TEXT_VARIANTS({ tone: "muted", size: "sm" }),
            descriptionClassName,
          )}
        >
          {desc}
        </p>
      )}
      {err && <FormErrText id={errId}>{err}</FormErrText>}
    </div>
  );
}


/**
 * Renders error content in the shared accessible alert style.
 *
 * @param id Optional element id used by a linked field.
 * @param className Optional classes applied to the alert paragraph.
 * @param children Error message content.
 *
 * @return An alert paragraph containing the error content.
 */
// @terra-test-source styling.components.forms.error-text
function FormErrText({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}): React.JSX.Element {
  return (
    <p
      id={id}
      role="alert"
      aria-live="polite"
      className={cn(
        TEXT_VARIANTS({
          tone: "destructive",
          size: "sm",
          weight: "medium",
        }),
        className,
      )}
    >
      {children}
    </p>
  );
}


// MAPPED FIELD CONTROLS
// @terra-test-source styling.components.forms.field-error
/**
 * Renders shared field error feedback alongside a control outside a form layout.
 *
 * @param field Field definition whose error should be displayed.
 *
 * @return Error feedback, or null when `field.error` is falsy.
 */
// @terra-test-source styling.components.forms.field-error
export function MappedFormFieldError({
  field,
}: {
  field: MappedFormField;
}): React.JSX.Element | null {
  if (!field.error) return null;
  const id = field.id ?? ("name" in field ? field.name : undefined);
  return (
    <FormErrText id={id ? `${id}-error` : undefined}>{field.error}</FormErrText>
  );
}


/**
 * Renders a field definition's control without its labelled layout wrapper.
 *
 * @param field Field definition describing the control to render.
 * @param suppliedId Optional caller-provided id, which takes precedence over the field id.
 *
 * @return The mapped control or supplied custom control.
 */
// @terra-test-source styling.components.forms.control
export function MappedFormControl({
  field,
  id: suppliedId,
}: {
  field: MappedFormField;
  id?: string;
}): React.JSX.Element {
  const f = field;
  const id = suppliedId ?? f.id ?? ("name" in f ? f.name : undefined);
  const shared = {
    id,
    "aria-label": f.ariaLabel,
    "aria-describedby":
      [
        f.description && id ? `${id}-description` : undefined,
        f.error && id ? `${id}-error` : undefined,
      ]
        .filter(Boolean)
        .join(" ") || undefined,
    "aria-invalid": Boolean(f.error) || undefined,
  };
  if ("control" in f) return <>{f.control}</>;
  if (f.type === "input") {
    // hygiene-ignore single-use -- Capture this input's callback at render time so a later field-object mutation cannot change its event handler.
    const onValueChange = f.onValueChange;

    // hygiene-ignore single-use -- Keep handleInputChange as a named declaration so its authored TSDoc stays attached. TSDoc: Forwards the current input value to the field's value-change handler.
    /**
     * Forwards the current input value to the field's value-change handler.
     *
     * @param t - Change event from the rendered text input.
     */
    // @terra-test-source styling.components.forms.input-change
    function handleInputChange(t: ChangeEvent<HTMLInputElement>): void {
      onValueChange?.(t.currentTarget.value);
    }
    const input = (
      <Input
        {...shared}
        name={f.name}
        type={f.inputType ?? "text"}
        placeholder={f.placeholder}
        accept={f.accept}
        autoComplete={f.autoComplete}
        autoFocus={f.autoFocus}
        icon={f.prefix}
        min={f.min}
        max={f.max}
        minLength={f.minLength}
        maxLength={f.maxLength}
        step={f.step}
        defaultValue={f.defaultValue}
        value={f.value}
        onChange={
          f.onInputChange ?? (f.onValueChange ? handleInputChange : undefined)
        }
        disabled={f.disabled}
        required={f.required}
        className={cn(
          f.controlClassName,
          f.suffix && (f.onClear ? "pr-20" : "pr-14"),
          f.onClear && !f.suffix && "pr-10",
        )}
      />
    );
    if (!f.suffix && !f.onClear) return input;
    return (
      <span className="relative block">
        {input}
        {f.suffix && (
          <span
            className={cn(
              "pointer-events-none absolute inset-y-0 flex items-center text-sm",
              TEXT_VARIANTS({ tone: "muted", size: "sm" }),
              f.onClear ? "right-10" : "right-3",
            )}
          >
            {f.suffix}
          </span>
        )}
        {f.onClear && (
          <Button
            variant="gray-ghost"
            size="icon-sm"
            aria-label="Clear field"
            className="absolute inset-y-0 right-1 my-auto size-7"
            onClick={f.onClear}
          >
            ×
          </Button>
        )}
      </span>
    );
  }
  if (f.type === "select") {
    return (
      <FormSelect
        {...shared}
        name={f.name}
        value={f.value}
        defaultValue={f.defaultValue}
        disabled={f.disabled}
        required={f.required}
        placeholder={f.placeholder ?? "Select an option"}
        options={f.options}
        onValueChange={f.onValueChange}
        className={f.controlClassName}
      />
    );
  }
  if (f.type === "textarea") {
    // hygiene-ignore single-use -- Capture this textarea callback at render time so a later field-object mutation cannot change its event handler.
    const onValueChange = f.onValueChange;

    // hygiene-ignore single-use -- Keep handleTextareaChange as a named declaration so its authored TSDoc stays attached. TSDoc: Forwards the current textarea value to the field's value-change handler.
    /**
     * Forwards the current textarea value to the field's value-change handler.
     *
     * @param t - Change event from the rendered textarea.
     */
    // @terra-test-source styling.components.forms.textarea-change
    function handleTextareaChange(t: ChangeEvent<HTMLTextAreaElement>): void {
      onValueChange?.(t.currentTarget.value);
    }
    return (
      <Textarea
        {...shared}
        name={f.name}
        placeholder={f.placeholder}
        rows={f.rows}
        minLength={f.minLength}
        maxLength={f.maxLength}
        defaultValue={f.defaultValue}
        value={f.value}
        onChange={f.onValueChange ? handleTextareaChange : undefined}
        disabled={f.disabled}
        required={f.required}
        className={f.controlClassName}
      />
    );
  }
  if (f.type === "slider") {
    // hygiene-ignore single-use -- Capture this slider callback at render time so a later field-object mutation cannot change its event handler.
    const onValueChange = f.onValueChange;

    // hygiene-ignore single-use -- Keep handleSliderChange as a named declaration so its authored TSDoc stays attached. TSDoc: Forwards the single slider value to the field's value-change handler.
    /**
     * Forwards the first slider thumb value to the field's value-change handler.
     *
     * @param vals - Current slider thumb values.
     */
    // @terra-test-source styling.components.forms.slider-change
    function handleSliderChange(vals: number[]): void {
      const val = vals[0];
      if (val !== undefined) onValueChange?.(val);
    }
    return (
      <Slider
        {...shared}
        name={f.name}
        min={f.min}
        max={f.max}
        step={f.step}
        value={f.value === undefined ? undefined : [f.value]}
        defaultValue={
          f.defaultValue === undefined ? undefined : [f.defaultValue]
        }
        disabled={f.disabled}
        onValueChange={handleSliderChange}
        className={f.controlClassName}
      />
    );
  }
  if (f.type === "checkbox") {
    // hygiene-ignore single-use -- Capture this checkbox callback at render time so a later field-object mutation cannot change its event handler.
    const onCheckedChange = f.onCheckedChange;

    // hygiene-ignore single-use -- Keep handleCheckedChange as a named declaration so its authored TSDoc stays attached. TSDoc: Converts the checkbox primitive's indeterminate state to a boolean field value.
    /**
     * Converts the checkbox primitive's indeterminate state to a boolean field value.
     *
     * @param c - Checked, unchecked, or indeterminate checkbox state.
     */
    // @terra-test-source styling.components.forms.checkbox-change
    function handleCheckedChange(c: boolean | "indeterminate"): void {
      onCheckedChange?.(c === true);
    }
    return (
      <Checkbox
        {...shared}
        name={f.name}
        checked={f.checked}
        defaultChecked={f.defaultChecked}
        disabled={f.disabled}
        required={f.required}
        onCheckedChange={handleCheckedChange}
        className={f.controlClassName}
      />
    );
  }
  if (f.type === "radio") {
    const opts = f.options;

    /**
     * Renders one radio option with an id linked to its label.
     *
     * @param r - Radio option definition to display.
     *
     * @return A label containing the matching radio control and option text.
     */
    // @terra-test-source styling.components.forms.radio-option
    function renderRadioOpt(r: (typeof opts)[number]): React.JSX.Element {
      const optId = `${id ?? "radio"}-${r.value}`;
      return (
        <Label
          key={r.value}
          htmlFor={optId}
          className="flex items-center gap-2"
        >
          <RadioGroupItem id={optId} value={r.value} disabled={r.disabled} />
          {r.label}
        </Label>
      );
    }
    return (
      <RadioGroup
        {...shared}
        name={f.name}
        value={f.value}
        defaultValue={f.defaultValue}
        disabled={f.disabled}
        onValueChange={f.onValueChange}
      >
        {opts.map(renderRadioOpt)}
      </RadioGroup>
    );
  }
  return (
    <Input
      {...shared}
      type={f.inputType ?? "text"}
      value={f.value}
      readOnly={f.readOnly ?? true}
      disabled={f.disabled}
      className={f.controlClassName}
    />
  );
}


// FIELD GRID
// @terra-test-source styling.components.forms.fields
/**
 * Renders field definitions as a consistent grid of labelled controls.
 *
 * @param data Optional field definitions or a collection of titled field groups; takes precedence over `fields`.
 * @param fields Alternate field definitions used when `data` is absent.
 * @param fieldClassName Optional classes applied to each field wrapper.
 * @param labelClassName Default label classes used when a field has no override.
 * @param className Optional classes applied to the grid container.
 * @param layout Named layout preset used to arrange the fields.
 * @param grid Optional grid classes that override the named layout preset.
 * @param title Optional visible title that labels the field group.
 * @param titleClassName Optional classes applied to the group title.
 * @param groupClassName Optional classes applied to the titled group wrapper.
 *
 * @return The labelled field controls, optionally arranged into titled groups.
 * @docsId mapped-form-fields
 * @docsUseWhen Use stable field names and labels; form layout comes from the field definitions.
 * @docsDont Avoid repeated label/control JSX for related fields; use MappedFormFields for its shared styling and behavior.
 */
// @terra-test-source styling.components.forms.fields
export function MappedFormFields({
  data,
  fields,
  fieldClassName,
  labelClassName = "",
  className,
  layout = "stacked",
  grid,
  title,
  titleClassName,
  groupClassName,
}: {
  data?: readonly MappedFormField[] | MappedFormFieldsData;
  fields?: readonly MappedFormField[];
  fieldClassName?: string;
  labelClassName?: string;
  className?: string;
  layout?: FormLayout;
  grid?: string;
  title?: React.ReactNode;
  titleClassName?: string;
  groupClassName?: string;
}): React.JSX.Element {
  const genId = React.useId();

  /**
   * Renders one field and derives its id and key when the caller omits them.
   *
   * @param f - Field definition containing its label, control, and presentation.
   * @param i - Zero-based field position used for generated ids and keys.
   *
   * @return A labelled field layout containing the mapped control.
   */
  // @terra-test-source styling.components.forms.render-field
  function renderField(
    f: MappedFormField,
    i: number,
    idSuffix?: string,
  ): React.JSX.Element {
    // hygiene-ignore single-use -- Capture the caller's ID before reading the custom control so ID getter order stays unchanged.
    const suppliedId = f.id ?? ("name" in f ? f.name : undefined);
    // hygiene-ignore single-use -- Read the custom control even when an ID is supplied; inlining under ?? would skip that access.
    const hasCustomControl = "control" in f && f.control !== undefined;
    const id =
      suppliedId ??
      (hasCustomControl ? undefined : `${genId}-${idSuffix ?? i}`);
    return (
      <FormFieldLayout
        key={f.key ?? `${String(f.label)}-${i}`}
        label={f.label}
        required={f.required}
        htmlFor={id}
        className={cn(fieldClassName, f.className)}
        labelClassName={f.labelClassName ?? labelClassName}
        descriptionClassName={f.descriptionClassName}
        orientation={
          f.type === "checkbox"
            ? (f as MappedCheckboxFormField).orientation
            : undefined
        }
        description={f.description}
        helper={f.helper}
        error={f.error}
      >
        <MappedFormControl field={f} id={id} />
      </FormFieldLayout>
    );
  }
  // @terra-test-source styling.components.forms.render-group
  const renderGroup = (
    groupFields: readonly MappedFormField[],
    groupIndex: number,
    groupOpts: {
      title?: React.ReactNode;
      grid?: string;
      layout?: FormLayout;
      className?: string;
      titleClassName?: string;
      groupClassName?: string;
    },
    multipleGroups: boolean,
  ): React.JSX.Element => {
    const {
      title: groupTitle,
      grid: groupGrid,
      layout: groupLayout,
      className: groupFieldsClassName,
      titleClassName: groupTitleClassName,
      groupClassName: groupWrapperClassName,
    } = groupOpts;
    const fieldsElement = (
      <div
        key={`fields-${groupIndex}`}
        className={cn(
          groupGrid
            ? `grid ${groupGrid}`
            : formLayoutClassName(groupLayout ?? layout),
          groupFieldsClassName ?? className,
        )}
      >
        {groupFields.map(
          // @terra-test-source styling.components.forms.render-mapped-field
          (field, i) =>
          renderField(
            field,
            i,
            multipleGroups ? `${groupIndex}-${i}` : undefined,
          ),
        )}
      </div>
    );
    if (groupTitle === undefined) return fieldsElement;
    const titleId = `${genId}-${groupIndex}-title`;
    return (
      <div
        key={`group-${groupIndex}`}
        role="group"
        aria-labelledby={titleId}
        className={cn("space-y-3", groupWrapperClassName ?? groupClassName)}
      >
        <h4 id={titleId} className={groupTitleClassName ?? titleClassName}>
          {groupTitle}
        </h4>
        {fieldsElement}
      </div>
    );
  };
  const mappedData = data ?? fields ?? [];
  if ("groups" in mappedData) {
    return (
      <>
        {mappedData.groups.map(
          // @terra-test-source styling.components.forms.render-mapped-group
          (group, i) =>
          renderGroup(group.fields, i, group, true),
        )}
      </>
    );
  }
  return renderGroup(
    mappedData,
    0,
    { title, grid, layout, className, titleClassName, groupClassName },
    false,
  );
}


// CONFIRMATION ACTIONS
// @terra-test-source styling.components.forms.confirmation-actions
/**
 * Renders the shared inline cancel and confirm buttons.
 *
 * @param onCancel Called when the cancel button is activated.
 * @param onConfirm Called when the confirm button is activated.
 * @param busy Shows the confirm button's busy state and optionally disables cancel.
 * @param cancelDisabled Disables the cancel button regardless of busy state.
 * @param disableCancelWhileBusy Disables cancel while busy when true.
 * @param confirmDisabled Disables the confirm button.
 * @param cancelLabel Text shown on the cancel button.
 * @param confirmLabel Text shown on the confirm button while idle.
 * @param busyLabel Text shown on the confirm button while busy.
 * @param className Optional classes applied to the action group.
 *
 * @return An inline group of cancel and confirm buttons.
 */
// @terra-test-source styling.components.forms.confirmation-actions
export function ConfirmationActions({
  onCancel,
  onConfirm,
  busy = false,
  cancelDisabled = false,
  disableCancelWhileBusy = true,
  confirmDisabled = false,
  cancelLabel = "Cancel",
  confirmLabel = "Confirm change",
  busyLabel = "Saving…",
  className,
}: {
  onCancel: () => void;
  onConfirm: () => void;
  busy?: boolean;
  cancelDisabled?: boolean;
  disableCancelWhileBusy?: boolean;
  confirmDisabled?: boolean;
  cancelLabel?: string;
  confirmLabel?: string;
  busyLabel?: string;
  className?: string;
}): React.JSX.Element {
  return (
    <div className={cn("mt-3 flex justify-end gap-2", className)}>
      <Button
        variant="gray-outline"
        onClick={onCancel}
        disabled={cancelDisabled}
        loading={disableCancelWhileBusy && busy}
      >
        {cancelLabel}
      </Button>
      <Button onClick={onConfirm} loading={busy} disabled={confirmDisabled}>
        {busy ? busyLabel : confirmLabel}
      </Button>
    </div>
  );
}
export type { FormLayout, MappedFormField, MappedFormFieldGroup, MappedFormFieldOrientation, MappedFormFieldsData, MappedSelectOption } from '../lib/types.js';
