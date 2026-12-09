import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import JSZip from "jszip";


/**
 * Converts a generated PowerPoint deck into a PowerPoint template package.
 *
 * @param {string} srcPath - Path to the generated `.pptx` deck.
 * @param {string} destPath - Path where the `.potx` package is written.
 * @returns {Promise<void>} Resolves after the converted template is written.
 */
// @terra-test-source styling.scripts.powerpoint-template.convert
export async function createPowerPointTemplate(srcPath, destPath) {
  const zip = await JSZip.loadAsync(await readFile(srcPath));
  const contentTypes = zip.file("[Content_Types].xml");
  if (!contentTypes) {
    throw new Error(
      `Missing package content types in ${path.basename(srcPath)}.`,
    );
  }
  let xml = await contentTypes.async("string");
  const presentationOverride =
    /<Override\b(?=[^>]*\bPartName="\/ppt\/presentation\.xml")(?=[^>]*\bContentType="[^"]+")[^>]*\/>/;
  if (!presentationOverride.test(xml)) {
    throw new Error(
      `Missing presentation content type in ${path.basename(srcPath)}.`,
    );
  }
  xml = xml.replace(
    presentationOverride,
    '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.template.main+xml"/>',
  );
  zip.file("[Content_Types].xml", xml);
  await writeFile(destPath, await zip.generateAsync({ type: "nodebuffer" }));
}
