/**
 * src/components/ui/portal-container.tsx
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// COMPONENTS
import * as React from 'react';

/*//////////////////////////////////////////////////
CONFIG
//////////////////////////////////////////////////*/

const PortalContainerContext = React.createContext<HTMLElement | null>(null);

/*//////////////////////////////////////////////////
HELPERS
//////////////////////////////////////////////////*/

/**
 * Provides the selected portal container to descendant UI components.
 * @param props - Descendant content and the DOM element to use for portals.
 *
 * @return A context provider for the selected portal container.
 */
export function PortalContainerProvider({ children, container }: { children: React.ReactNode; container: HTMLElement | null }): React.JSX.Element {
	return <PortalContainerContext.Provider value={container}>{children}</PortalContainerContext.Provider>;
}

/**
 * Returns the portal container provided by the nearest portal container provider.
 * @return The provided portal container, or undefined when the context value is null.
 */
export function usePortalContainer(): HTMLElement | undefined {
	return React.useContext(PortalContainerContext) ?? undefined;
}
