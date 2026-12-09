import { expect, test } from '@playwright/test';

// @terra-test-id styling.components.ui.form-select.hydrated-rhf-selection
// @terra-test-id styling.components.ui.form-select.initialize-field
// @terra-test-id styling.components.ui.form-select.value-change
// @terra-test-id styling.components.ui.form-select.render-option
// @terra-test-id styling.components.ui.form-select.option
// @terra-test-id styling.components.ui.form-select.options
// @terra-test-id styling.components.ui.form-select.options-render-option
// @terra-test-id styling.components.ui.form-select.composed-options
// @terra-test-id styling.components.ui.form-select.option-item
test('FormSelect updates React Hook Form state and composed option helpers remain selectable', async ({ page }) => {
	await page.goto('/browser-test/form-select/');
	const island = page.locator('astro-island');
	const delivery = page.getByRole('combobox', { name: 'Delivery method' });
	await expect(island).toBeVisible();
	await expect.poll(() => island.evaluate(element => element.hasAttribute('ssr'))).toBe(false);
	await expect(delivery).toHaveText('Email');

	await delivery.click();
	await expect(page.getByRole('option', { name: 'Post' })).toBeVisible();
	await expect(page.getByRole('option', { name: 'Unavailable' })).toBeDisabled();
	await page.getByRole('option', { name: 'Post' }).click();
	await expect(page.getByTestId('form-value')).toHaveText('post');
	await expect(page.getByTestId('form-dirty')).toHaveText('true');
	await expect(page.getByTestId('form-touched')).toHaveText('true');
	await expect(page.getByTestId('callback')).toHaveText('post:post');

	await delivery.click();
	await page.getByRole('option', { name: 'No preference' }).click();
	await expect(page.getByTestId('form-value')).toHaveText('');
	await expect(page.getByTestId('callback')).toHaveText(':');
	await expect(delivery).toHaveText('No preference');

	const composed = page.getByRole('combobox', { name: 'Composed option list' });
	await composed.click();
	await expect(page.getByRole('option', { name: 'One' })).toBeVisible();
	await expect(page.getByRole('option', { name: 'Two' })).toBeVisible();
	await expect(page.getByRole('option', { name: 'Three' })).toBeVisible();
	await page.getByRole('option', { name: 'Two' }).click();
	await expect(composed).toHaveText('Two');
});
