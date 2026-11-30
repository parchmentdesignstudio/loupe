import { useSyncExternalStore } from 'react';

// What the page's playground builds, as JSX, for the Component section at the top of its page. Apart from the
// playground, so the page can show it without fetching what every playground is drawn with
let built: string | undefined;
const builders = new Set<() => void>();

export const setBuilt = (code: string | undefined) => {
	built = code;
	for (const listener of builders) listener();
};

export const useBuilt = () =>
	useSyncExternalStore(
		(listener) => {
			builders.add(listener);
			return () => builders.delete(listener);
		},
		() => built,
		// The same, where a page drawn as the preview built comes to life, as the build left what it drew there
		() => built,
	);
