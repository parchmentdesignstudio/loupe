import { Code, type CodeProps } from '../src/index.js';
import { type HighlightOptions, useHighlight } from '../src/shiki.js';

/**
 * Code highlighted in the browser, for code that changes as you play, such as what a playground builds, or code the
 * build didn't highlight. In a module of its own, so only a page that has some fetches Shiki, as this module is
 */
export function LiveCode({ highlight, ...props }: CodeProps & { highlight?: HighlightOptions }) {
	const html = useHighlight(props.code, highlight);
	return <Code {...props} html={html} />;
}
