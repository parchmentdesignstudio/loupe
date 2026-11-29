// The preview page, every component in its states: pnpm --filter @parchment/ui dev
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { locate } from '../../scripts/locate.mjs';
import { compose } from '../compose/vite.js';
import { details } from './preview/details.mjs';
import { highlightedCode } from './preview/highlighted.mjs';
import { componentNames } from './preview/names.mjs';
import { claude } from './preview/genui/claude.mjs';
import { saveReviews } from './preview/genui/evals/save-reviews.mjs';
import { saveTokens } from './preview/save-tokens.mjs';

export default defineConfig({
	root: 'preview',
	// Compose has no button of its own here: ⌥G opens it, or search does
	plugins: [locate(), compose({ launcher: false }), details(), highlightedCode(), componentNames(), saveTokens(), saveReviews(), claude(), react(), tailwindcss()],
	build: {
		rolldownOptions: {
			output: {
				// What the preview is built on, apart from the preview itself. Two thirds of the script is React, React Aria and
				// the icons, which a release of Loupe seldom changes, so a returning visitor fetches only what did change. Only
				// the part of React Aria every page needs, as $initial says, so the rest comes with the pages that draw it
				codeSplitting: {
					groups: [
						{ name: 'react-aria', tags: ['$initial'], test: /node_modules[\\/](?:\.pnpm[\\/][^\\/]+[\\/]node_modules[\\/])?(?:react-aria|react-aria-components|react-stately|@react-aria|@react-stately|@react-types|@internationalized)[\\/]/ },
						{ name: 'react', test: /node_modules[\\/](?:\.pnpm[\\/][^\\/]+[\\/]node_modules[\\/])?(?:react|react-dom|scheduler)[\\/]/ },
						{ name: 'icons', test: /packages[\\/]icons[\\/]/ },
					],
				},
			},
		},
	},
});
