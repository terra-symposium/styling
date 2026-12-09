/**
 * tests/theme/hue-contract.test.ts
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyHue, colors, flattenColors, getHue, hueStyle, invert, isDarkMode } from '../../src/lib/hue.ts';

// @terra-test-id styling.theme.hue.normalization
test('hue derivation preserves explicit values and normalizes document labels', () => {
	assert.equal(getHue('Styling'), -282);
	assert.equal(getHue('Section.md', 73), 73);
	assert.equal(getHue('_Some_Title.mdx'), getHue('Some Title'));
	assert.ok(getHue('Section') >= 0 && getHue('Section') < 300);
});

// @terra-test-id styling.theme.hue.palette
test('palette generation returns twelve formatted RGB steps for accent and gray themes', () => {
	const [accent, gray] = colors(180);
	for (const scale of [accent.light, accent.dark, gray.light, gray.dark]) {
		assert.equal(scale.length, 12);
		for (const value of scale) assert.match(value, /^\d+ \d+ \d+$/);
	}
	const [grayscaleAccent, grayscaleOnly] = colors(null);
	assert.deepEqual(grayscaleAccent, grayscaleOnly);
	assert.equal(grayscaleAccent.light.length, 12);
	assert.equal(grayscaleAccent.dark.length, 12);
	assert.notDeepEqual(colors(70)[0], colors(70, { hueAvoidanceShift: 0 })[0]);
	assert.notDeepEqual(colors(180), colors(180, { accentLightness: 0.6 }));
	assert.throws(() => colors(Number.NaN), /Invalid hue/);
});

// @terra-test-id styling.theme.hue.inversion
test('hue inversion keeps grayscale and wraps values around the 300 degree scale', () => {
	assert.equal(invert(null), null);
	assert.equal(invert(0), 150);
	assert.equal(invert(220), 70);
	assert.equal(invert(300), 150);
});

// @terra-test-id styling.theme.hue.flatten
test('flattened palette variables preserve every light and dark step', () => {
	const [accent] = colors(180);
	const plain = flattenColors('primary', accent);
	const css = flattenColors('gray', accent, true);
	assert.equal(Object.keys(plain).length, 24);
	assert.equal(Object.keys(css).length, 24);
	assert.equal(plain.primaryLight1, accent.light[0]);
	assert.equal(plain.primaryDark12, accent.dark[11]);
	assert.equal(css['--grayLight1'], accent.light[0]);
	assert.equal(css['--grayDark12'], accent.dark[11]);
});

// @terra-test-id styling.theme.hue.server-theme
test('dark mode falls back to light when no document exists', () => {
	const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'document');
	Reflect.deleteProperty(globalThis, 'document');
	try {
		assert.equal(isDarkMode(), false);
	} finally {
		if (descriptor) Object.defineProperty(globalThis, 'document', descriptor);
	}
});

// @terra-test-id styling.theme.hue.apply-document
test('applying numeric and grayscale hues updates CSS variables and dispatches changes', () => {
	const root = {
		style: { cssText: '--hue: 1; --primary-1: stale;' },
		classList: { contains: () => false },
	};
	const events: { type: string; detail: unknown }[] = [];
	const documentStub = {
		documentElement: root,
		body: null,
		querySelectorAll: () => [],
		dispatchEvent: (event: { type: string; detail: unknown }) => {
			events.push(event);
			return true;
		},
	};
	class EventStub {
		constructor(
			readonly type: string,
			readonly options: { detail?: unknown } = {},
		) {}
		get detail(): unknown {
			return this.options.detail;
		}
	}
	const documentDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'document');
	const eventDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'CustomEvent');
	Object.defineProperty(globalThis, 'document', {
		configurable: true,
		value: documentStub,
	});
	Object.defineProperty(globalThis, 'CustomEvent', {
		configurable: true,
		value: EventStub,
	});
	try {
		applyHue(180);
		assert.match(root.style.cssText, /--primary-1: \d+ \d+ \d+;/);
		applyHue(null);
		assert.match(root.style.cssText, /--hue: 0;/);
		assert.deepEqual(
			events.map(({ type, detail }) => ({ type, detail })),
			[
				{ type: 'docs:hue-change', detail: { hue: 180 } },
				{ type: 'docs:hue-change', detail: { hue: null } },
			],
		);
	} finally {
		if (documentDescriptor) Object.defineProperty(globalThis, 'document', documentDescriptor);
		else Reflect.deleteProperty(globalThis, 'document');
		if (eventDescriptor) Object.defineProperty(globalThis, 'CustomEvent', eventDescriptor);
		else Reflect.deleteProperty(globalThis, 'CustomEvent');
	}
});

// @terra-test-id styling.theme.hue.style
test('server style includes both complete palettes and normalizes grayscale hue', () => {
	const style = hueStyle(180);
	assert.equal(style['--hue'], '180');
	assert.equal(style['--primaryLight1'], colors(180)[0].light[0]);
	assert.equal(style['--secondaryDark12'], colors(invert(180))[0].dark[11]);
	const gray = hueStyle(null);
	assert.equal(gray['--hue'], '0');
	assert.equal(gray['--primaryLight1'], gray['--secondaryLight1']);
});
