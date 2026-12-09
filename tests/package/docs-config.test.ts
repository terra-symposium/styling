/**
 * tests/package/docs-config.test.ts
 * Covers the local docs-site aliases and resolver settings used by the package.
 */

import assert from 'node:assert/strict';
import test from 'node:test';
import config, { toStylingAliasEntry } from '../../config/styling-docs-astro.mjs';

// @terra-test-id styling.config.docs.alias-entry.shapes
test('object-shaped alias entries preserve string and regular-expression keys', () => {
	const pattern = /^\.\.\/dist\/style\.css$/;
	assert.deepEqual(toStylingAliasEntry({ find: '@styling/theme', replacement: '/theme.css' }), ['@styling/theme', '/theme.css']);
	assert.deepEqual(toStylingAliasEntry({ find: pattern, replacement: '/theme.css' }), [pattern, '/theme.css']);
});

test('docs-site config maps the local catalog, catchall, and stylesheet entries', () => {
	const aliases = config.vite?.resolve?.alias;
	assert.ok(Array.isArray(aliases));
	const findAlias = (find: string) => aliases.find(alias => alias.find === find);

	assert.ok(config.srcDir.endsWith('/styling/docs-site-src'));
	assert.match(findAlias('@terra-symposium/docs-site-catalog')?.replacement ?? '', /\/docs\/site\/src\/lib\/catalog\.ts$/);
	assert.match(findAlias('@terra-symposium/docs-site-catchall')?.replacement ?? '', /\/site\/src\/pages\/\[\.\.\.slug\]\.astro$/);
	assert.match(findAlias('@terra-symposium/docs-site-style')?.replacement ?? '', /\/dist\/lib\/style\.css$/);
	assert.ok(aliases.some(alias => alias.find instanceof RegExp && alias.find.test('../../dist/lib/style.css')));
});

test('docs-site config preserves unique React and SSR resolver requirements', () => {
	const { dedupe = [] } = config.vite?.resolve ?? {};
	const noExternal = config.vite?.ssr?.noExternal;
	assert.ok(dedupe.includes('react'));
	assert.ok(dedupe.includes('react-dom'));
	assert.equal(new Set(dedupe).size, dedupe.length);
	assert.ok(noExternal?.includes('sonner'));
	assert.equal(new Set(noExternal).size, noExternal?.length);
});

// @terra-test-id styling.config.docs.browser-test-route.enabled
test('browser test integration injects its harness route only when enabled', async () => {
	const integration = config.integrations?.find(item => item.name === 'styling-test-routes');
	assert.ok(integration);
	const setup = integration.hooks?.['astro:config:setup'];
	assert.equal(typeof setup, 'function');
	const previous = process.env.STYLING_BROWSER_TESTS;
	const routes: unknown[] = [];
	try {
		process.env.STYLING_BROWSER_TESTS = 'true';
		setup({ injectRoute: (route: unknown) => routes.push(route) });
		assert.equal(routes.length, 1);
		assert.equal((routes[0] as { pattern: string }).pattern, '/browser-test/[name]');
		assert.match((routes[0] as { entrypoint: string }).entrypoint, /tests\/harnesses\/browser-test\.astro$/);
	} finally {
		if (previous === undefined) delete process.env.STYLING_BROWSER_TESTS;
		else process.env.STYLING_BROWSER_TESTS = previous;
	}
});
