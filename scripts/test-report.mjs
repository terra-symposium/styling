/**
 * scripts/test-report.mjs
 * Runs one Styling test domain and upserts its JUnit cases into shared artifacts.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import ExcelJS from 'exceljs';
import pptxgen from 'pptxgenjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const testPlan = JSON.parse(fs.readFileSync(path.join(root, 'config/tests.json'), 'utf8'));

/** Expands the canonical suite ownership patterns to Node test files. */
// @terra-test-source styling.scripts.test-report.files-for-domain
export function filesForDomain(domain) {
	const suite = testPlan.suites.find(
		// @terra-test-source styling.scripts.test-report.domain-suite-lookup
		entry => entry.name === domain,
	);
	if (!suite) throw new Error(`Unknown test domain: ${domain}`);
	return (suite.owns ?? suite.files ?? []).flatMap(
		// @terra-test-source styling.scripts.test-report.domain-pattern
		pattern => {
			const dir = path.dirname(pattern);
			const files = [];
		// @terra-test-source styling.scripts.test-report.visit-owned-tree
		const visit = currentDir => {
				for (const entry of fs.readdirSync(path.join(root, currentDir), { withFileTypes: true })) {
					const file = `${currentDir}/${entry.name}`;
					if (entry.isDirectory()) visit(file);
					else if (entry.isFile()) files.push(file);
				}
			};
			visit(dir);
			return files
				.filter(
					// @terra-test-source styling.scripts.test-report.domain-filter
					file => matchesOwner(file, pattern) && /\.test\.(?:[cm]?js|[cm]?ts|tsx)$/u.test(file),
				)
				.map(
					// @terra-test-source styling.scripts.test-report.domain-path
					file => file,
				);
		},
	);
}

/** Matches a repository-relative test path against the plan's supported globs. */
// @terra-test-source styling.scripts.test-report.matches-owner
function matchesOwner(file, pattern) {
	let expression = '^';
	for (let index = 0; index < pattern.length; index++) {
		if (pattern[index] === '*') {
			if (pattern[index + 1] === '*') {
				index++;
				expression += '.*';
			} else expression += '[^/]*';
		} else expression += pattern[index].replace(/[|\\{}()[\]^$+?.]/gu, '\\$&');
	}
	return new RegExp(`${expression}$`, 'u').test(file);
}

/** Resolves the reporting domain from the suite that owns a test file. */
// @terra-test-source styling.scripts.test-report.report-domain
function reportDomainForFile(file, fallback) {
	const owner = testPlan.suites.find(
		// @terra-test-source styling.scripts.test-report.owner-finder
		suite =>
			(suite.files ?? suite.owns ?? []).some(
				// @terra-test-source styling.scripts.test-report.owner-pattern
				pattern => matchesOwner(file, pattern),
			),
	);
	return owner?.domain ?? owner?.name ?? fallback;
}

/** Infers an owned path when Playwright JUnit provides only the spec basename. */
// @terra-test-source styling.scripts.test-report.infer-owned-file
function inferOwnedFile(className, suiteName) {
	const suite = testPlan.suites.find(
		// @terra-test-source styling.scripts.test-report.suite-finder
		entry => entry.name === suiteName,
	);
	for (const pattern of suite?.owns ?? []) {
		const basenamePattern = pattern.split('/').at(-1) ?? '';
		const basenameRegex = new RegExp(`^${basenamePattern.replace(/[|\\{}()[\]^$+?.]/gu, '\\$&').replaceAll('*', '.*')}$`, 'u');
		if (basenameRegex.test(className)) return pattern.replace(basenamePattern, className);
	}
	return className;
}

/**
 * Decodes the XML entities emitted in JUnit attributes and text.
 *
 * @param value XML attribute or text content.
 *
 * @return The decoded text.
 */
// @terra-test-source styling.scripts.test-report.decode
const decode = (value = '') => value.replaceAll('&quot;', '"').replaceAll('&apos;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
/**
 * Reads and decodes one named attribute from an XML element.
 *
 * @param tag XML opening tag.
 * @param name Attribute name to read.
 *
 * @return The decoded attribute value, or an empty string.
 */
// @terra-test-source styling.scripts.test-report.attribute
const attr = (tag, name) => decode(tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] || '');

// hygiene-ignore single-use -- Keep the JUnit parser exported so its normalized record contract can be asserted independently of the CLI process.
/**
 * Converts JUnit test cases into stable Styling domain result records.
 *
 * @param xml JUnit XML produced by Node's test runner.
 * @param domain Owning Styling test domain.

 * @return Parsed test case results.
 */
// @terra-test-source styling.scripts.test-report.parse-junit
export const parseJUnit = (xml, suiteName) => {
	const records = [];
	for (const match of xml.matchAll(/<testcase\b[^>]*\/>|<testcase\b[^>]*>([\s\S]*?)<\/testcase>/g)) {
		const tag = match[0].slice(0, match[0].indexOf('>') + 1);
		const body = match[1] || '';
		const reportedFile = attr(tag, 'file').replaceAll('\\', '/');
		const className = attr(tag, 'classname').replaceAll('\\', '/');
		const file = reportedFile
			? (path.isAbsolute(reportedFile) ? path.relative(root, reportedFile) : reportedFile).replaceAll('\\', '/')
			: suiteName === 'browser'
				? className.includes('/')
					? className.startsWith('tests/')
						? className
						: `tests/${className}`
					: inferOwnedFile(className, suiteName)
				: className;
		const domain = reportDomainForFile(file, suiteName);
		const title = attr(tag, 'name') || 'unnamed test';
		records.push({
			domain,
			file: file || `tests/${domain}`,
			id: `${domain}/${file}/${title}`,
			title,
			status: /<(failure|error)\b/.test(body) ? 'failed' : /<skipped\b/.test(body) ? 'skipped' : 'passed',
			durationMs: Math.round((Number(attr(tag, 'time')) || 0) * 1000),
			error: decode(body.match(/<(?:failure|error)\b[^>]*>([\s\S]*?)<\/(?:failure|error)>/)?.[1] || ''),
		});
	}
	return records;
};

/**
 * Upserts executed test identities and optionally removes explicitly migrated files.
 *
 * @param prior Previously saved result records.
 * @param next New records from the selected domain.
 * @param removeFiles Previously owned paths retired by an explicit migration.

 * @return Merged and stably sorted result records.
 */
// @terra-test-source styling.scripts.test-report.merge
export const mergeTestResults = (prior, next, options = {}) => {
	const identities = new Set(
		next.map(
			// @terra-test-source styling.scripts.test-report.next-identity
			row => row.id,
		),
	);
	const replacedPaths = new Set(options.replaceFiles ?? []);
	const removedPaths = new Set(options.removeFiles ?? []);
	return [
		...prior.filter(
			// @terra-test-source styling.scripts.test-report.prior-filter
			row => {
				const relativeFile = path.relative(root, path.resolve(root, row.file)).replaceAll('\\', '/');
				const normalizedFile = relativeFile.startsWith('tests/') ? relativeFile : `tests/${relativeFile}`;
				return !identities.has(row.id) && !replacedPaths.has(row.file) && !replacedPaths.has(normalizedFile) && !removedPaths.has(row.file) && !removedPaths.has(normalizedFile);
			},
		),
		...next,
	].sort(
		// @terra-test-source styling.scripts.test-report.result-sort
		(a, b) => a.domain.localeCompare(b.domain) || a.id.localeCompare(b.id),
	);
};

/** Returns whether the requested test domain exists in the canonical plan. */
// @terra-test-source styling.scripts.test-report.has-domain
export function hasTestDomain(domain) {
	for (const suite of testPlan.suites) {
		if (suite.name === domain) return true;
	}
	return false;
}

// hygiene-ignore single-use -- Keep the report writer exported so tests can verify real workbook and deck updates in an isolated directory.
/**
 * Writes the keyed workbook and domain summary deck; the workbook contains the merge state.
 *
 * @param records Latest normalized test records.
 * @param outputDir Destination directory for the canonical artifacts.

 * @return Resolves after all artifacts are written.
 */
// @terra-test-source styling.scripts.test-report.write-reports
export const writeReports = async (records, outputDir = path.join(root, 'tests/results'), options = {}) => {
	fs.mkdirSync(outputDir, { recursive: true });
	let prior = [];
	const visualCaptures = new Map();
	const visualCapturesInput = options.screenshotsByFile ?? {};
	for (const [file, capture] of Object.entries(visualCapturesInput)) visualCaptures.set(file, capture);
	const workbookPath = path.join(outputDir, 'report.xlsx');
	if (fs.existsSync(workbookPath)) {
		const oldWorkbook = new ExcelJS.Workbook();
		await oldWorkbook.xlsx.readFile(workbookPath);
		const stateSheet = oldWorkbook.getWorksheet('_TestState');
		for (const sheet of oldWorkbook.worksheets) {
			for (const image of sheet.getImages()) {
				const row = image.range.tl.nativeRow + 1;
				const file = sheet.getCell(row, 2).value;
				const media = oldWorkbook.model.media[image.imageId];
				if (typeof file === 'string' && media?.buffer)
					visualCaptures.set(file, {
						buffer: media.buffer,
						extension: media.extension ?? 'png',
					});
			}
		}
		if (stateSheet) {
			for (let index = 2; index <= stateSheet.rowCount; index++) {
				const value = stateSheet.getCell(index, 1).value;
				if (typeof value !== 'string') throw new TypeError('Invalid Styling report state row');
				prior.push(JSON.parse(value));
			}
		} else {
			// Import the previous visible workbook once; legacy screenshot data cannot be recovered from it.
			for (const sheet of oldWorkbook.worksheets) {
				if (sheet.name === 'Summary') continue;
				for (let index = 2; index <= sheet.rowCount; index++) {
					const values = sheet.getRow(index).values;
					if (!values[1]) continue;
					prior.push({
						id: values[1],
						domain: sheet.name,
						file: values[2],
						title: values[3],
						status: values[4],
						durationMs: values[5],
						error: values[6] ?? '',
					});
				}
			}
		}
	}
	for (const [file, capture] of Object.entries(visualCapturesInput)) visualCaptures.set(file, capture);
	const merged = mergeTestResults(prior, records, options);
	const wb = new ExcelJS.Workbook();
	const summary = wb.addWorksheet('Summary');
	summary.addRow(['Domain', 'Passed', 'Failed', 'Skipped', 'Total']);
	for (const domain of [
		...new Set(
			merged.map(
				// @terra-test-source styling.scripts.test-report.workbook-domain
				row => row.domain,
			),
		),
	]) {
		const rows = merged.filter(
			// @terra-test-source styling.scripts.test-report.workbook-domain-rows
			row => row.domain === domain,
		);
		summary.addRow([
			domain,
			rows.filter(
				// @terra-test-source styling.scripts.test-report.workbook-passed
				row => row.status === 'passed',
			).length,
			rows.filter(
				// @terra-test-source styling.scripts.test-report.workbook-failed
				row => row.status === 'failed',
			).length,
			rows.filter(
				// @terra-test-source styling.scripts.test-report.workbook-skipped
				row => row.status === 'skipped',
			).length,
			rows.length,
		]);
		const sheet = wb.addWorksheet(domain);
		sheet.addRow(['Test ID', 'File', 'Test', 'Status', 'Duration (ms)', 'Error', 'Evidence']);
		for (const row of rows) sheet.addRow([row.id, row.file, row.title, row.status, row.durationMs, row.error, '']);
		sheet.views = [{ state: 'frozen', ySplit: 1 }];
		for (const [index, row] of rows.entries()) {
			const screenshot = visualCaptures.get(row.file);
			const image = Buffer.isBuffer(screenshot) ? screenshot : (screenshot?.buffer ?? (typeof screenshot === 'string' && fs.existsSync(screenshot) ? fs.readFileSync(screenshot) : undefined));
			if (!image) continue;
			const width = image.readUInt32BE(16);
			const height = image.readUInt32BE(20);
			const scale = Math.min(160 / width, 90 / height);
			const imageSize = {
				width: Math.round(width * scale),
				height: Math.round(height * scale),
			};
			const worksheetRow = index + 2;
			sheet.getRow(worksheetRow).height = Math.ceil(imageSize.height * 0.75) + 6;
			sheet.addImage(
				wb.addImage({
					buffer: image,
					extension: typeof screenshot === 'object' && screenshot.extension ? screenshot.extension : 'png',
				}),
				{
					editAs: 'oneCell',
					ext: imageSize,
					tl: { col: 6, row: worksheetRow - 1 },
				},
			);
		}
	}
	const state = wb.addWorksheet('_TestState', { state: 'veryHidden' });
	state.addRow(['Result JSON']);
	for (const record of merged) state.addRow([JSON.stringify(record)]);
	for (const sheet of wb.worksheets) {
		sheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
		sheet.getRow(1).fill = {
			type: 'pattern',
			pattern: 'solid',
			fgColor: { argb: 'FF1F4E78' },
		};
		sheet.columns.forEach(
			// @terra-test-source styling.scripts.test-report.column-width
			(col, i) => {
				col.width = [42, 38, 42, 14, 16, 60, 22][i] || 18;
			},
		);
	}
	const tmpXlsx = path.join(os.tmpdir(), `styling-report-${process.pid}.xlsx`);
	await wb.xlsx.writeFile(tmpXlsx);
	fs.renameSync(tmpXlsx, path.join(outputDir, 'report.xlsx'));

	const pptx = new pptxgen();
	pptx.layout = 'LAYOUT_WIDE';
	pptx.author = 'Terra Styling test reporter';
	pptx.title = 'Styling test results';
	const visualResults = [];
	const seenVisualFiles = new Set();
	for (const result of merged) {
		const screenshot = visualCaptures.get(result.file);
		if (!screenshot || seenVisualFiles.has(result.file)) continue;
		seenVisualFiles.add(result.file);
		visualResults.push({ result, screenshot });
	}
	for (const { result, screenshot } of visualResults) {
		const slide = pptx.addSlide();
		slide.addText(`Styling · ${result.domain} · ${result.title}`, {
			x: 0.5,
			y: 0.35,
			w: 12,
			h: 0.5,
			fontSize: 20,
			bold: true,
			color: '1F4E78',
		});
		slide.addText(`${result.status.toUpperCase()} · ${result.id} · ${result.durationMs} ms`, { x: 0.6, y: 0.95, w: 12, h: 0.35, fontSize: 12, color: '333333' });
		slide.addText(`${result.file}${result.error ? `\n\n${result.error}` : ''}`, {
			x: 0.6,
			y: 1.35,
			w: 12,
			h: 0.6,
			fontSize: 10,
			color: '555555',
			valign: 'top',
		});
		if (Buffer.isBuffer(screenshot) || screenshot?.buffer)
			slide.addImage({
				data: `data:image/${screenshot.extension ?? 'png'};base64,${(Buffer.isBuffer(screenshot) ? screenshot : screenshot.buffer).toString('base64')}`,
				x: 2.15,
				y: 2.05,
				w: 9.03,
				h: 5.08,
			});
		else if (typeof screenshot === 'string' && fs.existsSync(screenshot)) slide.addImage({ path: screenshot, x: 2.15, y: 2.05, w: 9.03, h: 5.08 });
		else
			slide.addText('Expected screenshot is unavailable.', {
				x: 0.8,
				y: 3.8,
				w: 11.8,
				h: 0.5,
				fontSize: 16,
				color: '777777',
				align: 'center',
			});
	}
	if (!visualResults.length) {
		const slide = pptx.addSlide();
		slide.addText('Styling test evidence', {
			x: 0.7,
			y: 0.55,
			w: 12,
			h: 0.6,
			fontSize: 24,
			bold: true,
			color: '1F4E78',
		});
		slide.addText('No screenshot-backed visual tests ran in this update.', {
			x: 0.8,
			y: 1.35,
			w: 11.6,
			h: 0.5,
			fontSize: 16,
			color: '555555',
		});
	}
	const tmpPptx = path.join(os.tmpdir(), `styling-report-${process.pid}.pptx`);
	await pptx.writeFile({ fileName: tmpPptx });
	fs.renameSync(tmpPptx, path.join(outputDir, 'report.pptx'));
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	const domain = process.argv[2];
	if (!hasTestDomain(domain)) {
		console.error(`Usage: node scripts/test-report.mjs <${Object.keys(domains).join('|')}>`);
		process.exit(2);
	}
	const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'styling-junit-'));
	try {
		const junit = path.join(temp, `${domain}.xml`);
		const result = spawnSync(
			process.execPath,
			[
				'--import',
				'tsx',
				'--test',
				'--test-reporter=spec',
				'--test-reporter-destination=stdout',
				'--test-reporter=junit',
				`--test-reporter-destination=${junit}`,
				...filesForDomain(domain).map(
					// @terra-test-source styling.scripts.test-report.runner-path
					file => path.join(root, file),
				),
			],
			{
				cwd: root,
				stdio: ['inherit', 'inherit', 'inherit'],
				env: { ...process.env, TSX_TSCONFIG_PATH: 'config/tsconfig.json' },
			},
		);
		const records = fs.existsSync(junit) ? parseJUnit(fs.readFileSync(junit, 'utf8'), domain) : [];
		if (records.length)
			await writeReports(records, undefined, {
				replaceFiles: filesForDomain(domain),
				...(domain === 'tooling' ? { removeFiles: ['tests/tooling/hygiene-runner-commands.test.mjs'] } : {}),
			});
		else if (result.status === 0) console.error(`No JUnit test cases were found for ${domain}.`);
		process.exitCode = result.status ?? 1;
	} finally {
		fs.rmSync(temp, { recursive: true, force: true });
	}
}
