/**
 * test/lib/hue.test.ts
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';
import { applyHue, colors, flattenColors, getHue, invert, isDarkMode } from '../../src/lib/hue.ts';
describe('color utilities', () => {
	describe('getHue', () => {
		it('preserves explicit section hues', () => {
			assert.strictEqual(getHue('Programming', 145), 145);
		});
		it('derives a stable hue from normalized document labels', () => {
			assert.strictEqual(getHue('Course_Notes.md'), getHue('Course Notes'));
			assert.strictEqual(getHue('__Advanced-Topics.mdx'), getHue('Advanced Topics'));
			assert.strictEqual(getHue('Programming 1'), getHue('programming_1'));
		});
	});
	describe('invert', () => {
		it('returns null when hue is null', () => {
			assert.strictEqual(invert(null), null);
		});
		it('rotates numeric hue by 150 degrees', () => {
			assert.strictEqual(invert(0), 150);
			assert.strictEqual(invert(100), 250);
		});
		it('wraps around 300 degrees scale', () => {
			assert.strictEqual(invert(200), 50);
		});
	});
	describe('flattenColors', () => {
		it('flattens light and dark scales into variable dictionary', () => {
			const mockScales: { light: string[]; dark: string[] } = {
				light: ['10 10 10', '20 20 20', '30 30 30', '40 40 40', '50 50 50', '60 60 60', '70 70 70', '80 80 80', '90 90 90', '100 100 100', '110 110 110', '120 120 120'],
				dark: ['210 210 210', '220 220 220', '230 230 230', '240 240 240', '250 250 250', '260 260 260', '270 270 270', '280 280 280', '290 290 290', '300 300 300', '310 310 310', '320 320 320'],
			};
			const flatNoPrefix = flattenColors('primary', mockScales, false);
			assert.strictEqual(flatNoPrefix['primaryLight1'], '10 10 10');
			assert.strictEqual(flatNoPrefix['primaryDark12'], '320 320 320');
			const flatWithPrefix = flattenColors('primary', mockScales, true);
			assert.strictEqual(flatWithPrefix['--primaryLight1'], '10 10 10');
			assert.strictEqual(flatWithPrefix['--primaryDark12'], '320 320 320');
		});
	});
	describe('isDarkMode', () => {
		it('returns false in server / non-DOM environment', () => {
			assert.strictEqual(isDarkMode(), false);
		});
	});
	describe('colors', () => {
		it('throws on invalid hue type', () => {
			assert.throws(() => colors('invalid' as unknown as number), /Invalid hue/);
		});
		it('returns grayscale scale pair when hue is null', () => {
			const [accent, gray] = colors(null);
			assert.strictEqual(accent.light.length, 12);
			assert.strictEqual(accent.dark.length, 12);
			assert.deepStrictEqual(accent, gray);
		});
		it('generates 12-step RGB scale pairs for valid numeric hue', () => {
			const [primary, gray] = colors(180);
			assert.strictEqual(primary.light.length, 12);
			assert.strictEqual(primary.dark.length, 12);
			assert.strictEqual(gray.light.length, 12);
			assert.strictEqual(gray.dark.length, 12);

			// Each step should be a space-delimited string of 3 integers
			assert.match(primary.light[0]!, /^\d+\s+\d+\s+\d+$/);
		});
		it('handles hue avoidance shift for hues between 70 and 130', () => {
			const [primary70] = colors(70);
			const [unshifted70] = colors(70, { hueAvoidanceShift: 0 });
			assert.notDeepStrictEqual(primary70, unshifted70);
		});
	});
	describe('applyHue', () => {
		afterEach(() => {
			delete (globalThis as unknown as Record<string, unknown>).document;
			delete (globalThis as unknown as Record<string, unknown>).CustomEvent;
			delete (globalThis as unknown as Record<string, unknown>).HTMLElement;
		});
		it('does nothing when document is undefined', () => {
			assert.doesNotThrow(() => applyHue(180));
		});
		it('applies numeric hue palette to document element and dispatches docs:hue-change event', () => {
			class MockElement {
				style = { cssText: '' };
				classList = { contains: () => false };
			}
			const docElement = new MockElement();
			let dispatchedEvent: { type: string; detail?: unknown } | null = null;
			(globalThis as unknown as Record<string, unknown>).HTMLElement = MockElement;
			(globalThis as unknown as Record<string, unknown>).CustomEvent = class MockCustomEvent {
				type: string;
				detail: unknown;
				/**
				 * Provides event fields used to assert the hue change notification.
				 *
				 * @param type - Event name dispatched by the hue helper.
				 * @param opts - Event options containing the hue detail.
				 */
				constructor(type: string, opts: { detail?: unknown }) {
					this.type = type;
					this.detail = opts.detail;
				}
			};
			(globalThis as unknown as Record<string, unknown>).document = {
				documentElement: docElement,
				body: new MockElement(),
				querySelectorAll: () => [],
				dispatchEvent: (event: { type: string; detail?: unknown }) => {
					dispatchedEvent = event;
					return true;
				},
			};
			applyHue(180);
			assert.ok(docElement.style.cssText.includes('--hue: 180'));
			assert.ok(docElement.style.cssText.includes('--primary-1:'));
			assert.ok(docElement.style.cssText.includes('--gray-1:'));
			assert.ok(docElement.style.cssText.includes('--secondary-1:'));
			assert.ok(dispatchedEvent);
			assert.strictEqual(dispatchedEvent.type, 'docs:hue-change');
			assert.deepStrictEqual(dispatchedEvent.detail, { hue: 180 });
		});
		it('applies a hue to a scoped workspace without changing the document theme', () => {
			class MockElement {
				style = { cssText: '' };
				classList = { contains: () => false };
				closest = () => null;
				querySelectorAll = () => [];
			}
			const docElement = new MockElement();
			const bodyElement = new MockElement();
			const workspace = new MockElement();
			(globalThis as unknown as Record<string, unknown>).HTMLElement = MockElement;
			(globalThis as unknown as Record<string, unknown>).CustomEvent = class MockCustomEvent {
				type: string;
				detail: unknown;
				/**
				 * Stores the event name and detail passed by applyHue.
				 *
				 * @param type - Event name to expose to listeners.
				 * @param opts - Options containing the event detail.
				 */
				constructor(type: string, opts: { detail?: unknown }) {
					this.type = type;
					this.detail = opts.detail;
				}
			};
			(globalThis as unknown as Record<string, unknown>).document = { documentElement: docElement, body: bodyElement, querySelectorAll: () => [], dispatchEvent: () => true };
			applyHue(145, workspace as unknown as HTMLElement);
			assert.ok(workspace.style.cssText.includes('--hue: 145'));
			assert.ok(workspace.style.cssText.includes('--secondary-3: 241 240 248'));
			assert.strictEqual(docElement.style.cssText, '');
			assert.strictEqual(bodyElement.style.cssText, '');
		});
		it('applies null hue palette with --hue: 0', () => {
			class MockElement {
				style = { cssText: '' };
				classList = { contains: () => false };
			}
			const docElement = new MockElement();
			let dispatchedEvent: { type: string; detail?: unknown } | null = null;
			(globalThis as unknown as Record<string, unknown>).HTMLElement = MockElement;
			(globalThis as unknown as Record<string, unknown>).CustomEvent = class MockCustomEvent {
				type: string;
				detail: unknown;
				/**
				 * Creates a custom event stand-in for the null hue test.
				 *
				 * @param type - Event name dispatched by the hue helper.
				 * @param opts - Event options containing the hue detail.
				 */
				constructor(type: string, opts: { detail?: unknown }) {
					this.type = type;
					this.detail = opts.detail;
				}
			};
			(globalThis as unknown as Record<string, unknown>).document = {
				documentElement: docElement,
				body: null,
				querySelectorAll: () => [],
				dispatchEvent: (event: { type: string; detail?: unknown }) => {
					dispatchedEvent = event;
					return true;
				},
			};
			applyHue(null);
			assert.ok(docElement.style.cssText.includes('--hue: 0'));
			assert.ok(dispatchedEvent);
			assert.strictEqual(dispatchedEvent.type, 'docs:hue-change');
			assert.deepStrictEqual(dispatchedEvent.detail, { hue: null });
		});
	});
});
