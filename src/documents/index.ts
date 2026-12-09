/**
 * src/documents/index.ts
 * Exports document, presentation, spreadsheet, and theme helpers.
 */
/*
 * src/documents/index.ts
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { fileURLToPath } from "node:url";

/*//////////////////////////////////////////////////
EXPORTS
//////////////////////////////////////////////////*/

export { createDocumentBrand, randomDocumentHue } from "./theme.js";
export type {
  DocumentColors,
  DocumentColorScales,
  TerraDocumentBrand,
  TerraDocumentBrandOptions,
} from "./theme.js";
export {
  applyPresentationBrand,
  createPresentationTemplate,
  editPresentationTemplate,
  replaceOfficeText,
} from "./presentation.js";
export type { PresentationTemplateOptions } from "./presentation.js";
export {
  createSpreadsheetTemplate,
  editSpreadsheetTemplate,
} from "./spreadsheet.js";
export type {
  SpreadsheetCellEdits,
  SpreadsheetTemplateOptions,
} from "./spreadsheet.js";
export {
  createWordTemplate,
  writeWordTemplate,
  editWordTemplate,
} from "./document.js";
export type { WordTemplateOptions } from "./document.js";

/*//////////////////////////////////////////////////
TEMPLATE FILES
//////////////////////////////////////////////////*/

/**
 * Names of the editable starter files shipped with the package.
 */
export const DOCUMENT_TEMPLATE_FILES = {
  presentation: "terra-presentation.pptx",
  presentationPotx: "terra-presentation.potx",
  spreadsheet: "terra-spreadsheet.xlsx",
  document: "terra-document.docx",
  documentDemo: "terra-document-demo.docx",
} as const;


/**
 * Resolves the on-disk path to a shipped native Office template.
 *
 * @param name - One of the file names listed in `DOCUMENT_TEMPLATE_FILES`.
 *
 * @return The absolute path to the packaged template.
 */
// @terra-test-source styling.documents.resolve-template
export function resolveDocumentTemplate(
  name: (typeof DOCUMENT_TEMPLATE_FILES)[keyof typeof DOCUMENT_TEMPLATE_FILES],
): string {
  return fileURLToPath(new URL(`./templates/${name}`, import.meta.url));
}
