/**
 * src/components/ui/index.ts
 * Public barrel for shared UI components, compositions, and style contracts.
 */

/*//////////////////////////////////////////////////
EXPORTS
//////////////////////////////////////////////////*/

// ACTIONS AND FORM CONTROLS
export * from './button.js';
export * from './button-group.js';
export * from './checkbox.js';
export * from './combobox.js';
export * from './form-select.js';
export * from './form.js';
export * from './fieldset.js';
export * from './input.js';
export * from './input-otp.js';
export * from './label.js';
export * from './password-input.js';
export * from './radio-group.js';
export * from './select.js';
export * from './slider.js';
export * from './switch.js';
export * from './textarea.js';
export * from './toggle.js';
export * from './toggle-group.js';

// CONTENT AND FEEDBACK
export * from './alert.js';
export * from './avatar.js';
export { AvatarImg as AvatarImage } from './avatar.js';
export * from './badge.js';
export * from './bubble.js';
export * from './code-block.js';
export * from './card.js';
export * from './empty.js';
export * from './hint.js';
export * from './message.js';
export * from './message-scroller.js';
export * from './marquee.js';
export * from './progress.js';
export * from './skeleton.js';
export * from './spinner.js';
export * from './table.js';

// MENUS AND OVERLAYS
export * from './alert-dialog.js';
export * from './command.js';

// COMPATIBILITY
export { Cmd as Command, CmdDialog as CommandDialog, CmdInput as CommandInput, CmdList as CommandList, CmdEmpty as CommandEmpty, CmdGroup as CommandGroup, CmdItem as CommandItem } from './command.js';
export {
	CtxMenu as ContextMenu,
	CtxMenuTrigger as ContextMenuTrigger,
	CtxMenuContent as ContextMenuContent,
	CtxMenuItem as ContextMenuItem,
	CtxMenuSeparator as ContextMenuSeparator,
	CtxMenuSub as ContextMenuSub,
	CtxMenuSubContent as ContextMenuSubContent,
	CtxMenuSubTrigger as ContextMenuSubTrigger,
} from './context-menu.js';
export * from './context-menu.js';
export * from './dialog.js';
export * from './drawer.js';
export * from './dropdown-menu.js';
export * from './popover.js';
export * from './sheet.js';
export * from './sonner.js';
export * from './tooltip.js';
export { default as TextTooltip } from './tooltip.js';

// NAVIGATION AND LAYOUT
export * from './accordion.js';
export * from './calendar.js';
export * from './carousel.js';
export * from './collapsible.js';
export * from './pagination.js';
export { PaginationPrev as PaginationPrevious } from './pagination.js';
export * from './portal-container.js';
export * from './resizable.js';
export * from './scroll-area.js';
export * from './separator.js';
export * from './sidebar.js';
export * from './tabs.js';

// DATA TABLES
export * from '../data-list.js';
export * from '../data-table.js';

// FORM COMPOSITIONS
export { MappedForm } from '../mapped-form.js';
export type { MappedFormFieldFor, MappedFormSchema } from '../mapped-form.js';
export * from '../field.js';
export * from '../forms.js';
export * from '../docs/toolbar-frame.js';

// STYLE VARIANTS
export * from './variants.js';

// TYPES
export * from './types.js';
