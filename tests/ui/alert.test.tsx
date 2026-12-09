/** Renders alert primitives and status helpers through the public package entry. */

import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import test from 'node:test';
import { Alert, AlertDescription, AlertError, AlertInfo, AlertSuccess, AlertTitle, AlertWarning } from '@terra-symposium/styling/ui';

// @terra-test-id styling.components.ui.alert.surface
test('Alert renders the alert role, default surface, forwarded attributes, and caller class', () => {
	const markup = renderToStaticMarkup(React.createElement(Alert, { id: 'notice', className: 'custom-alert', 'aria-live': 'polite' }, 'Message'));

	assert.match(markup, /^<div role="alert" class="[^"]*border-gray-6[^"]*bg-white[^"]*custom-alert" id="notice"/u);
	assert.match(markup, /aria-live="polite"/u);
	assert.match(markup, />Message<\/div>$/u);
});

// @terra-test-id styling.components.ui.alert.parts
test('AlertTitle and AlertDescription render their content and merge caller classes', () => {
	const markup = renderToStaticMarkup(
		React.createElement(
			React.Fragment,
			null,
			React.createElement(AlertTitle, { className: 'title-class' }, 'Heads up'),
			React.createElement(AlertDescription, { className: 'description-class' }, 'Details'),
		),
	);

	assert.match(markup, /<h5 class="[^"]*title-class">Heads up<\/h5>/u);
	assert.match(markup, /<div class="[^"]*description-class">Details<\/div>/u);
});

const statuses = [
	{
		Component: AlertError,
		name: 'error',
		title: 'Error',
		surface: 'border-red-300 bg-red-50/70',
	},
	{
		Component: AlertSuccess,
		name: 'success',
		title: 'Success',
		surface: 'border-emerald-300 bg-emerald-50/60',
	},
	{
		Component: AlertWarning,
		name: 'warning',
		title: 'Warning',
		surface: 'border-amber-300 bg-amber-50/60',
	},
	{
		Component: AlertInfo,
		name: 'information',
		title: 'Information',
		surface: 'border-secondary-6 bg-secondary-2',
	},
] as const;

for (const { Component, name, title, surface } of statuses) {
	// @terra-test-id styling.components.ui.alert.status
	test(`Alert ${name} uses its status title and variant`, () => {
		const markup = renderToStaticMarkup(
			React.createElement(Component, {
				id: `status-${name}`,
				children: 'Body',
			}),
		);

		assert.match(markup, new RegExp(`role="alert" class="[^"]*${surface.replaceAll(' ', '[^"]*')}[^"]*" id="status-${name}"`));
		assert.match(markup, new RegExp(`<h5[^>]*>${title}<\\/h5>`));
		assert.match(markup, /<div class="[^"]*text-sm[^"]*">Body<\/div>/u);
	});
}

// @terra-test-id styling.components.ui.alert.custom-content
test('status alerts honor custom title, explicit description, and caller class', () => {
	const markup = renderToStaticMarkup(
		React.createElement(AlertSuccess, {
			title: 'Saved',
			description: 'Your changes are ready.',
			children: 'Fallback',
			className: 'custom-status',
		}),
	);

	assert.match(markup, /custom-status/u);
	assert.match(markup, />Saved<\/h5>/u);
	assert.match(markup, />Your changes are ready\.<\/div>/u);
	assert.doesNotMatch(markup, /Fallback/u);
});

// @terra-test-id styling.components.ui.alert.description-fallback
test('status alerts use children when description is omitted and preserve an empty description', () => {
	const fallback = renderToStaticMarkup(React.createElement(AlertInfo, null, 'Fallback body'));
	const empty = renderToStaticMarkup(
		React.createElement(AlertInfo, {
			description: '',
			children: 'Must not replace empty description',
		}),
	);

	assert.match(fallback, />Fallback body<\/div>/u);
	assert.match(empty, /<div class="[^"]*text-sm[^"]*"><\/div>/u);
	assert.doesNotMatch(empty, /Must not replace/u);
});
