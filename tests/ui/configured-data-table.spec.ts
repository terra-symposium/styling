import { expect, test } from '@playwright/test';

test('drafts persist across pages and search, undo removal, and failed save', async ({ page }) => {
	await page.goto('/browser-test/configured-data-table/');
	const save = page.getByRole('button', { name: 'Save' });
	await expect(save).toBeDisabled();
	await page.getByRole('button', { name: 'Next' }).click();
	await page.getByRole('textbox', { name: 'Name' }).first().fill('Changed 11');
	await page.getByRole('searchbox', { name: 'Search Test records' }).fill('Record 1');
	await page.getByRole('searchbox', { name: 'Search Test records' }).fill('');
	await page.getByRole('button', { name: 'Next' }).click();
	await expect(page.getByRole('textbox', { name: 'Name' }).first()).toHaveValue('Changed 11');
	await page.getByRole('button', { name: 'Remove' }).first().click();
	await page.getByRole('button', { name: 'Undo' }).click();
	await expect(page.getByRole('textbox', { name: 'Name' }).first()).toHaveValue('Changed 11');
	const redo = page.getByRole('button', { name: 'Redo' });
	await expect(redo).toBeEnabled();
	await redo.click();
	await expect(page.getByRole('textbox', { name: 'Name' }).first()).toHaveValue('Record 12');
	await page.getByRole('button', { name: 'Undo' }).click();
	await expect(page.getByRole('textbox', { name: 'Name' }).first()).toHaveValue('Changed 11');
	await page.getByRole('button', { name: 'Toggle failure' }).click();
	await save.click();
	await expect(page.getByRole('alert')).toHaveText('Save failed');
	await expect(save).toBeEnabled();
	await page.getByRole('button', { name: 'Toggle failure' }).click();
	await save.click();
	await expect(page.getByTestId('saved')).toHaveText('12::Changed 11');
	await expect(save).toBeDisabled();
});

test('icon Add sits beside default search and focuses an inline row', async ({ page }) => {
	await page.goto('/browser-test/configured-data-table/');
	const add = page.getByRole('button', { name: 'Add' });
	const save = page.getByRole('button', { name: 'Save' });
	const search = page.getByRole('searchbox', { name: 'Search Test records' });
	const addBox = await add.boundingBox();
	const searchBox = await search.boundingBox();
	expect(addBox && searchBox && addBox.x < searchBox.x && Math.abs(addBox.y - searchBox.y) < 8).toBeTruthy();
	expect(await add.evaluate(element => [...element.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent).join('').trim())).toBe('');
	expect(await add.locator('svg').count()).toBe(1);
	await expect(search).not.toHaveAttribute('data-variant', 'ghost');
	await add.click();
	await expect(page.getByRole('textbox', { name: 'Name' }).first()).toBeFocused();
	await expect(save).toBeEnabled();
	await save.click();
	await expect(page.getByText('Correct the marked fields.')).toBeVisible();
	await expect(page.getByText('Name required')).toBeVisible();
});

test('conflict field errors keep the draft and allow retry', async ({ page }) => {
	await page.goto('/browser-test/configured-data-table/');
	await page.getByRole('button', { name: 'Next' }).click();
	const name = page.getByRole('textbox', { name: 'Name' }).first();
	await name.fill('Pending conflict edit');
	await page.getByRole('button', { name: 'Toggle conflict' }).click();
	const save = page.getByRole('button', { name: 'Save' });
	await save.click();
	await expect(page.getByText('This change conflicts with a newer update.')).toBeVisible();
	await expect(page.getByText('This record changed elsewhere.')).toBeVisible();
	await expect(name).toHaveValue('Pending conflict edit');
	await expect(save).toBeEnabled();
	await page.getByRole('button', { name: 'Toggle conflict' }).click();
	await save.click();
	await expect(page.getByTestId('saved')).toHaveText('12::Pending conflict edit');
});

test('row actions use overflow with staged delete outside it', async ({ page }) => {
	await page.goto('/browser-test/configured-data-table/');
	const remove = page.getByRole('button', { name: 'Remove r1', exact: true });
	const row = remove.locator('xpath=ancestor::tr');
	const buttons = row.getByRole('cell').last().getByRole('button');
	await expect(buttons).toHaveCount(2);
	await expect(buttons.nth(0)).toHaveAttribute('aria-label', 'Remove r1');
	await expect(buttons.nth(0)).toHaveClass(/text-red-600/u);
	await expect(buttons.nth(1)).toHaveAttribute('aria-label', 'More actions for r1');
	await buttons.nth(1).click();
	await expect(page.getByRole('button', { name: 'Inspect' })).toBeVisible();
});

test('server pages retain edits and respect row permissions', async ({ page }) => {
	await page.goto('/browser-test/server-data-table/');
	await expect(page.getByText('Server 1')).toBeVisible();
	await expect(page.getByRole('textbox', { name: 'Name' })).toHaveCount(9);
	await expect(page.getByRole('button', { name: 'Remove s1', exact: true })).toHaveCount(0);
	await expect(page.getByRole('button', { name: 'Remove s2', exact: true })).toBeVisible();
	await page.getByRole('button', { name: 'Next' }).click();
	await page.getByRole('textbox', { name: 'Name' }).first().fill('Changed server row');
	await page.getByRole('button', { name: 'Previous' }).click();
	await page.getByRole('button', { name: 'Next' }).click();
	await expect(page.getByRole('textbox', { name: 'Name' }).first()).toHaveValue('Changed server row');
	await page.getByRole('button', { name: 'Save' }).click();
	await expect(page.getByTestId('server-saved')).toHaveText('Changed server row');
});

test('narrow layout keeps Add and Save usable by keyboard', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 700 });
	await page.goto('/browser-test/configured-data-table/');
	const add = page.getByRole('button', { name: 'Add' });
	const save = page.getByRole('button', { name: 'Save' });
	await expect(add).toBeInViewport();
	await expect(save).toBeInViewport();
	await add.focus();
	await page.keyboard.press('Enter');
	await expect(page.getByRole('textbox', { name: 'Name' }).first()).toBeFocused();
	await page.keyboard.type('Keyboard entry');
	await save.focus();
	await page.keyboard.press('Enter');
	await expect(page.getByTestId('saved')).toContainText('13:');
});
