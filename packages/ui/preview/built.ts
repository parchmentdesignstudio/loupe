import { useSyncExternalStore } from 'react';

// What the page's playground builds, as JSX, for the Component section at the top of its page. Apart from the
// playground, so the page can show it without fetching what every playground is drawn with
let built: string | undefined;
const builders = new Set<() => void>();

export const setBuilt = (code: string | undefined) => {
	built = code;
	for (const listener of builders) listener();
};

/** What the page's playground builds now */
export const getBuilt = () => built;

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

/** What a page's playground built as the preview drew the page, and that code highlighted as it built */
export interface Drawn {
	code: string;
	html: string;
}

let drawn: Drawn | undefined;

/** Sets what the page was drawn with, which its playground then builds, as the build draws it and as it comes to life */
export function setDrawn(next: Drawn | undefined) {
	drawn = next;
	setBuilt(next?.code);
}

/** The build's highlighting of what the playground builds, while that's still the code the page was drawn with */
export const drawnHtml = (code: string) => (drawn?.code === code ? drawn.html : undefined);
