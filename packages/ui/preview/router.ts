import { startTransition, useEffect, useState } from 'react';

// Each page's address is a path, as /ui/button. Moving between pages stays in the page, through the History API, so
// what's open beside a page, such as the settings, stays as it is

const listeners = new Set<() => void>();
const moved = () => {
	for (const listener of listeners) listener();
};

/** The address of the page that's showing, without its first slash, as ui/button */
export const addressOf = (pathname = location.pathname) => decodeURI(pathname).replace(/^\/+|\/+$/g, '');

/** Moves to a page, or to a place on this one */
export function navigate(href: string) {
	if (href.startsWith('#')) {
		location.hash = href;
		return;
	}
	history.pushState(null, '', href);
	moved();
}

/**
 * Puts another address in place of this one, so going back skips it, as for an address that's moved. The page showing
 * is already the one at the new address, so it isn't drawn again for it
 */
export function replace(href: string) {
	history.replaceState(null, '', href);
}

/** The page's address, followed in a transition, so the page you're leaving stays until the next one's stories arrive */
export function useAddress(initial: string) {
	const [address, setAddress] = useState(initial);
	useEffect(() => {
		const update = () => startTransition(() => setAddress(addressOf()));
		update();
		listeners.add(update);
		window.addEventListener('popstate', update);
		return () => {
			listeners.delete(update);
			window.removeEventListener('popstate', update);
		};
	}, []);
	return address;
}

// A plain link to another page, such as a card's or one in a skill's Markdown, moves as React Aria's links do, rather
// than loading the page again. One that opens elsewhere, is held with a modifier key, or leaves Loupe goes as it would
function follow(event: MouseEvent) {
	if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
	const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
	if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== '_self') || link.hasAttribute('download') || link.origin !== location.origin) return;
	// A file, such as an image, is fetched as it is
	if (/\.\w+$/.test(link.pathname)) return;
	event.preventDefault();
	if (link.pathname === location.pathname && link.hash) location.hash = link.hash;
	else navigate(link.pathname + link.search + link.hash);
}

/** Has the page's plain links move within it, until what it returns is called */
export function followLinks() {
	document.addEventListener('click', follow);
	return () => document.removeEventListener('click', follow);
}
