/**
 * docs/styling/1-colouring/2-components/_demos/notes.ts
 * Provides accessibility and usage notes alongside the component demos.
 */
// hygiene-ignore single-use -- The build-time AST visitor reads this authored literal by name; it is not a runtime import and remains the single source of demo usage guidance.
/**
 * Usage and accessibility guidance beside the authored component examples.
 */
export const componentNotes = {
  accordion:
    "Use triggers to reveal short sections. Enter and Space toggle the focused item.",
  alert:
    "Choose the status that matches the message; keep the text understandable without its color.",
  "alert-dialog":
    "Use for decisions that require confirmation. Focus stays in the dialog while it is open.",
  avatar:
    "Supply a stable user identity and let the initials fallback cover missing images.",
  badge: "Use a short status label; color alone should not carry the meaning.",
  bubble:
    "Use for compact message content and keep the message text selectable.",
  "code-block":
    "Use for source code and terminal output. Add a title when context helps, and keep copy controls keyboard accessible.",
  button:
    "Use Button for shared action variants, focus treatment, loading, and disabled states.",
  "button-group": "Group related actions and keep each button label distinct.",
  calendar:
    "Give the date picker an accessible label and test keyboard date selection.",
  card: "Use a card for grouped content; enable interaction only when the whole surface acts as a control.",
  carousel:
    "Keep previous and next controls keyboard reachable and label slide content.",
  checkbox: "Use for independent on/off choices and provide an adjacent label.",
  collapsible:
    "Use a trigger that describes the hidden content; Enter and Space toggle it.",
  combobox:
    "Offer a clear label and searchable options; keyboard users can filter and choose.",
  command:
    "Group related commands, label the search field, and keep an empty state.",
  "context-menu":
    "Provide another way to access important commands because touch and keyboard users may not right-click.",
  "data-table": "Give columns meaningful labels and a stable row key.",
  dialog:
    "Use for focused tasks; provide a title and a clear way to dismiss it.",
  "docs-toolbar-frame":
    "Use this frame around document controls; labels remain the responsibility of each control.",
  drawer: "Use for short contextual tasks and give the drawer a title.",
  "dropdown-menu":
    "Group related actions and keep destructive choices clearly named.",
  empty: "Explain what is absent and provide a next step when one exists.",
  field: "Connect the label and description to the field they explain.",
  form: "Use a form provider when controls need shared validation or submission state.",
  fieldset:
    "Group related controls with a legend so the relationship is available to assistive technology.",
  "form-select": "Give the select a name and a visible label in a full form.",
  hint: "Use hints for supporting information, not essential instructions hidden behind hover.",
  input:
    "Supply a visible label or accessible name and the correct input type.",
  "input-otp":
    "Set the expected code length and give the input an accessible name.",
  label:
    "Match htmlFor to the input id so clicking the label focuses the control.",
  "mapped-form-fields":
    "Use stable field names and labels; form layout comes from the field definitions.",
  marquee: "Use sparingly and allow pointer or keyboard users to pause motion.",
  message: "Keep incoming and outgoing messages in a logical reading order.",
  "message-scroller":
    "Use the provider, root, viewport, content, and items together for scroll anchoring.",
  pagination: "Mark the current page and label previous and next navigation.",
  "password-input":
    "The visibility button is keyboard reachable and announces its current action.",
  popover: "Use a trigger with an accessible name and keep content concise.",
  "portal-container":
    "Scope portalled overlays to the intended container when embedding the UI.",
  progress: "Provide a label and an understandable progress value.",
  "radio-group":
    "Use for one choice from a small set; label the group and each option.",
  resizable:
    "The grip is a visual separator; add resize behavior in the owning layout.",
  "scroll-area":
    "Keep the scroll region reachable and ensure important content is not hidden.",
  select: "Use for a bounded option set and label the trigger.",
  separator:
    "Use decorative separators for visual grouping; use headings for semantic sections.",
  sheet: "Give the sheet a title and a clear way to close it.",
  sidebar:
    "Provide a labelled trigger and keep navigation order stable when collapsed.",
  skeleton:
    "Show placeholders only while content is loading; include status text when needed.",
  slider:
    "Set min, max, and step to match the domain; give the slider a label.",
  spinner:
    "Give an active spinner an accessible loading label or nearby status text.",
  switch: "Use for an immediate on/off setting and give it a label.",
  table:
    "Use header cells for column names and keep row content readable at narrow widths.",
  tabs: "Use short tab labels and place each panel next to its trigger in reading order.",
  textarea: "Provide a label and enough rows for the expected answer.",
  toaster:
    "Use notifications for feedback; do not rely on a toast as the only record of a result.",
  toggle: "Use aria-label for icon-only toggles and expose the pressed state.",
  "toggle-group":
    "Choose single or multiple selection deliberately and label the group.",
  tooltip:
    "Keep essential instructions visible elsewhere; the tooltip supplements its trigger.",
} as const;
