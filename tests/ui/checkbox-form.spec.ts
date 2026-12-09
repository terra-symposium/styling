import { expect, test } from "@playwright/test";

// @terra-test-id styling.components.ui.checkbox.initializes-form-value
// @terra-test-id styling.components.ui.checkbox.persists-change
// @terra-test-id styling.components.ui.checkbox.callback-after-persist
test("registered Checkbox initializes form state and persists before notifying its callback", async ({
  page,
}) => {
  await page.goto("/browser-test/checkbox/");
  const island = page.locator("astro-island");
  const checkbox = page.getByRole("checkbox", { name: "Accept the terms" });

  await expect(island).toBeVisible();
  await expect
    .poll(() => island.evaluate((element) => element.hasAttribute("ssr")))
    .toBe(false);
  await expect(checkbox).toHaveAttribute("aria-checked", "true");
  await expect(page.getByTestId("form-value")).toHaveText("true");
  await expect(page.getByTestId("form-dirty")).toHaveText("false");

  await checkbox.click();
  await expect(checkbox).toHaveAttribute("aria-checked", "false");
  await expect(page.getByTestId("form-value")).toHaveText("false");
  await expect(page.getByTestId("form-dirty")).toHaveText("true");
  await expect(page.getByTestId("form-touched")).toHaveText("true");
  await expect(page.getByTestId("callback")).toHaveText("false:false");
});
