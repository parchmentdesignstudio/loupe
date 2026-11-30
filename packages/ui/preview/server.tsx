import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { highlight } from '../src/shiki.js';
import { type Drawn, getBuilt, setDrawn } from './built.js';
import { noteFetched } from './lazily.js';
import { Root, preloadPage, titleOf } from './main.js';
import { addresses } from './routes.js';

// What the preview's build draws each page with, in Node rather than the browser (prerender.mjs), so a page comes up
// before any of its script has run, and is brought to life from that drawing (main.tsx)

/**
 * Every page, by its address and the file it's served from, as Cloudflare serves /ui/button from ui/button.html: the
 * root as index.html, and an address that's no page at all, for 404.html
 */
export const pages = () => [
	{ address: '', file: 'index.html' },
	...addresses().map((address) => ({ address, file: `${address}.html` })),
	{ address: 'not-found', file: '404.html' },
];

const draw = async (address: string) => {
	const { prelude } = await prerender(
		<StrictMode>
			<Root initial={address} />
		</StrictMode>,
		// Each Suspense boundary in place, however big, as the page is written whole. React would otherwise move a big one to
		// the end of the page, hidden, for a script to put back, so the page's stories wouldn't show without script
		{ progressiveChunkSize: Number.POSITIVE_INFINITY },
	);
	return new Response(prelude).text();
};

/**
 * A page as HTML, with its title, what its playground builds and the modules it fetched, by their source. It's drawn
 * twice: once for the playground to say what it builds, as it does when it's drawn, then again with that code,
 * highlighted, in the Component section above it
 */
export async function render(address: string): Promise<{ html: string; title: string; drawn?: Drawn; fetched: string[] }> {
	setDrawn(undefined);
	const fetched = new Set<string>();
	noteFetched(fetched);
	await preloadPage(address);
	await draw(address);
	const code = getBuilt();
	const drawn = code ? { code, html: await highlight(code, { language: 'tsx' }) } : undefined;
	setDrawn(drawn);
	const html = await draw(address);
	noteFetched(undefined);
	return { html, title: titleOf(address), drawn, fetched: [...fetched] };
}
