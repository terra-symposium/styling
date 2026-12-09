import { expect, test } from "@playwright/test";

// @terra-test-id styling.components.ui.password-input.initial-and-toggle
test("PasswordInput starts hidden and toggles visibility with an accessible button", async ({
  page,
}) => {
  await page.goto("/browser-test/password/");
  const island = page.locator("astro-island");
  const input = page.getByRole("textbox", { name: "Account password" });

  await expect(island).toBeVisible();
  await expect
    .poll(() => island.evaluate((element) => element.hasAttribute("ssr")))
    .toBe(false);
  await expect(input).toHaveAttribute("type", "password");
  await expect(input).toHaveAttribute("autocomplete", "current-password");
  await expect(input).toHaveValue("test-secret");

  const showButton = page.getByRole("button", { name: "Show password" });
  await expect(showButton).toHaveAttribute("aria-pressed", "false");
  await showButton.click();
  await expect(input).toHaveAttribute("type", "text");
  const hideButton = page.getByRole("button", { name: "Hide password" });
  await expect(hideButton).toHaveAttribute("aria-pressed", "true");
  await hideButton.click();
  await expect(input).toHaveAttribute("type", "password");
  await expect(
    page.getByRole("button", { name: "Show password" }),
  ).toHaveAttribute("aria-pressed", "false");
});
