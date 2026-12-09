import { expect, test } from "@playwright/test";

// @terra-test-id styling.components.ui.combobox.render
// @terra-test-id styling.components.ui.combobox.resolve-selection
// @terra-test-id styling.components.ui.combobox.render-option
// @terra-test-id styling.components.ui.combobox.select-option
test("combobox resolves, renders, selects, and clears an option", async ({
  page,
}) => {
  await page.goto("/browser-test/combobox/");
  const island = page.locator("astro-island");
  await expect(island).toBeVisible();
  await expect
    .poll(() => island.evaluate((element) => element.hasAttribute("ssr")))
    .toBe(false);

  const trigger = page.getByRole("combobox", { name: "Country", exact: true });
  await expect(trigger).toHaveText(/Australia/u);
  await trigger.click();
  await expect(page.getByTestId("option-nz")).toHaveText("New Zealand region");
  await page.getByRole("option", { name: "New Zealand region" }).click();
  await expect(page.getByTestId("selected")).toHaveText("nz");
  await expect(trigger).toHaveText(/New Zealand/u);

  await trigger.click();
  await page.getByRole("option", { name: "New Zealand region" }).click();
  await expect(page.getByTestId("selected")).toHaveText("none");
  await expect(trigger).toHaveText("Select country...");
});

// @terra-test-id styling.components.ui.combobox.clear-search
// @terra-test-id styling.components.ui.combobox.stale-selection
test("clearing search and removing the selected option report empty state once", async ({
  page,
}) => {
  await page.goto("/browser-test/combobox/");
  const island = page.locator("astro-island");
  await expect(island).toBeVisible();
  await expect
    .poll(() => island.evaluate((element) => element.hasAttribute("ssr")))
    .toBe(false);

  await page.getByRole("combobox", { name: "Country", exact: true }).click();
  const search = page.getByPlaceholder("Search countries...");
  await search.fill("New");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("New Zealand region");
  await page.getByRole("button", { name: "Clear search query" }).click();
  await expect(search).toHaveValue("");
  await expect(page.getByTestId("search")).toHaveText("");

  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Remove selected option" }).click();
  await expect(page.getByTestId("selected")).toHaveText("none");
});

// @terra-test-id styling.components.ui.combobox.no-callback
test("combobox remains usable when selection is not observed", async ({
  page,
}) => {
  await page.goto("/browser-test/combobox/");
  const island = page.locator("astro-island");
  await expect(island).toBeVisible();
  await expect
    .poll(() => island.evaluate((element) => element.hasAttribute("ssr")))
    .toBe(false);

  const trigger = page.getByRole("combobox", { name: "Unobserved country" });
  await trigger.click();
  await page.getByRole("option", { name: "New Zealand" }).click();
  await expect(trigger).toHaveText(/New Zealand/u);
});
