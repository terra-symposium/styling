/**
 * src/ui/index.ts
 * Public entry point for shared Styling utilities, components, and theme types.
 */

/*//////////////////////////////////////////////////
EXPORTS
//////////////////////////////////////////////////*/

// UTILITIES
export { cn, transformChildrenToString } from '../lib/cn.js';

// DOCUMENTATION COMPONENTS
export { DocsToolbarFrame } from '../components/docs/toolbar-frame.js';

// UI COMPONENTS
export * from '../components/ui/index.js';
export * from '../components/data-list.js';
export * from '../components/data-table.js';
export { actionResultFailed, MappedForm } from '../components/mapped-form.js';
export type { MappedFormFieldFor, MappedFormSchema } from '../components/mapped-form.js';
export type { MappedFormField } from '../components/forms.js';

// THEME UTILITIES
export { colors, invert, isDarkMode, applyHue, flattenColors, getHue } from '../lib/hue.js';

// THEME TYPES
export type { ArrayOf12, ColorGenOpts, ColorScales, FormLayout } from '../lib/types.js';

export * from '../components/configured-data-table.js';
