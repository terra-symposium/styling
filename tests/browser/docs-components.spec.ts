/**
 * tests/browser/docs-components.spec.ts
 * Checks component documentation routes in a browser.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";

const componentsPath = "/styling/1-colouring/2-components/";
const alertPath = `${componentsPath}alert/`;
const componentSlugs = readdirSync(
  fileURLToPath(
    new URL("../../docs/styling/1-colouring/2-components/", import.meta.url),
  ),
)
  .filter((file) => file.endsWith(".mdx") && file !== "index.mdx")
  .map((file) => file.slice(0, -4));

/**
 * Captures page and console errors emitted during a browser check.
 *
 * @param page Browser page to observe.
 *
 * @returns Captured runtime error messages.
 */
function captureRuntimeErrs(page: import("@playwright/test").Page) {
  const errs: string[] = [];
  page.on("pageerror", (err) => errs.push(err.message));
  page.on("console", (message) => {
    if (message.type() === "error") errs.push(message.text());
  });
  return errs;
}

/**
 * Checks that the page hydrates without displaying an error or logging runtime failures.
 *
 * @param page Hydrated component documentation page.
 * @param errs Runtime errors captured from the page.
 */
async function expectHealthyHydration(
  page: import("@playwright/test").Page,
  errs: string[],
) {
  await page.waitForTimeout(750);
  await expect(
    page.getByRole("heading", {
      name: "Documentation interface could not load",
    }),
  ).toHaveCount(0);
  expect(errs, errs.join("\n")).toEqual([]);
}

test("every component reference route renders its TSDoc guidance", async ({
  request,
}) => {
  const responses = await Promise.all(
    componentSlugs.map(async (slug) => ({
      slug,
      response: await request.get(`${componentsPath}${slug}/`),
    })),
  );

  expect(componentSlugs.length).toBeGreaterThan(0);
  for (const { slug, response } of responses) {
    expect(response.status(), slug).toBe(200);
    const html = await response.text();
    expect(html, slug).toContain("Use this component when");
    expect(html, slug).toContain("Avoid hand-built alternatives");
  }
});

test("every component reference route hydrates without runtime errors", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const errs = captureRuntimeErrs(page);

  for (const slug of componentSlugs) {
    await page.goto(`${componentsPath}${slug}/`);
    await expect(
      page.getByRole("heading", { name: "Use this component when" }),
      slug,
    ).toBeVisible();
    await page.waitForTimeout(300);
    expect(errs, `${slug}: ${errs.join("\n")}`).toEqual([]);
  }
});

test("component catalogue hydrates and filters to a matching component", async ({
  page,
}) => {
  // hygiene-ignore single-use -- Keep this mutable listener buffer alive across async navigation and hydration checks.
  const errs = captureRuntimeErrs(page);
  await page.goto(componentsPath);

  await expect(page).toHaveTitle(/Components · Styling/);
  await expect(page.getByRole("heading", { name: "Components" })).toBeVisible();
  await expectHealthyHydration(page, errs);

  await page.getByPlaceholder("Search by name").fill("Alert");
  await expect(
    page.getByRole("link", { name: "Alert", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Button", exact: true }),
  ).toHaveCount(0);
});

test("Alert reference renders its use and avoid guidance and working code tab", async ({
  page,
}) => {
  // hygiene-ignore single-use -- Keep this mutable listener buffer alive across async navigation and hydration checks.
  const errs = captureRuntimeErrs(page);
  await page.goto(alertPath);

  await expect(page).toHaveTitle(/Alert.*Styling/);
  await expect(
    page.getByRole("heading", { name: "Use this component when" }),
  ).toBeVisible();
  await expect(page.getByText(/persistent feedback in the page/)).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Avoid hand-built alternatives" }),
  ).toBeVisible();
  await expect(page.getByText(/hand-styled div with role=/)).toBeVisible();
  await expectHealthyHydration(page, errs);

  const codeTab = page.getByRole("tab", { name: "Code" });
  await codeTab.click();
  await expect(codeTab).toHaveAttribute("aria-selected", "true");
  await expect(
    page.getByRole("button", { name: "Copy" }).first(),
  ).toBeVisible();
});

test("Alert reference stays within a narrow viewport", async ({ page }) => {
  // hygiene-ignore single-use -- Keep this mutable listener buffer alive across async navigation and hydration checks.
  const errs = captureRuntimeErrs(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(alertPath);

  await expect(page.getByRole("heading", { name: "Alert" })).toBeVisible();
  await expectHealthyHydration(page, errs);
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth,
    ),
  ).toBe(true);
});
