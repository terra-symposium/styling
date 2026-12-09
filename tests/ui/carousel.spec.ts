import { expect, test } from "@playwright/test";

// @terra-test-id styling.components.ui.carousel.render
// @terra-test-id styling.components.ui.carousel.update-selection
// @terra-test-id styling.components.ui.carousel.move-previous
// @terra-test-id styling.components.ui.carousel.move-next
// @terra-test-id styling.components.ui.carousel.publish-api
// @terra-test-id styling.components.ui.carousel.subscribe-selection
// @terra-test-id styling.components.ui.carousel.keyboard-navigation
// @terra-test-id styling.components.ui.carousel.content
// @terra-test-id styling.components.ui.carousel.item
// @terra-test-id styling.components.ui.carousel.previous-control
// @terra-test-id styling.components.ui.carousel.next-control
// @terra-test-id styling.components.ui.carousel.context
test("carousel exposes slide semantics and keeps controls in sync with pointer and keyboard navigation", async ({
  page,
}) => {
  await page.goto("/browser-test/carousel/");
  const island = page.locator("astro-island");
  const carousel = page.getByRole("region", { name: "Story carousel" });
  const previous = page.getByRole("button", { name: "Previous slide" });
  const next = page.getByRole("button", { name: "Next slide" });
  const selectedSlide = page.getByTestId("selected-slide");

  await expect(island).toBeVisible();
  await expect
    .poll(() => island.evaluate((element) => element.hasAttribute("ssr")))
    .toBe(false);
  await expect(carousel).toHaveAttribute("aria-roledescription", "carousel");
  await expect(carousel.getByRole("group")).toHaveCount(3);
  await expect(previous).toBeDisabled();
  await expect(next).toBeEnabled();
  await expect(selectedSlide).toHaveText("0");

  await next.click();
  await expect(previous).toBeEnabled();
  await expect(selectedSlide).toHaveText("1");
  await page.keyboard.press("ArrowRight");
  await expect(next).toBeDisabled();
  await expect(selectedSlide).toHaveText("2");
  await previous.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(next).toBeEnabled();
  await expect(previous).toBeEnabled();
  await expect(selectedSlide).toHaveText("1");
  await previous.click();
  await expect(previous).toBeDisabled();
  await expect(selectedSlide).toHaveText("0");
});

// @terra-test-id styling.components.ui.carousel.remove-selection-listener
test("carousel removes its selection listener when the owner unmounts it", async ({
  page,
}) => {
  await page.goto("/browser-test/carousel/");
  await expect(page.getByTestId("selected-slide")).toHaveText("0");
  const removedSelect = page.getByTestId("removed-select-listeners");
  const removedReInit = page.getByTestId("removed-reinit-listeners");
  const selectBeforeUnmount = Number(await removedSelect.textContent());
  const reInitBeforeUnmount = Number(await removedReInit.textContent());
  await page.getByRole("button", { name: "Unmount carousel" }).click();
  await expect(
    page.getByRole("region", { name: "Story carousel" }),
  ).toHaveCount(0);
  await expect(removedSelect).toHaveText(String(selectBeforeUnmount + 1));
  await expect(removedReInit).toHaveText(String(reInitBeforeUnmount + 1));
});
