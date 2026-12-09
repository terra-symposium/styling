import assert from "node:assert/strict";
import { expect, test } from "@playwright/test";

// @terra-test-id styling.components.ui.radio-group.initializes
test("radio group seeds the default form value without marking the field dirty", async ({
  page,
}) => {
  await page.goto("/browser-test/radio-group/");
  const island = page.locator("astro-island");
  const email = page.getByRole("radio", { name: "Email" });

  await expect(island).toBeVisible();
  await expect
    .poll(() => island.evaluate((element) => element.hasAttribute("ssr")))
    .toBe(false);
  assert.equal(await email.getAttribute("aria-checked"), "true");
  await expect(email).toHaveAttribute("aria-checked", "true");
  await expect(page.getByTestId("form-value")).toHaveText("email");
  await expect(page.getByTestId("form-dirty")).toHaveText("false");
  await expect(page.getByTestId("form-touched")).toHaveText("false");
});

// @terra-test-id styling.components.ui.radio-group.change
test("radio group persists selection before notifying the caller", async ({
  page,
}) => {
  await page.goto("/browser-test/radio-group/");
  const post = page.getByRole("radio", { name: "Post" });
  await post.click();
  await expect(post).toHaveAttribute("aria-checked", "true");
  await expect(page.getByTestId("form-value")).toHaveText("post");
  await expect(page.getByTestId("form-dirty")).toHaveText("true");
  await expect(page.getByTestId("form-touched")).toHaveText("true");
  await expect(page.getByTestId("callback")).toHaveText("post:post");
});
