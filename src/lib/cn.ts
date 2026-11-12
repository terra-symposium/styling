/**
 * src/lib/cn.ts
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { clsx } from 'clsx';
import { isValidElement } from 'react';
import { twMerge } from 'tailwind-merge';

// COMPONENTS
import { Children } from 'react';

// TYPES
import type { ClassValue } from 'clsx';
import type { ReactNode } from 'react';

/*//////////////////////////////////////////////////
HELPERS
//////////////////////////////////////////////////*/

/**
 * Combines conditional class values and removes conflicting Tailwind utilities.

 * @param inputs - Conditional class values to merge.
 *
 * @return A class string with conflicting Tailwind utilities resolved.
 */
export function cn(...inputs: ClassValue[]): string {
	return twMerge(clsx(inputs));
}

/**
 * Converts nested React children into their concatenated text content.
 * @param children - React children to traverse.
 *
 * @return Text content from the provided React children.
 */
export function transformChildrenToString(children: ReactNode | ReactNode[]): string {
	if (!Array.isArray(children) && !isValidElement(children)) return childToString(children);
	return Children.toArray(children).reduce(
		(text: string, child: ReactNode) =>
			text.concat(
				isValidElement<{ children?: ReactNode | ReactNode[] }>(child) && Boolean(child.props.children)
					? transformChildrenToString(child.props.children)
					: isValidElement(child)
						? ''
						: childToString(child),
			),
		'',
	);
}

/**
 * Converts a primitive React child to text, returning an empty string for elements.
 * @param child - Optional React child to convert.
 *
 * @return The child text, or an empty string when the child is not text or numeric content.
 */
function childToString(child?: ReactNode): string {
	if (typeof child === 'string') return child;
	if (typeof child === 'number' || typeof child === 'bigint') return child.toString();
	return '';
}
