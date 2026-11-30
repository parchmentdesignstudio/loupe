import { useSyncExternalStore } from 'react';

// A page the preview drew as it built is brought to life from that drawing, so while it is, every part is drawn as it
// was then: as each playground starts, before what a reader set is read, and on the day the preview was built. Once it
// has, a page's stories are drawn again where that differs, with what the reader set and today's date

let isHydrating = false;
let usedBuiltDay = false;

// Today as YYYY-MM-DD, in the reader's own time zone
const localDay = () => {
	const now = new Date();
	return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};
const builtOn: string = typeof LOUPE_BUILT_ON === 'undefined' ? localDay() : LOUPE_BUILT_ON;

/** While the page is brought to life from what the preview drew, which main.tsx starts and Root finishes */
export const startHydrating = () => {
	isHydrating = true;
};
export const finishHydrating = () => {
	isHydrating = false;
};

/** Today, as YYYY-MM-DD in the reader's own time zone, or the day the preview was built while it's drawn as it was then */
export function todayAsDrawn() {
	if (typeof document !== 'undefined' && !isHydrating) return localDay();
	usedBuiltDay = true;
	return builtOn;
}

// Whether a page's playgrounds have anything remembered, read once for each page
const remembering = new Map<string, boolean>();
function remembers(page: string) {
	let found = remembering.get(page);
	if (found !== undefined) return found;
	found = false;
	try {
		for (let index = 0; index < localStorage.length; index++) if (localStorage.key(index)?.startsWith(`loupe:#${page}:`)) found = true;
	} catch {}
	remembering.set(page, found);
	return found;
}

const nothing = () => () => {};

/**
 * A key for a page's stories, which changes once the page has come to life where it has to be drawn again: for what
 * the reader set on it, as some playgrounds work out their state from that as they start, or for today, where a story
 * was drawn on the day the preview was built. A page that wasn't drawn as the preview built is drawn with both at once
 */
export function useAsRemembered(page: string) {
	return useSyncExternalStore(nothing, () => (remembers(page) || (usedBuiltDay && builtOn !== localDay()) ? 'remembered' : 'drawn'), () => 'drawn');
}
