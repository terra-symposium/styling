import { expect, test } from '@playwright/test';

// @terra-test-id styling.docs.variants.introduction
// @terra-test-id styling.docs.variants.button-matrix
// @terra-test-id styling.docs.variants.card-matrix
// @terra-test-id styling.docs.variants.button-rows
// @terra-test-id styling.docs.variants.card-rows
// @terra-test-id styling.docs.variants.cells
// @terra-test-id styling.docs.variants.render

test('published variant guide renders both complete color and treatment matrices', async ({ page }, testInfo) => {
	await page.goto('/styling/1-colouring/1-variants/');

	await expect(
		page.getByText('The colour matrix is a visual index of supported combinations. Each row is a color; each column is a treatment. The examples show the real button and card components.'),
	).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Button actions' })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Card surfaces' })).toBeVisible();

	const buttonTable = page.getByRole('heading', { name: 'Button actions' }).locator('xpath=following::table[1]');
	const cardTable = page.getByRole('heading', { name: 'Card surfaces' }).locator('xpath=following::table[1]');
	const headers = ['Color', 'saturated', 'outline', 'ghost', 'tonal', 'glass', 'underline'];
	const colors = ['primary', 'secondary', 'gray', 'destructive', 'success', 'caution'];

	for (const table of [buttonTable, cardTable]) {
		await expect(table.locator('thead th')).toHaveText(headers);
		await expect(table.locator('tbody tr')).toHaveCount(colors.length);
		await expect(table.locator('tbody tr td:first-child')).toHaveText(colors);
		await expect(table.getByText('primary-saturated')).toBeVisible();
		await expect(table.getByText('primary-ghost')).toBeVisible();
	}

	await expect(buttonTable.getByText('caution-underline')).toBeVisible();
	await expect(cardTable.getByText('caution-glass')).toBeVisible();
	await page.screenshot({ path: testInfo.outputPath('variant-matrices.png'), fullPage: true });
});
