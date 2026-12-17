---
name: presentation-template
description: Create and revise editable PowerPoint templates and a narrative demo deck.
metadata:
  related-files:
    - src/documents/presentation.ts
    - docs/styling/2-artifacts/presentation.mdx
skill: true
---

Keep the reusable design system in the template and the illustrative story in the demo. Use `createPresentationTemplate` and the document brand generator as the source of truth. Read the [design language reference](/styling/1-styling/0-workflow/references/terra-design-language/) before changing geometry, type, or colour.

## Template design

### Layout set

Keep a small set of structure-specific layouts: cover, homepage marquee, cards and badges, public or demo section, content, image with text, process, table, chart, list, theorist sketch, and campaign poster. Reuse content layouts for agendas and closing slides. Add a layout only when its editable geometry differs.

The marquee needs FAQ cards and hero badges. Microsoft explains [slide layouts](https://support.microsoft.com/en-us/powerpoint/what-is-a-slide-layout) and [template creation](https://support.microsoft.com/en-gb/powerpoint/create-and-save-a-powerpoint-template).

### Framing

Put the colour field, rules, process bars, numbers, and brand mark on each layout. Place title, subtitle, body, and relevant image, table, or chart placeholders in the remaining space. Use a footer and dynamic slide number on every layout.

Do not layer duplicate image insertion boxes over supplied starter images. Put content-bearing cards and badges on editable starter slides as native shapes. Keep a card's heading and body in one rounded text shape; group an icon with its badge when they move together.

A demo-only shape does not make a reusable layout. See Microsoft's [placeholder guidance](https://support.microsoft.com/en-gb/powerpoint/add-edit-or-remove-a-placeholder-on-a-slide-layout).

### Brand

Match the Website marquee with long, staggered term rows and a hard crop at the colour split. Keep text within slide bounds so no words stray onto PowerPoint's editing canvas. Do not replace the marquee with isolated words in a grid.

Align the wordmark, title, body, chart, and table to one left inset. Wordmark images may include invisible padding; prefer editable text for Terra's small slide mark. Keep custom-logo support when supplied.

### Palette

Derive fill and text roles from one generated hue and its light and dark scales. Use light surfaces with dark text for business reading, saturated primary with contrast-tested text for public emphasis, and dark-scale light text for demos. Do not offer saturation as a user option.

### Editable content

Chart layouts need a chart placeholder and adjacent takeaway area. Size native charts to that area. Table and picture layouts need native placeholders. Use simple row rules without an outer table border; keep decorative objects behind placeholders.

Every offered layout needs usable title and content placeholders. Do not expose decorative-only masters in PowerPoint's Layout menu. Put list decoration on editable paragraph text so entries can grow or shrink. Avoid fixed rows or shapes that imply content exists when it does not.

### Imagery

Image-led layouts need native picture placeholders in the `.potx` and editable picture shapes in demo slides. Compare a current Website screenshot with rendered slides before choosing geometry or colour. Use a real Website theorist sketch from production Sanity and match its slide copy; do not substitute another portrait.

Style the archival campaign poster like the Website flyer: slight rotation, soft corners, and restrained shadow. Keep the treatment in both demo and editable starter. Do not use PptxGenJS `rounding` for rectangles; it makes an ellipse. Check shadows in OOXML and a presentation viewer.

### Starter files

The `.potx` opens with populated editable examples for each layout: nested lists, card and badge variants, native DataTable and chart, replaceable workshop image, theorist sketch, and poster. Use 50% transparency for the sketch so it colour-burns into the slide field without a white panel. Keep the wordmark and dynamic slide number in the footer. Preserve the full design language in the layouts.

The `.pptx` demo needs content on those layouts so a reader can duplicate slides to edit native charts and tables.

## Demo as a test

### Story

Write one plausible illustrative story with a beginning, middle, and end. Label invented data as illustrative. Keep numbers consistent across tables, charts, metrics, and conclusions.

Use distinct slides for long and short text, light and dark contrast, a four-column process, image cropping and replacement, editable tables and charts, and the closing decision. Avoid slides that only explain how to use the template.

### Inspect

Build both files and render every slide. Inspect a montage and individual slides where text may clip. Open the `.pptx` and `.potx` in PowerPoint. Create a slide from a complex layout and check decorations, placeholders, alignment, and insertion affordances. Check theme colours and native chart and table parts.

### Typography

Export review previews from PowerPoint; LibreOffice may substitute Terra's Office fonts. Ship installable TTFs beside the deck and check family names in the theme and slide text. AUTHENTIC Sans allows preview and print embedding, not editable embedding.
