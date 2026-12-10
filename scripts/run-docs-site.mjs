/**
 * scripts/run-docs-site.mjs
 * Runs the Styling documentation site commands.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { createRequire } from 'node:module';
import { dirname, isAbsolute, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lstat, mkdir, readFile, readlink, rm } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { handleChildExit, handleSpawnErr, registerSignalForwarder, run as runDocsCommand } from './docs-site-process.mjs';

/*//////////////////////////////////////////////////
CONFIG
//////////////////////////////////////////////////*/

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
await mkdir(resolve(root, 'dist/cache/astro-types'), { recursive: true });
await mkdir(resolve(root, 'dist/cache/docs/astro-types'), { recursive: true });
const docs = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8')).docs ?? {};
const docsRoot = resolve(dirname(fileURLToPath(import.meta.resolve('@terra-symposium/docs'))), '../../..');
const mode = process.argv[2] ?? 'dev';
const port = process.argv[3] ?? '2030';
const env = {
	...process.env,
	DOCS_ROOT: root,
	DOCS_SITE: docs.site ?? '',
	DOCS_BASE: docs.base ?? '/',
	DOCS_OUT: docs.out ?? 'dist/site',
	PUBLIC_DOCS_TITLE: docs.title ?? 'Documentation',
	PUBLIC_DOCS_DESCRIPTION: docs.description ?? '',
	PUBLIC_DOCS_INCLUDE_AGENTS: String(docs.includeAgents ?? docs.includeSkills ?? true),
};
const astroArgs = [
	resolve(dirname(createRequire(resolve(docsRoot, 'package.json')).resolve('astro/package.json')), 'bin/astro.mjs'),
	mode,
	'--root',
	root,
	'--config',
	'config/styling-docs-astro.mjs',
];

/*//////////////////////////////////////////////////
HELPERS
//////////////////////////////////////////////////*/

// Let Docs refresh the search index and copy content assets before Astro starts.
runDocsCommand(process.execPath, [resolve(docsRoot, 'bin/docs.mjs'), 'build'], {
	cwd: root,
	env,
});
if (mode === 'dev') {
	for (const cachePath of ['.astro', 'node_modules/.astro', 'node_modules/.vite', 'node_modules/.cache']) {
		const path = resolve(root, cachePath);
		const entry = await lstat(path).catch(error => {
			if (error.code === 'ENOENT') return null;
			throw error;
		});
		if (!entry) continue;
		if (!entry.isSymbolicLink()) {
			await rm(path, { recursive: true, force: true });
			continue;
		}
		const target = resolve(dirname(path), await readlink(path));
		const fromRoot = relative(root, target);
		if (fromRoot.startsWith('..') || isAbsolute(fromRoot)) throw new Error(`Cache link escapes the Styling root: ${cachePath}`);
		await rm(target, { recursive: true, force: true });
		await mkdir(target, { recursive: true });
	}
}
// Preview must rebuild Astro after Docs prepares its content in the same output folder.
if (mode === 'preview') runDocsCommand(process.execPath, [astroArgs[0], 'build', ...astroArgs.slice(2)], { cwd: root, env });
if (mode === 'dev' || mode === 'preview') astroArgs.push('--port', port);
if (mode === 'dev') astroArgs.push('--host', '127.0.0.1', '--open', '--force');
const cmd = mode === 'preview' ? [process.execPath, resolve(root, 'scripts/serve-docs-preview.mjs'), port] : [process.execPath, ...astroArgs];
const child = spawn(cmd[0], cmd.slice(1), { cwd: root, env, stdio: 'inherit' });
child.on('error', err => handleSpawnErr(mode, { consoleApi: console, processApi: process }, err));
child.on('exit', (code, signal) => handleChildExit(process, code, signal));
for (const signal of ['SIGINT', 'SIGTERM']) {
	registerSignalForwarder(signal, child, process);
}
