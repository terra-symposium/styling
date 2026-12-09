/**
 * tests/tooling/reporting.test.ts
 * Covers JUnit normalization, domain upserts, and canonical report files.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import ExcelJS from 'exceljs';
import JSZip from 'jszip';
import { filesForDomain, hasTestDomain, mergeTestResults, parseJUnit, writeReports } from '../../scripts/test-report.mjs';
import type { TestResult } from '../../scripts/test-report.mjs';

describe('styling.reporting', () => {
	// @terra-test-id styling.scripts.test-report.manifest-domains
	it('expands current unit ownership and recognizes configured report domains', () => {
		assert.ok(filesForDomain('ui').includes('tests/ui/forms.test.ts'));
		assert.ok(filesForDomain('theme').includes('tests/theme/hue.test.ts'));
		assert.ok(!filesForDomain('ui').some(file => file.endsWith('.spec.ts')));
		assert.equal(hasTestDomain('ui'), true);
		assert.equal(hasTestDomain('unknown'), false);
	});

	// @terra-test-id styling.scripts.test-report.junit-records
	it('maps JUnit assertions to stable domain records and failure states', () => {
		const rows = parseJUnit(
			`<?xml version="1.0"?><testsuite><testcase classname="tests/ui/forms.test.ts" name="renders an accessible field" time="0.012"/><testcase classname="tests/ui/forms.test.ts" name="rejects invalid input" time="0.003"><failure message="expected error">assertion failed</failure></testcase><testcase classname="tests/ui/forms.test.ts" name="skips unavailable browser"><skipped/></testcase></testsuite>`,
			'ui',
		);

		assert.equal(rows.length, 3);
		assert.equal(rows[0]?.file, 'tests/ui/forms.test.ts');
		assert.deepEqual(
			rows.map(row => row.status),
			['passed', 'failed', 'skipped'],
		);
		assert.equal(rows[0].durationMs, 12);
		assert.equal(rows[1].error, 'assertion failed');
		assert.equal(rows[0].id, 'ui/tests/ui/forms.test.ts/renders an accessible field');
	});

	// @terra-test-id styling.scripts.test-report.source-file
	it('prefers the JUnit source file over a generic test classname', () => {
		const rows = parseJUnit(`<testsuites><testcase classname="test" file="${path.join(process.cwd(), 'tests/ui/alert.test.tsx')}" name="alert has a status role" time="0.001"/></testsuites>`, 'ui');

		assert.equal(rows[0]?.file, 'tests/ui/alert.test.tsx');
		assert.equal(rows[0]?.id, 'ui/tests/ui/alert.test.tsx/alert has a status role');
	});

	// @terra-test-id styling.scripts.test-report.browser-owner
	it('resolves a browser spec path and report domain from its manifest owner', () => {
		const rows = parseJUnit(
			'<testsuites><testcase classname="variant-background.spec.ts" name="renders the theme guide"/><testcase classname="theme/variant-background.spec.ts" name="reports a theme-owned relative path"/><testcase classname="ui/calendar-focus.spec.ts" name="reports a UI-owned relative path"/></testsuites>',
			'browser',
		);

		assert.equal(rows[0]?.file, 'tests/theme/variant-background.spec.ts');
		assert.equal(rows[0]?.domain, 'theme');
		assert.equal(rows[1]?.file, 'tests/theme/variant-background.spec.ts');
		assert.equal(rows[1]?.domain, 'theme');
		assert.equal(rows[2]?.file, 'tests/ui/calendar-focus.spec.ts');
		assert.equal(rows[2]?.domain, 'ui');
	});

	// @terra-test-id styling.scripts.test-report.partial-merge
	it('theme browser runs preserve theme unit records and replace only the executed browser identity', () => {
		const prior: TestResult[] = [
			{
				id: 'theme/unit',
				domain: 'theme',
				file: 'tests/theme/hue.test.ts',
				title: 'unit case',
				status: 'passed',
				durationMs: 0,
				error: '',
			},
			{
				id: 'theme/browser-old',
				domain: 'theme',
				file: 'tests/theme/variant-background.spec.ts',
				title: 'old browser case',
				status: 'failed',
				durationMs: 0,
				error: '',
			},
			{
				id: 'theme/browser-old-absolute',
				domain: 'theme',
				file: path.join(process.cwd(), 'tests/theme/variant-background.spec.ts'),
				title: 'old absolute-path browser case',
				status: 'failed',
				durationMs: 0,
				error: '',
			},
			{
				id: 'theme/browser-old-relative',
				domain: 'theme',
				file: 'theme/variant-background.spec.ts',
				title: 'old domain-relative browser case',
				status: 'failed',
				durationMs: 0,
				error: '',
			},
			{
				id: 'tooling/retired-file-failure',
				domain: 'tooling',
				file: path.join(process.cwd(), 'tests/tooling/hygiene-runner-commands.test.mjs'),
				title: 'retired synthetic file failure',
				status: 'failed',
				durationMs: 0,
				error: '',
			},
		];
		const next: TestResult[] = [
			{
				id: 'theme/browser-new',
				domain: 'theme',
				file: 'tests/theme/variant-background.spec.ts',
				title: 'browser case',
				status: 'passed',
				durationMs: 0,
				error: '',
			},
		];

		assert.deepEqual(
			mergeTestResults(prior, next, {
				replaceFiles: ['tests/theme/variant-background.spec.ts'],
				removeFiles: ['tests/browser/variant-background.spec.ts', 'tests/tooling/hygiene-runner-commands.test.mjs'],
			}),
			[next[0], prior[0]].sort((left, right) => left.id.localeCompare(right.id)),
		);
	});

	// @terra-test-id styling.scripts.test-report.office-output
	it('writes one workbook and deck and preserves other-domain rows on a partial update', async () => {
		const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'styling-report-test-'));
		try {
			const screenshot = `${dir}.png`;
			await fs.writeFile(screenshot, Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/pZsAAAAASUVORK5CYII=', 'base64'));
			const screenshotsByFile = {
				'tests/theme/variant-background.spec.ts': screenshot,
			};
			await writeReports(
				[
					{
						id: 'ui/a',
						domain: 'ui',
						file: 'tests/ui/a.test.ts',
						title: 'button has a label',
						status: 'passed',
						durationMs: 3,
						error: '',
					},
					{
						id: 'theme/a',
						domain: 'theme',
						file: 'tests/theme/a.test.ts',
						title: 'palette clamps values',
						status: 'passed',
						durationMs: 5,
						error: '',
					},
					{
						id: 'theme/browser',
						domain: 'theme',
						file: 'tests/theme/variant-background.spec.ts',
						title: 'browser background changes',
						status: 'passed',
						durationMs: 9,
						error: '',
					},
					{
						id: 'theme/old-other',
						domain: 'theme',
						file: 'tests/theme/other.test.ts',
						title: 'old title',
						status: 'failed',
						durationMs: 8,
						error: 'stale',
					},
				],
				dir,
				{ screenshotsByFile },
			);
			await writeReports(
				[
					{
						id: 'theme/another-unit',
						domain: 'theme',
						file: 'tests/theme/other.test.ts',
						title: 'other palette case',
						status: 'passed',
						durationMs: 2,
						error: '',
					},
				],
				dir,
				{ replaceFiles: ['tests/theme/other.test.ts'] },
			);

			assert.deepEqual((await fs.readdir(dir)).sort(), ['report.pptx', 'report.xlsx']);
			const deck = await JSZip.loadAsync(await fs.readFile(path.join(dir, 'report.pptx')));
			assert.equal(Object.keys(deck.files).filter(file => /^ppt\/slides\/slide\d+\.xml$/u.test(file)).length, 1);
			const slide = await deck.file('ppt/slides/slide1.xml')?.async('string');
			assert.match(slide ?? '', /browser background changes/u);
			assert.match(slide ?? '', /<p:pic>/u);
			const stateWorkbook = new ExcelJS.Workbook();
			await stateWorkbook.xlsx.readFile(path.join(dir, 'report.xlsx'));
			assert.deepEqual(
				stateWorkbook
					.getWorksheet('_TestState')!
					.getColumn(1)
					.values.slice(2)
					.map(value => JSON.parse(String(value)) as Pick<TestResult, 'id'>)
					.map(row => row.id),
				['theme/a', 'theme/another-unit', 'theme/browser', 'ui/a'],
			);
		} finally {
			await fs.rm(`${dir}.png`, { force: true });
			await fs.rm(dir, { recursive: true, force: true });
		}
	});

	// @terra-test-id styling.scripts.test-report.malformed-ledger
	it('preserves a malformed workbook instead of erasing prior state', async () => {
		const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'styling-report-recovery-test-'));
		try {
			await fs.writeFile(path.join(dir, 'report.xlsx'), 'not a workbook');
			await assert.rejects(
				writeReports(
					[
						{
							id: 'ui/recovered',
							domain: 'ui',
							file: 'tests/ui/recovery.test.ts',
							title: 'recovery case',
							status: 'passed',
							durationMs: 1,
							error: '',
						},
					],
					dir,
				),
			);
			assert.equal(await fs.readFile(path.join(dir, 'report.xlsx'), 'utf8'), 'not a workbook');
			assert.deepEqual(await fs.readdir(dir), ['report.xlsx']);
		} finally {
			await fs.rm(dir, { recursive: true, force: true });
		}
	});

	// @terra-test-id styling.scripts.test-report.screenshot-evidence
	it('embeds retained browser screenshots on a named test evidence slide', async () => {
		const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'styling-visual-report-test-'));
		try {
			const screenshot = path.join(dir, 'capture.png');
			await fs.writeFile(screenshot, Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/pZsAAAAASUVORK5CYII=', 'base64'));
			await writeReports(
				[
					{
						id: 'theme/browser',
						domain: 'theme',
						file: 'tests/theme/variant-background.spec.ts',
						title: 'background selection is visible',
						status: 'passed',
						durationMs: 8,
						error: '',
					},
				],
				dir,
				{
					screenshotsByFile: {
						'tests/theme/variant-background.spec.ts': screenshot,
					},
				},
			);

			const deck = await JSZip.loadAsync(await fs.readFile(path.join(dir, 'report.pptx')));
			const slide = await deck.file('ppt/slides/slide1.xml')?.async('string');
			const relationships = await deck.file('ppt/slides/_rels/slide1.xml.rels')?.async('string');
			assert.match(slide ?? '', /background selection is visible/u);
			assert.match(slide ?? '', /<p:pic>/u);
			assert.match(relationships ?? '', /\/image/u);
			const workbook = new ExcelJS.Workbook();
			await workbook.xlsx.readFile(path.join(dir, 'report.xlsx'));
			assert.equal(workbook.model.media.length, 1);
			assert.equal(workbook.getWorksheet('theme')?.getCell('G1').value, 'Evidence');
		} finally {
			await fs.rm(dir, { recursive: true, force: true });
		}
	});
});
