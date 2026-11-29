// The name each component goes by in the JSX a playground copies, by the name it's exported as, since React Aria's are
// minified. Each of the preview's modules names what it imports from the library, React Aria and the icons, through
// names.mjs, and a block names its own

const names = new Map<unknown, string>();

/** Names components. Where the library re-exports one of React Aria's, its name is the one kept */
export function named(components: Record<string, unknown>, from = 'preview') {
	for (const [name, component] of Object.entries(components)) if (from !== 'aria' || !names.has(component)) names.set(component, name);
}

/** What a component is called, or nothing for a wrapper of the preview's own */
export const nameOf = (component: unknown) => names.get(component);
