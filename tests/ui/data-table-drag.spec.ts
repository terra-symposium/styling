import { expect, test } from "@playwright/test";

async function dragEvent(
  target: import("@playwright/test").Locator,
  type: "dragstart" | "dragover" | "drop" | "dragend",
  clientY = 0,
  data = "",
) {
  await target.evaluate(
    (element, detail) => {
      const scope = window as typeof window & { __dataTableTransfer?: DataTransfer };
      if (detail.type === "dragstart") {
        scope.__dataTableTransfer = new DataTransfer();
        scope.__dataTableTransfer.setData("text/plain", detail.data);
      }
      element.dispatchEvent(
        new DragEvent(detail.type, {
          bubbles: true,
          cancelable: true,
          dataTransfer: scope.__dataTableTransfer,
          clientY: detail.clientY,
        }),
      );
      if (detail.type === "drop" || detail.type === "dragend") {
        delete scope.__dataTableTransfer;
      }
    },
    { type, clientY, data },
  );
}

async function expectInsertionEdge(
  row: import("@playwright/test").Locator,
  edge: "before" | "after",
) {
  await expect(row).toHaveClass(new RegExp(`data-table-drop-${edge}`, "u"));
  const cells = await row.locator("td").all();
  expect(cells).toHaveLength(2);
  for (const cell of cells) {
    const shadow = await cell.evaluate(element => getComputedStyle(element).boxShadow);
    expect(shadow).toMatch(
      edge === "before"
        ? /^rgb\(\d+, \d+, \d+\) 0px 4px 0px 0px inset$/u
        : /^rgb\(\d+, \d+, \d+\) 0px -4px 0px 0px inset$/u,
    );
  }
}

// @terra-test-id styling.components.data-table.drag.preview
// @terra-test-id styling.components.data-table.drag.before-and-after
// @terra-test-id styling.components.data-table.drag.reorder-callback
test("DataTable shows both insertion edges, updates the preview, and reorders on drop", async ({
  page,
}) => {
  await page.goto("/browser-test/data-table/");
  const adaHandle = page.getByRole("button", { name: "Drag Ada" });
  const adaRow = page.getByTestId("row-ada");
  const graceRow = page.getByTestId("row-grace");
  const graceBounds = await graceRow.boundingBox();
  expect(graceBounds).not.toBeNull();
  await dragEvent(adaHandle, "dragstart", 0, "ada");
  await expect(adaRow).toHaveClass(/opacity-40/u);
  await dragEvent(graceRow, "dragover", graceBounds!.y + 1);
  await expectInsertionEdge(graceRow, "before");

  await dragEvent(graceRow, "dragover", graceBounds!.y + graceBounds!.height - 1);
  await expect(graceRow).not.toHaveClass(/data-table-drop-before/u);
  await expectInsertionEdge(graceRow, "after");

  await dragEvent(adaRow, "dragover", 0);
  await expect(graceRow).not.toHaveClass(/data-table-drop-after/u);
  await dragEvent(graceRow, "drop", graceBounds!.y + graceBounds!.height - 1);
  await expect(page.getByTestId("last-drop")).toHaveText("ada:grace:after");
  await expect(page.getByTestId("row-order")).toHaveText("grace,ada");

  await page.reload();
  const graceHandle = page.getByRole("button", { name: "Drag Grace" });
  const reloadedAdaRow = page.getByTestId("row-ada");
  const adaBounds = await reloadedAdaRow.boundingBox();
  expect(adaBounds).not.toBeNull();
  await dragEvent(graceHandle, "dragstart", 0, "grace");
  await dragEvent(reloadedAdaRow, "dragover", adaBounds!.y + 1);
  await expectInsertionEdge(reloadedAdaRow, "before");
  await dragEvent(reloadedAdaRow, "drop", adaBounds!.y + 1);
  await expect(page.getByTestId("last-drop")).toHaveText("grace:ada:before");
  await expect(page.getByTestId("row-order")).toHaveText("grace,ada");
});
