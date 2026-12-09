/**
 * tests/ui/drawer.test.tsx
 * Covers the public Drawer wrappers and their Vaul composition contracts.
 */

import assert from 'node:assert/strict';
import React from 'react';
import { it } from 'node:test';
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from '../../src/components/ui/index.js';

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

// @terra-test-id styling.components.ui.drawer.root
it('defaults background scaling and forwards root state', () => {
	const defaultRoot = propsOf(Drawer({ open: true, onOpenChange: () => undefined }));
	assert.equal(defaultRoot.shouldScaleBackground, true);
	assert.equal(defaultRoot.open, true);

	const unscaledRoot = propsOf(Drawer({ shouldScaleBackground: false, 'data-state': 'closed' }));
	assert.equal(unscaledRoot.shouldScaleBackground, false);
	assert.equal(unscaledRoot['data-state'], 'closed');
});

// @terra-test-id styling.components.ui.drawer.overlay
// @terra-test-id styling.components.ui.drawer.content
it('composes the portal panel, overlay, handle, and forwarded content props', () => {
	const content = renderForwarded(DrawerContent, {
		className: 'panel-extra',
		id: 'drawer-panel',
		children: <p>Panel copy</p>,
	});
	const portalProps = propsOf(content);
	const [overlay, panel] = portalProps.children as React.ReactElement[];
	assert.equal((overlay.type as { displayName?: string }).displayName, 'DrawerOverlay');
	assert.equal(propsOf(panel).id, 'drawer-panel');
	assert.match(String(propsOf(panel).className), /rounded-t-\[10px\]/u);
	assert.match(String(propsOf(panel).className), /panel-extra/u);

	const overlayElement = renderForwarded(overlay.type, {
		className: 'backdrop-extra',
		'data-backdrop': 'drawer',
	});
	assert.match(String(overlayElement.props.className), /fixed inset-0 z-50 bg-black\/80/u);
	assert.match(String(overlayElement.props.className), /backdrop-extra/u);
	assert.equal(overlayElement.props['data-backdrop'], 'drawer');

	const panelChildren = React.Children.toArray(propsOf(panel).children) as React.ReactElement[];
	assert.equal((panelChildren[0] as React.ReactElement).props['aria-hidden'], 'true');
	assert.equal((panelChildren[1] as React.ReactElement).type, 'p');
});

// @terra-test-id styling.components.ui.drawer.title
// @terra-test-id styling.components.ui.drawer.description
it('preserves accessible copy semantics, refs, and caller classes', () => {
	const titleRef = React.createRef<HTMLHeadingElement>();
	const title = renderForwarded(DrawerTitle, {
		ref: titleRef,
		id: 'drawer-title',
		className: 'title-extra',
		children: 'Edit settings',
	});
	assert.equal(title.props.ref, titleRef);
	assert.equal(title.props.id, 'drawer-title');
	assert.match(String(title.props.className), /text-lg font-semibold/u);
	assert.match(String(title.props.className), /title-extra/u);

	const descriptionRef = React.createRef<HTMLParagraphElement>();
	const description = renderForwarded(DrawerDescription, {
		ref: descriptionRef,
		id: 'drawer-description',
		className: 'description-extra',
		children: 'Choose what to show.',
	});
	assert.equal(description.props.ref, descriptionRef);
	assert.equal(description.props.id, 'drawer-description');
	assert.equal(description.props.children, 'Choose what to show.');
	assert.match(String(description.props.className), /text-sm/u);
	assert.match(String(description.props.className), /description-extra/u);
});

// @terra-test-id styling.components.ui.drawer.header
// @terra-test-id styling.components.ui.drawer.footer
it('renders layout wrappers with defaults, caller classes, attributes, and children', () => {
	const header = propsOf(
		DrawerHeader({
			id: 'drawer-heading',
			className: 'header-extra',
			children: 'Heading',
		}),
	);
	assert.match(String(header.className), /grid gap-1\.5 p-4 text-center sm:text-left/u);
	assert.match(String(header.className), /header-extra/u);
	assert.equal(header.id, 'drawer-heading');
	assert.equal(header.children, 'Heading');

	const footer = propsOf(
		DrawerFooter({
			id: 'drawer-actions',
			className: 'footer-extra',
			children: 'Actions',
		}),
	);
	assert.match(String(footer.className), /mt-auto flex flex-col gap-2 p-4/u);
	assert.match(String(footer.className), /footer-extra/u);
	assert.equal(footer.id, 'drawer-actions');
	assert.equal(footer.children, 'Actions');
});
