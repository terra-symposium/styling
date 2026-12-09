/**
 * src/lib/cn.ts
 * Shared Tailwind class merging and primitive React-child text helpers.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { clsx } from "clsx";
import { isValidElement } from "react";
import { twMerge } from "tailwind-merge";

// COMPONENTS
import { Children } from "react";

// TYPES
import type { ClassValue } from "clsx";
import type { ReactNode } from "react";


/**
 * Appends one React child contribution to the accumulated text.
 *
 * @param a - Text collected from earlier children.
 * @param c - Child whose primitive value may contribute text.
 *
 * @return Updated text after processing the child.
 */
// @terra-test-source styling.lib.cn.append-child-text
function appendChildText(a: string, c: ReactNode): string {
  return a.concat(
    isValidElement<{ children?: ReactNode | ReactNode[] }>(c) &&
      Boolean(c.props.children)
      ? transformChildrenToString(c.props.children)
      : isValidElement(c)
        ? ""
        : childToString(c),
  );
}


/*//////////////////////////////////////////////////
HELPERS
//////////////////////////////////////////////////*/

/**
 * Merges conditional class values and resolves conflicting Tailwind utilities.
 *
 * @param inputs - Class values accepted by `clsx`.
 *
 * @return A class string with conflicting Tailwind utilities resolved.
 */
// @terra-test-source styling.lib.cn.merge
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}


/**
 * Converts primitive React children to text and descends into elements with truthy children.
 *
 * @param children - React children whose text should be collected.
 *
 * @return Concatenated primitive text; non-text nodes and elements without truthy children contribute an empty string.
 */
// @terra-test-source styling.lib.cn.transform-children
export function transformChildrenToString(
  children: ReactNode | ReactNode[],
): string {
  if (!Array.isArray(children) && !isValidElement(children))
    return childToString(children);
  return Children.toArray(children).reduce(appendChildText, "");
}


/**
 * Converts a primitive React child to text.
 *
 * @param child - Child value to convert.
 *
 * @return The text for a string, number, or bigint; an empty string otherwise.
 */
// @terra-test-source styling.lib.cn.child-to-string
function childToString(child?: ReactNode): string {
  if (typeof child === "string") return child;
  if (typeof child === "number" || typeof child === "bigint")
    return child.toString();
  return "";
}
