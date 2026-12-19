/**
 * Runs the Styling browser suite and merges its JUnit cases into canonical reports.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { parseJUnit, writeReports } from './test-report.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const domain = process.argv[2] === 'ui' ? 'ui' : 'theme';
const testDirectory = domain === 'ui' ? 'tests/ui' : 'tests/theme';
const replaceFiles =
	domain === 'ui'
		? [
				'tests/ui/calendar-focus.spec.ts',
				'tests/ui/checkbox-form.spec.ts',
				'tests/ui/carousel.spec.ts',
				'tests/ui/combobox.spec.ts',
				'tests/ui/empty.spec.ts',
				'tests/ui/data-table-drag.spec.ts',
                'tests/ui/configured-data-table.spec.ts',
				'tests/ui/password-input.spec.ts',
				'tests/ui/radio-group.spec.ts',
				'tests/ui/form-select.spec.ts',
			]
		: ['tests/theme/variant-background.spec.ts'];
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'styling-browser-junit-'));
const junit = path.join(temp, 'browser.xml');
const browserOutput = path.join(temp, 'playwright');
const screenshotPath = path.join(temp, 'variant-background-white.png');

try {
	const result = spawnSync('pnpm', ['exec', 'playwright', 'test', '--config', 'tests/theme/playwright.config.ts', testDirectory], {
		cwd: root,
		stdio: 'inherit',
		env: {
			...process.env,
			STYLING_BROWSER_JUNIT_FILE: junit,
			STYLING_BROWSER_TESTS: 'true',
			STYLING_PLAYWRIGHT_OUTPUT_DIR: browserOutput,
		},
	});
	const records = fs.existsSync(junit) ? parseJUnit(fs.readFileSync(junit, 'utf8'), 'browser') : [];
	if (records.length) {
		const generatedScreenshot = fs.existsSync(browserOutput)
			? fs.readdirSync(browserOutput, { recursive: true }).find(name => path.basename(String(name)) === 'variant-background-white.png')
			: undefined;
		if (generatedScreenshot) {
			fs.mkdirSync(path.dirname(screenshotPath), { recursive: true });
			fs.copyFileSync(path.join(browserOutput, generatedScreenshot), screenshotPath);
		}
		await writeReports(records, undefined, {
			replaceFiles,
			...(domain === 'theme' && fs.existsSync(screenshotPath)
				? {
						screenshotsByFile: {
							'tests/theme/variant-background.spec.ts': screenshotPath,
						},
					}
				: {}),
			...(domain === 'theme' ? { removeFiles: ['tests/browser/variant-background.spec.ts'] } : {}),
		});
	} else if (result.status === 0) console.error('No JUnit test cases were found for browser.');
	process.exitCode = result.status ?? 1;
} finally {
	fs.rmSync(temp, { recursive: true, force: true });
}
