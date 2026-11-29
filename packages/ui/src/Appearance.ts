import { useEffect, useSyncExternalStore } from 'react';

export type Appearance = 'light' | 'auto' | 'dark';

const key = 'loupe:scheme';
const legacyKey = 'scheme';
const listeners = new Set<() => void>();

// Kept between visits where the browser lets it, and forgotten quietly where it doesn't
function read(): Appearance {
	try {
		const value = localStorage.getItem(key) ?? localStorage.getItem(legacyKey);
		return value === 'light' || value === 'dark' ? value : 'auto';
	} catch {
		return 'auto';
	}
}

let current: Appearance | null = null;
const get = (): Appearance => (current ??= read());

// The tokens follow color-scheme, so setting it on the root is all it takes
const apply = () => {
	if (typeof document === 'undefined') return;
	const value = get();
	document.documentElement.style.colorScheme = value === 'auto' ? '' : value;
};

export function setAppearance(appearance: Appearance) {
	current = appearance;
	apply();
	try {
		localStorage.setItem(key, appearance);
	} catch {}
	for (const listener of listeners) listener();
}

/** Light, dark, or auto to follow the system, for the whole page, kept between visits. Every control using it stays in step */
export function useAppearance() {
	const appearance = useSyncExternalStore(
		(listener) => {
			listeners.add(listener);
			return () => listeners.delete(listener);
		},
		get,
		() => 'auto' as Appearance,
	);
	useEffect(() => {
		apply();
	}, []);
	return [appearance, setAppearance] as const;
}
