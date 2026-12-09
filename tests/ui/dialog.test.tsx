/**
 * tests/ui/dialog.test.tsx
 * Covers public Dialog composition and accessible wrapper contracts.
 */

import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { it } from 'node:test';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../../src/components/ui/index.js';

type ElementProps = Record<string, unknown>;
type ForwardRenderer = {
	render: (props: ElementProps, ref: React.ForwardedRef<unknown>) => React.ReactElement;
};

function propsOf(element: React.ReactElement): ElementProps {
	return element.props as ElementProps;
}

function renderForwarded(component: unknown, props: ElementProps): React.ReactElement {
	return (component as ForwardRenderer).render(props, null);
}

// @terra-test-id styling.components.ui.dialog.root
// @terra-test-id styling.components.ui.dialog.trigger
it('preserves Radix root and trigger props, including the trigger ref', () => {
	const root = React.createElement(Dialog, {
		open: true,
		onOpenChange: () => undefined,
	});
	assert.equal(propsOf(root).open, true);

	const trigger = renderForwarded(DialogTrigger, {
		className: 'trigger-extra',
		'data-action': 'open',
		children: 'Edit',
	});
	assert.equal(trigger.props.className, 'trigger-extra');
	assert.equal(trigger.props['data-action'], 'open');
	assert.equal(trigger.props.children, 'Edit');
});

// @terra-test-id styling.components.ui.dialog.content
// @terra-test-id styling.components.ui.dialog.overlay
it('composes a sized modal, styled overlay, optional close action, and scroll policy', () => {
	const portal = renderForwarded(DialogContent, {
		size: 'sm',
		variant: 'control',
		overlayClassName: 'backdrop-extra',
		className: 'surface-extra',
		bodyClassName: 'body-extra',
		errorDescription: 'Save failed',
		'aria-describedby': 'dialog-copy',
		children: <DialogHeader>Dialog heading</DialogHeader>,
	});
	const portalProps = propsOf(portal);
	const [overlay, surface] = portalProps.children as React.ReactElement[];
	assert.equal((overlay.type as { displayName?: string }).displayName, 'DialogOverlay');
	assert.match(String(propsOf(overlay).className), /backdrop-extra/u);
	assert.match(String(propsOf(overlay).className), /print:hidden/u);

	const overlayElement = renderForwarded(overlay.type, propsOf(overlay));
	assert.match(String(overlayElement.props.className), /fixed inset-0/u);
	assert.match(String(overlayElement.props.className), /backdrop-extra/u);

	const surfaceProps = propsOf(surface);
	assert.equal(surfaceProps['data-slot'], 'dialog-content');
	assert.equal(surfaceProps['aria-describedby'], 'dialog-copy');
	assert.match(String(surfaceProps.className), /max-w-\[min\(30rem/u);
	assert.match(String(surfaceProps.className), /surface-extra/u);
	const frame = surfaceProps.children as React.ReactElement;
	const [close, body] = React.Children.toArray(propsOf(frame).children) as React.ReactElement[];
	assert.equal(close.props['aria-label'], 'Close dialog');
	assert.match(String(propsOf(body).className), /overflow-y-auto overscroll-y-contain/u);
	assert.match(String(propsOf(body).className), /body-extra/u);
	const errorProvider = propsOf(body).children as React.ReactElement;
	assert.equal(propsOf(errorProvider).value, 'Save failed');
	const errorMarkup = renderToStaticMarkup(React.createElement(Dialog, null, errorProvider));
	assert.match(errorMarkup, /role="status"/u);
	assert.match(errorMarkup, /aria-live="polite"/u);
	assert.match(errorMarkup, /Save failed/u);

	const noClose = renderForwarded(DialogContent, {
		showCloseButton: false,
		showClose: true,
		scrollable: false,
		children: 'No close',
	});
	const [, noCloseSurface] = propsOf(noClose).children as React.ReactElement[];
	const noCloseFrame = propsOf(noCloseSurface).children as React.ReactElement;
	const [hiddenOverflowBody] = React.Children.toArray(propsOf(noCloseFrame).children) as React.ReactElement[];
	assert.match(String(propsOf(hiddenOverflowBody).className), /overflow-hidden/u);
	assert.doesNotMatch(String(propsOf(hiddenOverflowBody).className), /overflow-y-auto/u);
});

// @terra-test-id styling.components.ui.dialog.header
// @terra-test-id styling.components.ui.dialog.footer
// @terra-test-id styling.components.ui.dialog.title
// @terra-test-id styling.components.ui.dialog.description
it('renders accessible heading, description, and layout wrappers with caller overrides', () => {
	const header = renderToStaticMarkup(
		<DialogHeader visuallyHidden id='heading-group' className='header-extra'>
			Heading
		</DialogHeader>,
	);
	assert.match(header, /data-slot="dialog-header"/u);
	assert.match(header, /id="heading-group"/u);
	assert.match(header, /sr-only/u);
	assert.match(header, /header-extra/u);

	const defaultFooter = DialogFooter({ id: 'actions', children: 'Actions' });
	assert.match(String(defaultFooter.props.className), /flex-col-reverse/u);
	assert.equal(defaultFooter.props.id, 'actions');
	const gridFooter = DialogFooter({
		layout: 'grid',
		className: 'footer-extra',
		children: 'Actions',
	});
	assert.match(String(gridFooter.props.className), /grid-cols-4/u);
	assert.match(String(gridFooter.props.className), /footer-extra/u);
	const closeFooter = DialogFooter({
		showCloseButton: true,
		children: 'Actions',
	});
	const closeAction = React.Children.toArray(closeFooter.props.children).find(React.isValidElement) as React.ReactElement;
	assert.equal(closeAction.props.asChild, true);
	assert.equal(React.isValidElement(closeAction.props.children), true);
	assert.equal((closeAction.props.children as React.ReactElement).props.variant, 'primary-tonal');

	const title = renderForwarded(DialogTitle, {
		id: 'dialog-title',
		className: 'title-extra',
		children: 'Edit item',
	});
	assert.equal(title.props.id, 'dialog-title');
	assert.match(String(title.props.className), /text-lg font-semibold/u);
	assert.match(String(title.props.className), /title-extra/u);

	const description = renderForwarded(DialogDescription, {
		id: 'dialog-description',
		children: 'Change the item.',
	});
	assert.equal(description.props['data-slot'], 'dialog-description');
	assert.equal(description.props.id, 'dialog-description');
	assert.equal(description.props.children, 'Change the item.');
	const withHint = renderForwarded(DialogDescription, {
		tooltip: 'More detail',
		children: 'Change the item.',
	});
	assert.equal(withHint.props.content, 'More detail');
	assert.equal(withHint.props.disabledTrigger, true);
});
