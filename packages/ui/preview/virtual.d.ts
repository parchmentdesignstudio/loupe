/** The day the preview was built, as YYYY-MM-DD (vite.config.ts) */
declare const LOUPE_BUILT_ON: string;
/** Whether Compose is built into this preview, as a pull request's is (vite.config.ts) */
declare const LOUPE_COMPOSE: boolean;
declare module 'virtual:details' {
	const details: import('./details.mjs').Details;
	export default details;
}
declare module 'virtual:details/defaults' {
	/** Each export's props' defaults as written, such as 'medium', by its name. Every export with details is in it */
	const defaults: Partial<Record<string, Partial<Record<string, string>>>>;
	export default defaults;
}
declare module 'virtual:highlighted-code' {
	/** Each Code playground sample as Shiki's HTML, by highlightKey */
	const highlighted: Partial<Record<string, string>>;
	export default highlighted;
}
declare module 'virtual:highlighted-snippets' {
	/** Each page's import line and the Code card's sample as Shiki's HTML, by snippetKey */
	const highlighted: Partial<Record<string, string>>;
	export default highlighted;
}
