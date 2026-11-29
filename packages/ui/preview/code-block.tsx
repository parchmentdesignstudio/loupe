import { Suspense } from 'react';
import snippets from 'virtual:highlighted-snippets';
import { Code, type CodeProps } from '../src/index.js';
import type { HighlightOptions } from '../src/shiki.js';
import { lazily } from './lazily.js';
import { snippetKey } from './snippets.js';

const Live = lazily(() => import('./live-code.js'))('LiveCode');

/** Code highlighted in the browser, plain while Shiki is fetched, as Code is until it has its html */
export function LiveCode(props: CodeProps & { highlight?: HighlightOptions }) {
	return (
		<Suspense fallback={<Code {...props} />}>
			<Live {...props} />
		</Suspense>
	);
}

/** Code as the build highlighted it (snippets.ts), or highlighted in the browser where it wasn't, as after an edit */
export function Snippet(props: CodeProps) {
	const html = snippets[snippetKey('tsx', props.code)];
	return html ? <Code {...props} html={html} /> : <LiveCode {...props} highlight={{ language: 'tsx' }} />;
}
