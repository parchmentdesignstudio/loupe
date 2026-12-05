// The preview page, every component in its states: pnpm --filter @parchment/ui dev
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { locate } from '../../scripts/locate.mjs';
import { compose } from '../compose/vite.js';
import { details } from './preview/details.mjs';
import { highlightedCode } from './preview/highlighted.mjs';
import { componentNames } from './preview/names.mjs';
import { prerender } from './preview/prerender.mjs';
import { claude } from './preview/genui/claude.mjs';
import { saveReviews } from './preview/genui/evals/save-reviews.mjs';
import { saveTokens } from './preview/save-tokens.mjs';

// The day the preview's built, which a page it draws then takes as today until it comes to life (preview/hydration.ts)
const now = new Date();
const builtOn = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

export default defineConfig({
	root: 'preview',
	define: { LOUPE_BUILT_ON: JSON.stringify(builtOn), LOUPE_COMPOSE: JSON.stringify(Boolean(process.env.LOUPE_COMPOSE)) },
	// Compose has no button of its own here: ⌥G opens it, or search does, or the switch in settings. A pull request's
	// preview has it too, so it can be tried on a phone, but the site doesn't
	plugins: [locate(), compose({ launcher: false, build: Boolean(process.env.LOUPE_COMPOSE) }), details(), highlightedCode(), componentNames(), saveTokens(), saveReviews(), claude(), react(), tailwindcss(), prerender()],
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
						// The library's components every page draws, and tailwind-variants, which draws them, as one file rather than a
						// dozen, as each file a page fetches costs it a little more to start
						{ name: 'components', tags: ['$initial'], test: /packages[\\/]ui[\\/]src[\\/]|node_modules[\\/](?:\.pnpm[\\/][^\\/]+[\\/]node_modules[\\/])?tailwind-(?:variants|merge)[\\/]/ },
					],
				},
			},
		},
	},
});
